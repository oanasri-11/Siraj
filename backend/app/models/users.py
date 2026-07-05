from sqlalchemy import Column ,Integer,String,Boolean,DateTime,ForeignKey,PrimaryKeyConstraint
from sqlalchemy.orm import relationship
from app.database.database import Base

class User(Base):
  __tablename__="users"
  id=Column(Integer,primary_key=True,index=True)
  full_name=Column(String(100),nullable=False)
  email=Column(String(100),nullable=False,unique=True,index=True)
  phone_number=Column(String(20),nullable=False,unique=True,index=True)
  hashed_password=Column(String(200),nullable=False)
  role=Column(String(50),nullable=False,default="user")
  created_at=Column(DateTime,nullable=False)
  token=Column(String(200),nullable=True)
  
  __mapper_args__={
    "polymorphic_identity":"user",
    "polymorphic_on":role,

  }