from fastapi import FastAPI,Depends,APIRouter,status,Query,HTTPException
from sqlalchemy import Session
from pydantic import BaseModel, EmailStr
from app.database.database import get_db
from app.crud import crud_users
from app.models import User
import secrets



router=APIRouter(prefix="/api/users",tags=["users"])

class LoginRequest(BaseModel):
    email: EmailStr
    password: str
#!LOGOUT 
@router.post("/logout")
def logout_endpoint(current_user:User=Depends(crud_users.get_current_user)):
    """
    Logout the current user by invalidating their token.
    
    - **current_user**: The currently authenticated user
    """
    # Invalidate the user's token (implementation depends on your token management strategy)
    crud_users.invalidate_user_token(current_user)
    return {"message": "Successfully logged out."}
#!LOGIN 
@router.post("/login")
def login(credentials: LoginRequest, db: Session = Depends(get_db)):
    user = crud_users.authenticate_user(db, email=credentials.email, password=credentials.password)
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
        )
    
    if user.status == "pending":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account is pending admin approval. Please wait for verification.",
        )
    
    if user.status == "rejected":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account has been rejected. Please contact support.",
        )
    
    if user.status == "banned":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Your account has been banned. Please contact support.",
        )
    
    return {
        "token": user.token,
        "email": user.email,
        "type": user.type,
        "status": user.status
    }