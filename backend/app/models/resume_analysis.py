from datetime import datetime

from sqlalchemy import Integer, String, Text, Float, LargeBinary, ForeignKey, DateTime
from sqlalchemy.orm import Mapped, mapped_column

from app.database.resume_database import ResumeBase


class ResumeFile(ResumeBase):
    __tablename__ = "resume_files"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id: Mapped[int] = mapped_column(
        Integer,
        nullable=False
    )

    filename: Mapped[str] = mapped_column(
        String(255),
        nullable=False
    )

    pdf_data: Mapped[bytes] = mapped_column(
        LargeBinary,
        nullable=False
    )

    uploaded_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow
    )


class ResumeAnalysis(ResumeBase):
    __tablename__ = "resume_analysis"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    resume_id: Mapped[int] = mapped_column(
        ForeignKey("resume_files.id"),
        nullable=False
    )

    extracted_text: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    resume_score: Mapped[float] = mapped_column(
        Float,
        default=0
    )

    skills: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    education: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    projects: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    experience: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    strengths: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    weaknesses: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow
    )


class RoleMatch(ResumeBase):
    __tablename__ = "role_matches"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    analysis_id: Mapped[int] = mapped_column(
        ForeignKey("resume_analysis.id"),
        nullable=False
    )

    role_name: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    match_score: Mapped[float] = mapped_column(
        Float,
        default=0
    )

    matched_skills: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    missing_skills: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )


class CompanyMatch(ResumeBase):
    __tablename__ = "company_matches"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    analysis_id: Mapped[int] = mapped_column(
        ForeignKey("resume_analysis.id"),
        nullable=False
    )

    company_name: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    match_score: Mapped[float] = mapped_column(
        Float,
        default=0
    )

    reason: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )


class Recommendation(ResumeBase):
    __tablename__ = "recommendations"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    analysis_id: Mapped[int] = mapped_column(
        ForeignKey("resume_analysis.id"),
        nullable=False
    )

    recommendation_type: Mapped[str | None] = mapped_column(
        String(100),
        nullable=True
    )

    recommendation: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )