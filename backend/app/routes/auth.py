from fastapi import Depends, HTTPException, status, APIRouter
from fastapi.security import APIKeyHeader
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database.database import get_db
from app.models.users import User
from app.crud import crud_users
from app.schemas.users import UserCreate
from pydantic import BaseModel, EmailStr
import secrets
from datetime import datetime, timedelta, timezone

router = APIRouter(prefix="/api/auth", tags=["authentication"])
token_header = APIKeyHeader(name="Authorization", auto_error=False)

TOKEN_TTL_DAYS = 14


def build_expiring_token() -> str:
    expires_at = datetime.now(timezone.utc) + timedelta(days=TOKEN_TTL_DAYS)
    expires_ts = int(expires_at.timestamp())
    return f"tk_{expires_ts}_{secrets.token_hex(24)}"


def is_token_expired(token: str) -> bool:
    try:
        if not token.startswith("tk_"):
            return True
        parts = token.split("_", 2)
        expires_ts = int(parts[1])
        now_ts = int(datetime.now(timezone.utc).timestamp())
        return now_ts > expires_ts
    except Exception:
        return True


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class LoginResponse(BaseModel):
    success: bool
    token: str
    user_id: int
    full_name: str
    email: str
    role: str
    message: str


def get_current_user(
    db: Session = Depends(get_db),
    token: str = Depends(token_header)
) -> User:
    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing authentication token")

    if token.startswith("Bearer "):
        token = token[len("Bearer "):]

    user = db.query(User).filter(User.token == token).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid authentication token")

    if is_token_expired(token):
        user.token = None
        db.add(user)
        db.commit()
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired. Please log in again.")

    return user


@router.post("/login", response_model=LoginResponse)
def login(request: LoginRequest, db: Session = Depends(get_db)):
    normalized_email = request.email.strip().lower()
    user = db.query(User).filter(func.lower(User.email) == normalized_email).first()

    if not user or not crud_users.verify_password(request.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = build_expiring_token()
    user.token = token
    db.add(user)
    db.commit()
    db.refresh(user)

    return {
        "success": True,
        "token": token,
        "user_id": user.id,
        "full_name": user.full_name,
        "email": user.email,
        "role": user.role,
        "message": "Login successful"
    }


@router.post("/signup")
def signup(payload: UserCreate, db: Session = Depends(get_db)):
    user = crud_users.create_user(
        db,
        full_name=payload.full_name,
        email=payload.email,
        phone_number=payload.phone_number,
        password=payload.password,
        role=payload.role,
    )
    return {"success": True, "user_id": user.id, "message": "Registration successful"}


@router.post("/logout")
def logout(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    current_user.token = None
    db.add(current_user)
    db.commit()
    return {"success": True, "message": "Logout successful"}