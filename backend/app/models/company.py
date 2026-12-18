from sqlalchemy import Column, Integer, String, Text
from app.database.database import Base


class Company(Base):
    __tablename__ = "companies"

    id = Column(Integer, primary_key=True, index=True)

    # Company basic information
    name = Column(String(100), nullable=False, unique=True)
    logo = Column(String(255), nullable=True)
    website = Column(String(500), nullable=True)
    careers_url = Column(String(500), nullable=True)
    description = Column(Text, nullable=True)

    # Available locations
    locations = Column(String(500), nullable=True)

    # Job/role information
    role = Column(String(150), nullable=True)

    # Skills required for this company/role
    required_skills = Column(Text, nullable=True)

    # Skills that give additional match points
    preferred_skills = Column(Text, nullable=True)

    # Education requirement
    education = Column(String(255), nullable=True)

    # Experience level
    experience_level = Column(String(100), nullable=True)

    # Internship availability
    internship_available = Column(String(20), nullable=True)