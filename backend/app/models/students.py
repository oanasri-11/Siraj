from sqlalchemy import Column, Integer, String,Boolean,ForeignKey,DateTime
from sqlalchemy.orm import relationship
from app.database.database import Base
from .users import User
from app.models.notifcations import Notification
class Student(User):
  __tablename__="students"
  id=Column(Integer,ForeignKey("users.id"),primary_key=True,index=True)
  #user_id=Column(Integer,ForeignKey("users.id"),nullable=False)
 # parent_id=Column(Integer,ForeignKey("users.id"),nullable=False)
  teacher_id=Column(Integer,ForeignKey("teachers.id"),nullable=False)
  age=Column(Integer,nullable=False)
  parent_name=Column(String(100),nullable=False)
  parent_phone=Column(String(20),nullable=False)

  
  
  __mapper_args__={
    "polymorphic_identity":"student",}

 # user_profile = relationship("User", foreign_keys=[student_id], back_populates="student_profile")
  ##parent = relationship("User", foreign_keys=[parent_id])
  teacher = relationship("Teacher", foreign_keys=[teacher_id],back_populates="students")
  competition_participations = relationship("CompetitionRegistration", back_populates="student")
  attendance_records = relationship("Attendance", back_populates="student")
  memorization_records = relationship("MemorizationRecord", back_populates="student")
  