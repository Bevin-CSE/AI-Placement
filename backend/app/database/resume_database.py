from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker


DATABASE_URL = r"sqlite:///C:\Users\BEVIN ABRAHAM VB\OneDrive\Desktop\FOAI\AI-Placement\backend\data\resume_analysis.db"


engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)


ResumeSessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


ResumeBase = declarative_base()


def get_resume_db():
    db = ResumeSessionLocal()

    try:
        yield db
    finally:
        db.close()