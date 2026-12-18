from sqlalchemy import Column, Integer, String
from app.database.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    first_name = Column(String(100), nullable=False)
    last_name = Column(String(100), nullable=False)

    email = Column(String(255), unique=True, index=True, nullable=False)
    password = Column(String(255), nullable=False)

    dob = Column(String(20), nullable=False)
    age = Column(Integer, nullable=False)

    gender = Column(String(50), nullable=False)

    institution = Column(String(255), nullable=False)
    study_year = Column(String(20), nullable=False)
    category = Column(String(20), nullable=False)