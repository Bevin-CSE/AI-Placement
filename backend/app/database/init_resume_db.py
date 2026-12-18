from app.database.resume_database import ResumeBase, engine

# Import models so SQLAlchemy knows about the tables
from app.models import resume_analysis


def init_resume_database():
    ResumeBase.metadata.create_all(bind=engine)

    print("Resume Analysis Database initialized successfully!")
    print("Tables created:")
    print("- resume_files")
    print("- resume_analysis")
    print("- role_matches")
    print("- company_matches")
    print("- recommendations")


if __name__ == "__main__":
    init_resume_database()