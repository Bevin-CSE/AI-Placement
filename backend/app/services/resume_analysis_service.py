from app.database.resume_database import ResumeSessionLocal

from app.models.resume_analysis import (
    ResumeFile,
    ResumeAnalysis,
    RoleMatch,
    CompanyMatch,
    Recommendation
)


def save_resume_analysis(
    user_id,
    filename,
    pdf_data,
    analysis_result
):
    """
    Save complete resume analysis into
    resume_analysis.db
    """

    db = ResumeSessionLocal()

    try:

        # -----------------------------------------
        # 1. Save uploaded PDF
        # -----------------------------------------

        resume_file = ResumeFile(
            user_id=user_id,
            filename=filename,
            pdf_data=pdf_data
        )

        db.add(resume_file)

        # Get generated resume ID
        db.flush()

        # -----------------------------------------
        # 2. Save main resume analysis
        # -----------------------------------------

        resume_analysis = ResumeAnalysis(
            resume_id=resume_file.id,

            extracted_text=analysis_result.get(
                "extracted_text"
            ),

            resume_score=calculate_resume_score(
                analysis_result
            ),

            skills=", ".join(
                analysis_result.get(
                    "skills",
                    []
                )
            ),

            education=None,

            projects=None,

            experience=None,

            strengths="; ".join(
                analysis_result.get(
                    "strengths",
                    []
                )
            ),

            weaknesses="; ".join(
                analysis_result.get(
                    "weaknesses",
                    []
                )
            )
        )

        db.add(resume_analysis)

        db.flush()

        # -----------------------------------------
        # 3. Save role matches
        # -----------------------------------------

        for role in analysis_result.get(
            "recommended_roles",
            []
        ):

            role_match = RoleMatch(

                analysis_id=resume_analysis.id,

                role_name=role.get(
                    "role"
                ),

                match_score=role.get(
                    "match_score",
                    0
                ),

                matched_skills=", ".join(
                    role.get(
                        "matched_skills",
                        []
                    )
                ),

                missing_skills=", ".join(
                    role.get(
                        "missing_skills",
                        []
                    )
                )
            )

            db.add(role_match)

        # -----------------------------------------
        # 4. Save recommendations
        # -----------------------------------------

        for recommendation in analysis_result.get(
            "recommendations",
            []
        ):

            recommendation_record = Recommendation(

                analysis_id=resume_analysis.id,

                recommendation_type="Preparation",

                recommendation=recommendation
            )

            db.add(
                recommendation_record
            )

        # -----------------------------------------
        # 5. Commit everything
        # -----------------------------------------

        db.commit()

        return {
            "success": True,
            "resume_id": resume_file.id,
            "analysis_id": resume_analysis.id
        }

    except Exception:

        db.rollback()

        raise

    finally:

        db.close()


def calculate_resume_score(
    analysis_result
):
    """
    Calculate an initial resume score.

    This is a simple backend score for now.
    We can make it more sophisticated later.
    """

    skills = analysis_result.get(
        "skills",
        []
    )

    strengths = analysis_result.get(
        "strengths",
        []
    )

    weaknesses = analysis_result.get(
        "weaknesses",
        []
    )

    score = 0

    # Skills
    score += min(
        len(skills) * 5,
        50
    )

    # Strengths
    score += min(
        len(strengths) * 5,
        25
    )

    # Weakness penalty
    score -= min(
        len(weaknesses) * 3,
        15
    )

    return max(
        0,
        min(score, 100)
    )