from sqlalchemy import Column, Integer, String, Boolean,ForeignKey, DateTime
from sqlalchemy.orm import relationship
from app.database.database import Base
class CompetitionRegistration(Base):
  __tablename__="competition_registrations"
  id=Column(Integer,primary_key=True,index=True)
  student_id=Column(Integer,ForeignKey("students.id"),nullable=False)
  competition_id=Column(Integer,ForeignKey("competitions.id"),nullable=False)
  registration_date=Column(DateTime,nullable=False)
  status=Column(String(50),nullable=False) 
  notes =Column(String(50),nullable=True) 
  rank=Column(Integer,nullable=True)
  score=Column(Integer,nullable=True)
  # 
  # 
  # e.g., "registered", "cancelled", "waitlisted"
  student = relationship("Student", back_populates="competition_participations")
  competition = relationship("Competition", back_populates="participants")
  participants = relationship("CompetitionRegistration", back_populates="competition")