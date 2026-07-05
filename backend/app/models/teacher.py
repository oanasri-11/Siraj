from sqlalchemy import Column ,Integer,String,Boolean,DateTime,ForeignKey,PrimaryKeyConstraint
from sqlalchemy.orm import relationship
from app.database.database import Base
from .users import User


class Teacher(User):
  __tablename__="teachers"
  id=Column(Integer,ForeignKey("users.id"),primary_key=True)
  mosque_school_name=Column(String(100),nullable=False)
  teaching_experience=Column(Integer,nullable=False)
  specialization=Column(String(100),nullable=False)
  __mapper_args__={
    "polymorphic_identity":"teacher",
  }
  