from sqlalchemy import Column, Integer, String, DateTime
from app.database.database import Base

class PasswordReset(Base):
    __tablename__ = "password_resets"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(100), nullable=False, index=True)
    token = Column(String(100), nullable=False, unique=True)
    expires = Column(DateTime, nullable=False)