from app.core.security import get_current_user
from app.models.user import User
from fastapi import (
    APIRouter,
    UploadFile,
    HTTPException,
    Depends
)

from app.agents.resume_agent import analyze_resume

from app.algorithms.constraint_propagation import (
    company_matching
)

from app.models.company import Company

from app.services.resume_analysis_service import (
    save_resume_analysis
)


router = APIRouter(
    prefix="/resume",
    tags=["Resume Analysis"]
)


@router.post("/analyze")
async def analyze_uploaded_resume(
    file: UploadFile,
    current_user: User = Depends(get_current_user)
):
    """
    Upload a resume PDF, analyze it,
    save the analysis, and return the result.
    """

    # -----------------------------------------
    # 1. Validate file
    # -----------------------------------------

    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="No file selected."
        )

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF resumes are supported."
        )

    # -----------------------------------------
    # 2. Read uploaded PDF
    # -----------------------------------------

    pdf_data = await file.read()

    if not pdf_data:
        raise HTTPException(
            status_code=400,
            detail="Uploaded PDF is empty."
        )

    # -----------------------------------------
    # 3. Temporarily save PDF
    # -----------------------------------------

    temp_filename = "uploaded_resume.pdf"

    with open(
        temp_filename,
        "wb"
    ) as temp_file:

        temp_file.write(pdf_data)

    try:

        # -----------------------------------------
        # 4. Analyze resume
        # -----------------------------------------

        analysis_result = analyze_resume(
            temp_filename
        )

        # -----------------------------------------
        # 5. Match resume with companies
        # -----------------------------------------

        from app.database.database import SessionLocal

        db = SessionLocal()

        try:

            companies = db.query(
                Company
            ).all()

            company_matches = company_matching(
                analysis_result["skills"],
                companies,
                limit=10
            )

        finally:

            db.close()

        # -----------------------------------------
        # 6. Save analysis to database
        # -----------------------------------------

        database_result = save_resume_analysis(

            user_id=current_user.id,

            filename=file.filename,

            pdf_data=pdf_data,

            analysis_result=analysis_result
        )

        # -----------------------------------------
        # 7. Return result to frontend
        # -----------------------------------------

        return {

            "success": True,

            "resume_id": database_result[
                "resume_id"
            ],

            "analysis_id": database_result[
                "analysis_id"
            ],

            "analysis": {

                "email": analysis_result[
                    "email"
                ],

                "phone": analysis_result[
                    "phone"
                ],

                "skills": analysis_result[
                    "skills"
                ],

                "strengths": analysis_result[
                    "strengths"
                ],

                "weaknesses": analysis_result[
                    "weaknesses"
                ],

                "recommended_roles":
                    analysis_result[
                        "recommended_roles"
                    ],

                "recommendations":
                    analysis_result[
                        "recommendations"
                    ],

                "company_matches":
                    company_matches
            }
        }

    finally:

        # Remove temporary file
        import os

        if os.path.exists(
            temp_filename
        ):
            os.remove(
                temp_filename
            )