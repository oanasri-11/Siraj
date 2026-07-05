from sqlalchemy.orm import Session
from app.models.users import User
from app.models.password_reset import PasswordReset
from fastapi import HTTPException
from datetime import timedelta, datetime
from passlib.context import CryptContext
import secrets
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

SMTP_SERVER = os.getenv("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
EMAIL_ADDRESS = os.getenv("EMAIL_ADDRESS", "")
EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD", "")
SENDER_NAME = os.getenv("SENDER_NAME", "QuranApp")
BACKEND_URL = os.getenv("BACKEND_URL", "http://localhost:8000")


# ---------- Password helpers ----------

def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


# ---------- User lookup ----------

def get_user_by_email(db: Session, email: str) -> User:
    return db.query(User).filter(User.email == email).first()


# ---------- Auth ----------

def create_user(db: Session, full_name: str, email: str, phone_number: str, password: str, role: str) -> User:
    existing = get_user_by_email(db, email)
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = User(
        full_name=full_name,
        email=email,
        phone_number=phone_number,
        hashed_password=hash_password(password),
        role=role,
        created_at=datetime.utcnow(),
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


def authenticate_user(db: Session, email: str, password: str) -> User:
    user = get_user_by_email(db, email)
    if not user or not verify_password(password, user.hashed_password):
        return None

    token = secrets.token_hex(32)
    user.token = token
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def logout_user(db: Session, user: User) -> bool:
    user.token = None
    db.add(user)
    db.commit()
    return True


def get_user_by_token(db: Session, token: str) -> User:
    return db.query(User).filter(User.token == token).first()


# ---------- Forgot / reset password ----------

def forgot_password_logic(db: Session, email: str) -> bool:
    user = get_user_by_email(db, email)
    if not user:
        # Don't reveal whether the email exists — return True either way
        return True

    token = secrets.token_hex(20)
    expires = datetime.utcnow() + timedelta(hours=1)

    db.query(PasswordReset).filter(PasswordReset.email == email).delete()

    reset_request = PasswordReset(email=email, token=token, expires=expires)
    db.add(reset_request)
    db.commit()

    redirect_link = f"{BACKEND_URL}/api/users/reset-password/{token}"

    msg = MIMEMultipart("alternative")
    msg["Subject"] = "Reset Password - QuranApp"
    msg["From"] = f"{SENDER_NAME} <{EMAIL_ADDRESS}>"
    msg["To"] = email

    html = f"""
    <html>
        <body style='text-align:center; font-family: Arial, sans-serif;'>
            <h2>Reset Your Password</h2>
            <p>You requested to reset your password for your QuranApp account.</p>
            <p>Click the button below to choose a new password:</p>
            <a href='{redirect_link}' style='background:#0f6e56;color:white;padding:12px 24px;text-decoration:none;border-radius:5px;display:inline-block;'>RESET MY PASSWORD</a>
            <p style='margin-top:20px; color:#666;'>This link expires in one hour.</p>
        </body>
    </html>
    """
    msg.attach(MIMEText(html, "html"))

    if not EMAIL_ADDRESS or not EMAIL_PASSWORD:
        raise HTTPException(status_code=500, detail="Email service not configured")

    try:
        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
            server.starttls()
            server.login(EMAIL_ADDRESS, EMAIL_PASSWORD)
            server.sendmail(EMAIL_ADDRESS, email, msg.as_string())
        return True
    except Exception as e:
        print(f"Email send error: {e}")
        return False


def reset_password_logic(db: Session, token: str, new_password: str) -> bool:
    reset_request = db.query(PasswordReset).filter(
        PasswordReset.token == token,
        PasswordReset.expires > datetime.utcnow()
    ).first()

    if not reset_request:
        raise HTTPException(status_code=400, detail="Token invalid or expired")

    user = get_user_by_email(db, reset_request.email)
    if user:
        user.hashed_password = hash_password(new_password)
        db.add(user)
        db.delete(reset_request)
        db.commit()
        return True
    return False






























def logout_user(db:Session,user:User)->bool:

  user.token=None
  db.add(user)
  db.commit()
  return True
















