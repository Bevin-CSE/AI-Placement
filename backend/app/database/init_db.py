from app.database.database import engine, Base
from app.models.company import Company
from app.models.user import User

Base.metadata.create_all(bind=engine)

print("Database tables created successfully!")