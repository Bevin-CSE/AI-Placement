from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session


from app.database.database import get_db
from app.models.user import User
from app.schemas.auth import RegisterRequest, LoginRequest
from app.core.security import create_access_token


router = APIRouter(
    prefix="/api/auth",
    tags=["Authentication"]
)




@router.get("/test")
def auth_test():
    return {
        "message": "Authentication API is working!"
    }


@router.post("/register")
def register_user(
    request: RegisterRequest,
    db: Session = Depends(get_db)
):
    # Check password confirmation
    if request.password != request.confirmPassword:
        raise HTTPException(
            status_code=400,
            detail="Passwords do not match"
        )

    # Check whether email already exists
    existing_user = (
        db.query(User)
        .filter(User.email == request.email)
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    # Create new user
    new_user = User(
        first_name=request.firstName,
        last_name=request.lastName,
        email=request.email,
        password=request.password,
        dob=request.dob,
        age=request.age,
        gender=request.gender,
        institution=request.institution,
        study_year=request.studyYear,
        category=request.category
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "Account created successfully",
        "user_id": new_user.id,
        "email": new_user.email
    }


@router.post("/login")
def login_user(
    request: LoginRequest,
    db: Session = Depends(get_db)
):
    user = (
        db.query(User)
        .filter(User.email == request.email)
        .first()
    )

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if user.password != request.password:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )
        
        
    access_token = create_access_token(
        user_id=user.id
    )

    return {
        "message": "Login successful",
        "access_token": access_token,
        "token_type":"bearer",
        "user_id": user.id,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "email": user.email
    }