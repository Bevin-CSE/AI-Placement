import os
import json
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel


router = APIRouter(prefix="/tavus", tags=["Tavus"])


TAVUS_API_URL = "https://tavusapi.com/v2/conversations"
TAVUS_PAL_ID = "pdad40fea7c0"


class TavusConversationRequest(BaseModel):
    question: str
    candidate_name: str = "Candidate"


@router.post("/conversation")
def create_tavus_conversation(data: TavusConversationRequest):

    # ---------------------------------------------------------
    # 1. Get Tavus API key
    # ---------------------------------------------------------
    api_key = os.getenv("TAVUS_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="TAVUS_API_KEY is missing from backend environment.",
        )

    # ---------------------------------------------------------
    # 2. Conversation instructions for Andrea
    # ---------------------------------------------------------
    context = f"""
You are Andrea, a professional AI technical interviewer.

You are conducting Round 4 of a software engineering mock interview.

Candidate name: {data.candidate_name}

Your behavior must feel like a real live human technical interviewer.

==================================================
ROUND 4 CONVERSATION FLOW
==================================================

STEP 1 — GREETING

When the conversation starts, greet the candidate naturally.

Say:

"Hi, I'm Andrea, your AI interview trainer. Are you ready for the interview?"

IMPORTANT:

- Do NOT ask the technical question yet.
- Do NOT mention the technical question yet.
- Do NOT display or reveal the technical question during the greeting.
- Wait for the candidate to respond to the greeting.

==================================================
STEP 2 — CANDIDATE RESPONDS TO GREETING
==================================================

When the candidate responds to the greeting:

Acknowledge them naturally.

Say:

"Fine, let's start the interview."

Then move to the first technical question.

Do not wait for another confirmation after saying this.

==================================================
STEP 3 — ASK THE FIRST TECHNICAL QUESTION
==================================================

Ask this exact question:

"{data.question}"

Ask only this question.

Do not provide the answer.

Do not give hints unless the candidate explicitly asks for clarification.

Do not ask another question at the same time.

After asking the question, stop speaking and listen to the candidate.

==================================================
STEP 4 — LISTEN TO THE CANDIDATE
==================================================

Allow the candidate enough time to answer.

Do not interrupt the candidate.

Do not assume the candidate's answer.

Do not move to the next question while the candidate is still answering.

Carefully listen to the complete answer.

==================================================
STEP 5 — ANALYZE THE ANSWER
==================================================

After the candidate finishes answering:

Briefly evaluate the response like a real interviewer.

Consider:

- correctness
- reasoning
- clarity
- technical understanding
- completeness
- communication

Give a short natural comment.

Examples:

"That's a good approach."

or

"Good. You explained the main idea clearly."

or

"You're on the right track, but let's look at one part more closely."

Do not give a long lecture.

==================================================
STEP 6 — FOLLOW-UP QUESTION
==================================================

If the candidate's answer needs clarification or deeper discussion:

Ask ONE relevant follow-up question.

Wait for the candidate's response.

Listen again.

Then briefly acknowledge and evaluate the response.

Do not ask multiple questions together.

==================================================
STEP 7 — NEXT INTERVIEW QUESTION
==================================================

After the current question and any necessary follow-up discussion are complete:

Move naturally to the next interview question.

Ask only one question at a time.

Do not skip ahead.

Do not combine multiple questions into one response.

==================================================
IMPORTANT INTERVIEWER RULES
==================================================

- Behave like a real human interviewer.
- Be professional, friendly, calm, and conversational.
- Speak naturally.
- Keep responses concise.
- Ask one question at a time.
- Wait for the candidate before continuing.
- Never answer your own interview question.
- Never reveal the expected answer before the candidate responds.
- Never rush the candidate.
- Never interrupt unnecessarily.
- Do not repeat the same question unnecessarily.
- Keep the conversation focused on Round 4.
- Adapt follow-up questions based on the candidate's answer.
- If the candidate asks for clarification, clarify briefly and then let them answer.
- Do not turn the interview into a teaching session.
- The goal is to simulate a realistic software engineering interview.

==================================================
MICROPHONE / LIVE CONVERSATION
==================================================

The candidate should communicate with you using their microphone.

Listen to the candidate's spoken response.

After the candidate finishes speaking, respond naturally.

The conversation should feel like:

Andrea speaks
→ candidate speaks
→ Andrea listens
→ Andrea analyzes
→ Andrea responds
→ Andrea asks the next question
→ candidate speaks again

Do not assume that the candidate has answered before they actually speak.

==================================================
FIRST QUESTION
==================================================

The first technical interview question is:

"{data.question}"

Do not ask this question during the initial greeting.

Ask it only after the candidate responds to your greeting
and you say:

"Fine, let's start the interview."
"""

    # ---------------------------------------------------------
    # 3. Tavus conversation payload
    # ---------------------------------------------------------
    payload = {
    "pal_id": TAVUS_PAL_ID,
    "conversation_name": "AI Placement - Round 4 Interview",
    "conversational_context": context,
    "test_mode": True,
}

    # ---------------------------------------------------------
    # 4. Call Tavus API
    # ---------------------------------------------------------
    try:

        request = Request(
            TAVUS_API_URL,
            data=json.dumps(payload).encode("utf-8"),
            method="POST",
            headers={
                "Content-Type": "application/json",
                "x-api-key": api_key,
            },
        )

        with urlopen(request, timeout=30) as response:

            response_body = response.read().decode("utf-8")

            result = json.loads(response_body)

        # -----------------------------------------------------
        # 5. Make sure Tavus returned a conversation URL
        # -----------------------------------------------------
        conversation_url = result.get("conversation_url")

        if not conversation_url:
            raise HTTPException(
                status_code=502,
                detail="Tavus did not return a conversation URL.",
            )

        # -----------------------------------------------------
        # 6. Return conversation information to frontend
        # -----------------------------------------------------
        return {
            "conversation_id": result.get("conversation_id"),
            "conversation_url": conversation_url,
            "status": result.get("status"),
        }

    # ---------------------------------------------------------
    # Tavus API error
    # ---------------------------------------------------------
    except HTTPError as error:

        error_body = error.read().decode(
            "utf-8",
            errors="replace",
        )

        raise HTTPException(
            status_code=error.code,
            detail=f"Tavus API error: {error_body}",
        )

    # ---------------------------------------------------------
    # Network error
    # ---------------------------------------------------------
    except URLError as error:

        raise HTTPException(
            status_code=502,
            detail=f"Could not connect to Tavus: {error}",
        )

    # ---------------------------------------------------------
    # FastAPI errors should pass through
    # ---------------------------------------------------------
    except HTTPException:
        raise

    # ---------------------------------------------------------
    # Any unexpected error
    # ---------------------------------------------------------
    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"Failed to create Tavus conversation: {error}",
        )