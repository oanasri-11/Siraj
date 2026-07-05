from sqlalchemy import Column, Integer, String,Boolean,ForeignKey,DateTime
from sqlalchemy.orm import relationship
from app.database.database import Base
class Student(Base):
  __tablename__="students"
  id=Column(Integer,primary_key=True,index=True)
  user_id=Column(Integer,ForeignKey("users.id"),nullable=False)
  parent_id=Column(Integer,ForeignKey("users.id"),nullable=False)
  teacher_id=Column(Integer,ForeignKey("users.id"),nullable=False)
  date_birth=Column(DateTime,nullable=False)
  registriation_date=Column(DateTime,nullable=False)
  current_level=Column(String(60),nullable=False)
  #__mapper_args__={
    #"polymorphic_identity":"student",}

  user_profile = relationship("User", foreign_keys=[user_id], back_populates="student_profile")
  parent = relationship("User", foreign_keys=[parent_id])
  teacher = relationship("User", foreign_keys=[teacher_id])
  competition_participations = relationship("CompetitionRegistration", back_populates="student")
  attendance_records = relationship("Attendance", back_populates="student")
  memorization_records = relationship("MemorizationRecord", back_populates="student")
  