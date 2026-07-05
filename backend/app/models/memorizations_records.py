from sqlalchemy import Column, Integer, String,ForeignKey,DateTime
from sqlalchemy.orm import relationship
from app.database.database import Base
class MemorizationRecord(Base):
  __tablename__="memorization_records"
  id=Column(Integer,primary_key=True,index=True)
  student_id=Column(Integer,ForeignKey("students.id"),nullable=False)
  teacher_id=Column(Integer,ForeignKey("users.id"),nullable=False)
  surah_name=Column(String(100),nullable=False)
  start_ayah=Column(Integer,nullable=False)
  end_ayah=Column(Integer,nullable=False)
  date_recorded=Column(DateTime,nullable=False)
  type=Column(String(50),nullable=False) 
  evaluation=Column(String(100),nullable=False)
  evaluated_by=Column(Integer,ForeignKey("users.id"),nullable=False) # e.g., "memorization", "revision"

  student = relationship("Student", back_populates="memorization_records")
  teacher = relationship("User")