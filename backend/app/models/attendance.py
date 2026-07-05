
from sqlalchemy import Column, ForeignKey, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database.database import Base
class Attendance(Base):
  __tablename__="attendances"
  id=Column(Integer,primary_key=True,index=True)
  student_id=Column(Integer,ForeignKey("students.id"),nullable=False)
  date=Column(DateTime,nullable=False)
  status=Column(String(40),nullable=False)
  recorded_by=Column(Integer,ForeignKey("users.id"),nullable=False)
  notes=Column(String(200),nullable=True)
  student = relationship("Student", back_populates="attendance_records")
  creator = relationship("User")
  student = relationship("Student", back_populates="attendance_records")
  teacher = relationship("User", foreign_keys=[recorded_by])