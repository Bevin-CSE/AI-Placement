from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.auth import router as auth_router
from app.api.resume_analysis import router as resume_analysis_router
from app.api.mock_interview import router as mock_interview_router
from app.api.tavus import router as tavus_router


app = FastAPI(title="AI Placement Mentor")


# CORS - Allow Next.js frontend to communicate with FastAPI
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://ai-placement-puce.vercel.app",
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://ai-placement-puce.vercel.app",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["*"],
    expose_headers=["*"],
)

app.include_router(auth_router)
app.include_router(resume_analysis_router)
app.include_router(mock_interview_router)
app.include_router(tavus_router)


@app.get("/")
def home():
    return {
        "message": "AI Placement Mentor Backend is Running!"
    }