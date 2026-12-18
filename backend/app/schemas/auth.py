from pydantic import BaseModel


class RegisterRequest(BaseModel):
    firstName: str
    lastName: str
    email: str
    password: str
    confirmPassword: str
    dob: str
    age: int
    gender: str
    institution: str
    studyYear: str
    category: str


class LoginRequest(BaseModel):
    email: str
    password: str