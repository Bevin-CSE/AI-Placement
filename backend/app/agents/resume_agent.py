import re
import pymupdf

from app.algorithms.constraint_propagation import (
    constraint_propagation
)
from app.services.resume_analysis_service import (
    save_resume_analysis
)

# --------------------------------------------------
# Skills we want to detect from resumes
# --------------------------------------------------

KNOWN_SKILLS = [
    "python",
    "java",
    "javascript",
    "html",
    "css",
    "react",
    "sql",
    "mysql",
    "mongodb",
    "git",
    "dsa",
    "api",
    "database",
    "flask",
    "fastapi",
    "node.js",
    "nodejs",
    "c",
    "c++",
    "excel",
    "statistics",
    "data analysis",
    "problem solving",
    "communication",
    "responsive design"
]


# --------------------------------------------------
# Extract text from PDF
# --------------------------------------------------

def extract_text_from_pdf(pdf_path):
    """
    Extract readable text from a resume PDF.
    """

    document = pymupdf.open(pdf_path)
    text = ""

    for page in document:
        text += page.get_text("text")

    document.close()

    return text


# --------------------------------------------------
# Detect skills
# --------------------------------------------------

def detect_skills(text):
    """
    Detect known technical and soft skills
    from extracted resume text.
    """

    text_lower = text.lower()

    detected_skills = []

    for skill in KNOWN_SKILLS:

        if skill.lower() in text_lower:
            detected_skills.append(skill)

    return detected_skills


# --------------------------------------------------
# Detect email
# --------------------------------------------------

def extract_email(text):
    """
    Extract email address from resume text,
    including institutional/college email addresses
    that may be split across PDF lines.
    """

    # Remove spaces/newlines immediately before or after @
    cleaned_text = text.replace("\u00a0", " ")

    cleaned_text = re.sub(
        r"\s*@\s*",
        "@",
        cleaned_text
    )

    pattern = (
        r"\b[A-Za-z0-9._%+-]+"
        r"@[A-Za-z0-9.-]+"
        r"\.[A-Za-z]{2,}\b"
    )

    match = re.search(
        pattern,
        cleaned_text,
        re.IGNORECASE
    )

    if match:
        return match.group(0).strip()

    return None

# --------------------------------------------------
# Detect phone number
# --------------------------------------------------

def extract_phone(text):

    pattern = r"(\+91[\s-]?)?[6-9]\d{9}"

    match = re.search(pattern, text)

    if match:
        return match.group()

    return None


# --------------------------------------------------
# Generate strengths
# --------------------------------------------------

def generate_strengths(skills):

    strengths = []

    technical_skills = [
        skill for skill in skills
        if skill not in [
            "communication",
            "problem solving"
        ]
    ]

    if len(technical_skills) >= 5:
        strengths.append(
            "Good technical skill coverage"
        )

    if "python" in skills:
        strengths.append(
            "Python programming knowledge"
        )

    if "sql" in skills:
        strengths.append(
            "Database and SQL knowledge"
        )

    if "react" in skills:
        strengths.append(
            "Frontend development experience"
        )

    if "git" in skills:
        strengths.append(
            "Version control knowledge"
        )

    if "communication" in skills:
        strengths.append(
            "Communication skill is demonstrated"
        )

    return strengths


# --------------------------------------------------
# Generate weaknesses
# --------------------------------------------------

def generate_weaknesses(skills):

    weaknesses = []

    if "dsa" not in skills:
        weaknesses.append(
            "Data Structures and Algorithms "
            "is not clearly demonstrated"
        )

    if "git" not in skills:
        weaknesses.append(
            "Git/version control experience "
            "is not clearly mentioned"
        )

    if "api" not in skills:
        weaknesses.append(
            "API development experience "
            "is not clearly mentioned"
        )

    if "communication" not in skills:
        weaknesses.append(
            "Communication skills are not "
            "clearly demonstrated in the resume"
        )

    return weaknesses


# --------------------------------------------------
# Preparation recommendations
# --------------------------------------------------

def generate_recommendations(
    skills,
    weaknesses
):

    recommendations = []

    if "dsa" not in skills:
        recommendations.append(
            "Practice Data Structures and Algorithms "
            "regularly for technical interviews."
        )

    if "sql" not in skills:
        recommendations.append(
            "Improve SQL and database fundamentals."
        )

    if "git" not in skills:
        recommendations.append(
            "Learn Git and maintain projects "
            "using version control."
        )

    if "api" not in skills:
        recommendations.append(
            "Learn REST API development."
        )

    recommendations.append(
        "Add measurable results and achievements "
        "to project descriptions."
    )

    recommendations.append(
        "Keep projects relevant to the job role "
        "you are targeting."
    )

    return recommendations


# --------------------------------------------------
# MAIN RESUME ANALYSIS AGENT
# --------------------------------------------------

def analyze_resume(pdf_path):

    # 1. Extract resume text
    text = extract_text_from_pdf(pdf_path)
    
    print("\n--- EXTRACTED TEXT PREVIEW ---")
    print(text[:2000])
    print("-------------------------------")

    if not text.strip():
        raise ValueError(
            "No readable text found in the PDF."
        )

    # 2. Detect skills
    skills = detect_skills(text)

    # 3. Extract basic information
    email = extract_email(text)
    phone = extract_phone(text)

    # 4. Run Constraint Propagation
    role_matches = constraint_propagation(
        skills
    )

    # 5. Generate insights
    strengths = generate_strengths(
        skills
    )

    weaknesses = generate_weaknesses(
        skills
    )

    recommendations = generate_recommendations(
        skills,
        weaknesses
    )

    # 6. Return complete analysis
    return {

        "email": email,

        "phone": phone,

        "extracted_text": text,

        "skills": skills,

        "strengths": strengths,

        "weaknesses": weaknesses,

        "recommended_roles": role_matches,

        "recommendations": recommendations
    }


# --------------------------------------------------
# TEST THE AGENT
# --------------------------------------------------

if __name__ == "__main__":

    resume_path = "RESUME-1.pdf"

    try:

        # -----------------------------------------
        # Analyze resume
        # -----------------------------------------

        result = analyze_resume(
            resume_path
        )

        print(
            "\n========== RESUME ANALYSIS =========="
        )

        print("\nEmail:")
        print(result["email"])

        print("\nPhone:")
        print(result["phone"])

        print("\nSkills:")
        print(result["skills"])

        print("\nStrengths:")

        for item in result["strengths"]:
            print("-", item)

        print("\nWeaknesses:")

        for item in result["weaknesses"]:
            print("-", item)

        print("\nRecommended Roles:")

        for role in result[
            "recommended_roles"
        ]:

            print(
                f"- {role['role']} : "
                f"{role['match_score']}%"
            )

        print("\nRecommendations:")

        for item in result[
            "recommendations"
        ]:

            print("-", item)

        # -----------------------------------------
        # Save to database
        # -----------------------------------------

        with open(
            resume_path,
            "rb"
        ) as pdf_file:

            pdf_data = pdf_file.read()

        database_result = save_resume_analysis(

            user_id=1,

            filename="RESUME-1.pdf",

            pdf_data=pdf_data,

            analysis_result=result
        )

        print(
            "\n===================================="
        )

        print(
            "DATABASE SAVE SUCCESSFUL!"
        )

        print(
            f"Resume ID: "
            f"{database_result['resume_id']}"
        )

        print(
            f"Analysis ID: "
            f"{database_result['analysis_id']}"
        )

    except Exception as e:

        print(
            "\nResume analysis failed:"
        )

        print(e)