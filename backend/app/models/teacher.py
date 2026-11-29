from sqlalchemy import Column ,Integer,String,Boolean,DateTime,ForeignKey,PrimaryKeyConstraint
from sqlalchemy.orm import relationship
from app.database.database import Base
from app.models.students import Student
from .users import User


class Teacher(User):
  __tablename__="teachers"
  id=Column(Integer,ForeignKey("users.id"),primary_key=True)
  mosque_school_name=Column(String(100),nullable=False)
  teaching_experience=Column(Integer,nullable=False)
  specialization=Column(String(100),nullable=False)


  students = relationship("Student", back_populates="teacher",foreign_keys=[Student.teacher_id])
  notifications = relationship("Notification", back_populates="user")
  
  __mapper_args__={
    "polymorphic_identity":"teacher",
  }
  