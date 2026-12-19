
import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from sqlalchemy.engine import make_url

# Load .env from project root
PROJECT_ROOT = Path(__file__).resolve().parents[3]
load_dotenv(PROJECT_ROOT / ".env")

DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL not found in project .env file")

# Configure PostgreSQL with pg8000 driver
db_url = make_url(DATABASE_URL)

if db_url.drivername == "postgresql":
    db_url = db_url.set(drivername="postgresql+pg8000")

# Remove parameters not supported by pg8000
query_params = dict(db_url.query)
query_params.pop("sslmode", None)
query_params.pop("channel_binding", None)
db_url = db_url.set(query=query_params)

engine = create_engine(
    db_url,
    connect_args={"ssl_context": True},
    pool_pre_ping=True
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
