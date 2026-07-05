from sqlalchemy import Column, Integer, String, Boolean,ForeignKey
from sqlalchemy.orm import relationship
from app.database.database import Base
class Competition(Base):
  __tablename__="competitions"
  id=Column(Integer,primary_key=True,index=True)
  title=Column(String(100),nullable=False)
  description=Column(String(200),nullable=True)
  date=Column(String(50),nullable=False)
  location=Column(String(100),nullable=False)
  category=Column(String(50),nullable=False)
  dead_line=Column(String(50),nullable=False)
  status=Column(String(50),nullable=False) 
  

  


  # e.g., "upcoming", "ongoing", "completed"
 # registration_link=Column(String(200),nullable=True)
