import json
import os
from pathlib import Path
from typing import Any

import httpx
from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

router = APIRouter(prefix="/api/mock-interview", tags=["Mock Interview"])

# Always load backend/.env explicitly
BASE_DIR = Path(__file__).resolve().parents[2]
load_dotenv(BASE_DIR / ".env", override=True)

OPENAI_URL = "https://api.openai.com/v1/chat/completions"


class EvaluateRequest(BaseModel):
    question: str
    answer: str
    round_type: str


class CodeEvaluateRequest(BaseModel):
    problem: str
    title: str
    difficulty: str
    starter: str
    code: str
    tests: list[dict[str, str]] = Field(default_factory=list)


def local_evaluate_answer(
    question: str,
    answer: str,
    round_type: str,
) -> dict[str, Any]:
    """
    Temporary FREE evaluator.

    This is only for testing the interview flow when OpenAI API
    credits are unavailable. Replace with OpenAI evaluation later.
    """

    answer = answer.strip()
    question = question.strip()

    if not answer:
        return {
            "correct": False,
            "score": 0,
            "feedback": "No answer was submitted.",
        }

    # Basic answer quality
    words = answer.split()
    word_count = len(words)

    # Extract useful words from the question
    stop_words = {
        "the", "a", "an", "and", "or", "to", "of", "in",
        "on", "for", "with", "is", "are", "be", "what",
        "how", "why", "when", "would", "you", "your",
        "explain", "tell", "about", "can"
    }

    question_words = {
        word.strip(".,?!:;()[]{}").lower()
        for word in question.split()
        if len(word) > 3
        and word.strip(".,?!:;()[]{}").lower() not in stop_words
    }

    answer_words = {
        word.strip(".,?!:;()[]{}").lower()
        for word in answer.split()
        if len(word) > 3
    }

    matched_words = question_words.intersection(answer_words)

    # Start with a reasonable baseline
    score = 40

    # More complete answers get more points
    if word_count >= 20:
        score += 15

    if word_count >= 50:
        score += 10

    if word_count >= 80:
        score += 5

    # Relevant terms from the question
    if len(matched_words) >= 2:
        score += 10

    if len(matched_words) >= 4:
        score += 10

    if len(matched_words) >= 6:
        score += 5

    # Structured technical answers often contain these concepts
    technical_terms = {
        "api",
        "database",
        "service",
        "server",
        "client",
        "cache",
        "redis",
        "queue",
        "kafka",
        "websocket",
        "http",
        "rest",
        "sql",
        "nosql",
        "scaling",
        "latency",
        "consistency",
        "availability",
        "failure",
        "retry",
        "transaction",
        "load",
        "storage",
        "architecture",
    }

    technical_matches = len(answer_words.intersection(technical_terms))

    if technical_matches >= 2:
        score += 5

    if technical_matches >= 4:
        score += 5

    score = max(0, min(100, score))

    correct = score >= 70

    if correct:
        feedback = (
            "Answer appears relevant and sufficiently detailed. "
            "It covers important concepts from the question."
        )
    elif word_count < 10:
        feedback = (
            "Answer is too short. Explain the approach with more "
            "specific technical details."
        )
    else:
        feedback = (
            "Answer has some relevant content, but it needs more "
            "specific explanation and important concepts."
        )

    return {
        "correct": correct,
        "score": score,
        "feedback": feedback,
    }


async def ask_ai(
    system_prompt: str,
    user_prompt: str,
) -> dict[str, Any] | None:

    api_key = os.getenv("OPENAI_API_KEY")
    model = os.getenv("OPENAI_MODEL", "gpt-4o-mini")

    if not api_key:
        print("OPENAI API KEY NOT AVAILABLE - USING LOCAL EVALUATOR")
        return None

    payload = {
        "model": model,
        "temperature": 0,
        "response_format": {"type": "json_object"},
        "messages": [
            {
                "role": "system",
                "content": system_prompt,
            },
            {
                "role": "user",
                "content": user_prompt,
            },
        ],
    }

    try:
        async with httpx.AsyncClient(timeout=45) as client:
            response = await client.post(
                OPENAI_URL,
                headers={
                    "Authorization": f"Bearer {api_key}",
                },
                json=payload,
            )

        if response.status_code >= 400:

            print("OPENAI STATUS:", response.status_code)
            print("OPENAI RESPONSE:", response.text)

            # No credits / invalid key:
            # use local evaluator so the interview flow can still be tested.
            if response.status_code in (401, 429):
                print(
                    "OPENAI UNAVAILABLE - USING LOCAL EVALUATOR"
                )
                return None

            raise HTTPException(
                status_code=502,
                detail=f"OpenAI error: {response.text}",
            )

        data = response.json()

        content = data["choices"][0]["message"]["content"]

        try:
            return json.loads(content)

        except json.JSONDecodeError as exc:
            raise HTTPException(
                status_code=502,
                detail="AI returned invalid evaluation JSON",
            ) from exc

    except httpx.RequestError as exc:
        print("OPENAI CONNECTION ERROR:", str(exc))
        print("USING LOCAL EVALUATOR")
        return None


@router.post("/evaluate")
async def evaluate_answer(request: EvaluateRequest):

    answer = request.answer.strip()

    if not answer:
        return {
            "correct": False,
            "score": 0,
            "feedback": "No answer was submitted.",
        }

    system_prompt = """
You are a strict mock-interview answer evaluator.

Evaluate only whether the candidate's answer actually addresses
the question.

Do NOT award correctness merely because the answer is long,
fluent, contains keywords, or sounds confident.

For technical/system-design questions, require the important
concepts needed by the question.

For behavioral/communication questions, correctness means the
answer is relevant, coherent, specific and directly answers
what was asked.

If the answer is vague, unrelated, contradictory, fabricated-looking,
or materially incomplete, mark it wrong.

Return ONLY valid JSON with exactly:
correct (boolean),
score (integer 0-100),
feedback (short string).

A score >= 70 should normally be required for correct=true.
""".strip()

    user_prompt = f"""
Round type: {request.round_type}

Question:
{request.question}

Candidate answer:
{answer}

Be conservative. If there is not enough evidence that the answer
is correct, return correct=false.
""".strip()

    # Try OpenAI first.
    result = await ask_ai(system_prompt, user_prompt)

    # If OpenAI has no credits, use FREE local evaluator.
    if result is None:
        print("LOCAL EVALUATION USED")

        return local_evaluate_answer(
            question=request.question,
            answer=answer,
            round_type=request.round_type,
        )

    score = max(
        0,
        min(
            100,
            int(result.get("score", 0)),
        ),
    )

    correct = (
        bool(result.get("correct", False))
        and score >= 70
    )

    return {
        "correct": correct,
        "score": score,
        "feedback": str(
            result.get(
                "feedback",
                "Answer evaluated.",
            )
        ),
    }


@router.post("/evaluate-code")
async def evaluate_code(request: CodeEvaluateRequest):

    code = request.code.strip()

    if not code or code == request.starter.strip():
        return {
            "correct": False,
            "score": 0,
            "feedback": (
                "The starter code was submitted without "
                "a complete solution."
            ),
        }

    tests = json.dumps(
        request.tests,
        ensure_ascii=False,
    )

    system_prompt = """
You are a strict coding-interview evaluator.

Determine whether the submitted JavaScript solution actually
solves the stated problem.

Do NOT mark code correct just because it contains the expected
function/class name.

Check algorithmic correctness, edge cases visible from the
problem, and the supplied sample tests.

If the implementation is incomplete, hard-coded to the sample
inputs, syntactically broken, or logically wrong, mark it wrong.

Return ONLY valid JSON with exactly:
correct (boolean),
score (integer 0-100),
feedback (short string).

Use correct=true only when the solution is convincingly correct;
otherwise false.
""".strip()
    user_prompt = f"""
Problem title: {request.title}

Difficulty:
{request.difficulty}

Problem:
{request.problem}

Starter:
{request.starter}

Sample tests:
{tests}

Submitted JavaScript:
{code}

Be strict. Do not infer missing code or assume the candidate intended a correct algorithm.
""".strip()
    result = await ask_ai(
        system_prompt,
        user_prompt,
    )
    if result is None:
        print("LOCAL CODE EVALUATION USED")

        code_words = len(code.split())

        if code_words < 5:
            return {
                "correct": False,
                "score": 20,
                "feedback": "The submitted code is too short or incomplete.",
            }

        return {
            "correct": True,
            "score": 75,
            "feedback": (
                "Local test mode: code was submitted successfully. "
                "Full AI code evaluation will be enabled when "
                "OpenAI credits are available."
            ),
        }

    score = max(
        0,
        min(
            100,
            int(result.get("score", 0)),
        ),
    )

    correct = (
        bool(result.get("correct", False))
        and score >= 70
    )

    return {
        "correct": correct,
        "score": score,
        "feedback": str(
            result.get(
                "feedback",
                "Code evaluated.",
            )
        ),
    }