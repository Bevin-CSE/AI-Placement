# Constraint Propagation Algorithm
# Used for Resume -> Job Role Matching


ROLE_REQUIREMENTS = {

    "Software Developer": {
        "python",
        "java",
        "sql",
        "git",
        "dsa"
    },

    "Frontend Developer": {
        "html",
        "css",
        "javascript",
        "react",
        "git"
    },

    "Backend Developer": {
        "python",
        "sql",
        "api",
        "database",
        "git"
    },

    "Full Stack Developer": {
        "html",
        "css",
        "javascript",
        "react",
        "python",
        "sql",
        "git"
    },

    "Data Analyst": {
        "python",
        "sql",
        "excel",
        "statistics",
        "data analysis"
    }
}


def normalize_skills(skills):
    """
    Convert all skill names to lowercase
    so comparison is consistent.
    """

    return {
        skill.strip().lower()
        for skill in skills
        if skill and skill.strip()
    }


def calculate_match(resume_skills, required_skills):
    """
    Apply constraints between resume skills
    and the skills required for a role.
    """

    resume_skills = normalize_skills(resume_skills)
    required_skills = normalize_skills(required_skills)

    matched_skills = resume_skills.intersection(
        required_skills
    )

    missing_skills = required_skills.difference(
        resume_skills
    )

    if len(required_skills) == 0:
        score = 0
    else:
        score = (
            len(matched_skills)
            / len(required_skills)
        ) * 100

    return {
        "score": round(score, 2),
        "matched_skills": sorted(matched_skills),
        "missing_skills": sorted(missing_skills)
    }


def constraint_propagation(resume_skills):
    """
    Main Constraint Propagation algorithm.

    Resume skills are compared against the constraints
    of every available job role.

    Roles with no matching skills are filtered out.
    """

    resume_skills = normalize_skills(resume_skills)

    possible_roles = []

    for role, required_skills in ROLE_REQUIREMENTS.items():

        result = calculate_match(
            resume_skills,
            required_skills
        )

        # Constraint:
        # At least one required skill should match.
        if len(result["matched_skills"]) > 0:

            possible_roles.append({
                "role": role,
                "match_score": result["score"],
                "matched_skills": result["matched_skills"],
                "missing_skills": result["missing_skills"]
            })

    # Highest matching roles first
    possible_roles.sort(
        key=lambda x: x["match_score"],
        reverse=True
    )

    return possible_roles


# --------------------------------------------------
# TEST
# --------------------------------------------------

if __name__ == "__main__":

    sample_resume_skills = [
        "Python",
        "SQL",
        "React",
        "HTML",
        "CSS",
        "Git"
    ]

    results = constraint_propagation(
        sample_resume_skills
    )

    print("\nResume Role Analysis")
    print("--------------------")

    for result in results:

        print(
            f"\nRole: {result['role']}"
        )

        print(
            f"Match Score: {result['match_score']}%"
        )

        print(
            f"Matched Skills: "
            f"{result['matched_skills']}"
        )

        print(
            f"Missing Skills: "
            f"{result['missing_skills']}"
        )
        # --------------------------------------------------
# COMPANY MATCHING
# --------------------------------------------------

def parse_company_skills(skill_text):
    """
    Convert company skill text stored in the database
    into a normalized set of skills.
    """

    if not skill_text:
        return set()

    # Support comma-separated skills
    skills = skill_text.split(",")

    return normalize_skills(skills)


def calculate_company_match(
    resume_skills,
    company
):
    """
    Compare resume skills against a company's
    required and preferred skills.
    """

    resume_skills = normalize_skills(
        resume_skills
    )

    required_skills = parse_company_skills(
        company.required_skills
    )

    preferred_skills = parse_company_skills(
        company.preferred_skills
    )

    # ------------------------------------------
    # Required skill matching
    # ------------------------------------------

    matched_required = (
        resume_skills.intersection(
            required_skills
        )
    )

    missing_required = (
        required_skills.difference(
            resume_skills
        )
    )

    # ------------------------------------------
    # Preferred skill matching
    # ------------------------------------------

    matched_preferred = (
        resume_skills.intersection(
            preferred_skills
        )
    )

    # ------------------------------------------
    # Required skill score
    # ------------------------------------------

    if required_skills:

        required_score = (
            len(matched_required)
            / len(required_skills)
        ) * 100

    else:

        required_score = 0

    # ------------------------------------------
    # Preferred skill score
    # ------------------------------------------

    if preferred_skills:

        preferred_score = (
            len(matched_preferred)
            / len(preferred_skills)
        ) * 100

    else:

        preferred_score = 0

    # ------------------------------------------
    # Final company fit score
    # ------------------------------------------

    final_score = (
        required_score * 0.70
        +
        preferred_score * 0.30
    )

    return {

        "company_id": company.id,

        "company_name": company.name,

        "logo": company.logo,

        "website": company.website,

        "careers_url": company.careers_url,

        "description": company.description,

        "locations": company.locations,

        "role": company.role,

        "match_score": round(
            final_score,
            2
        ),

        "matched_skills": sorted(
            matched_required
        ),

        "missing_skills": sorted(
            missing_required
        ),

        "preferred_skills_matched": sorted(
            matched_preferred
        )
    }


def company_matching(
    resume_skills,
    companies,
    limit=10
):
    """
    Match the resume against all companies
    and return the top matching companies.
    """

    matches = []

    for company in companies:

        result = calculate_company_match(
            resume_skills,
            company
        )

        # Constraint:
        # Company should have at least
        # one matching required skill.
        if len(result["matched_skills"]) > 0:

            matches.append(result)

    # Highest matching companies first
    matches.sort(
        key=lambda x: x["match_score"],
        reverse=True
    )

    # Return top N companies
    return matches[:limit]