from dotenv import load_dotenv

from app.schemas import students, teacher
load_dotenv()
import os
import sys
if os.path.basename(os.getcwd()) == "app":
  parent_dir = os.path.dirname(os.getcwd())
  if parent_dir not in sys.path:
    sys.path.insert(0, parent_dir)

from app.database.database import engine, Base  
from app.database.database import get_db
from app.database.database import SessionLocal
from app.models.users import User
from app.models.students import Student
from app.models.teacher import Teacher
from app.models.notifcations import Notification
from app.models.attendance import Attendance
from app.models.competitions_registrations import CompetitionRegistration
from app.models.memorizations_records import MemorizationRecord
from app.models.competitions import Competition
from slowapi import Limiter
from slowapi.util import get_remote_address
from fastapi import FastAPI, Request,HTTPException
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware
from starlette.middleware.cors import CORSMiddleware
#rom app.routes import auth,students,teacher
from app.routes import auth 
from app.routes import students
from app.routes import teacher


Base.metadata.create_all(bind=engine)


#Base.metadata.create_all(bind=engine)
print("Database and tables created successfully!")
app=FastAPI(title="SirajAPI")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth.router)
#app.include_router(autth1.router)
app.include_router(students.router)
app.include_router(teacher.router)
@app.get('/')
def root():
    return {"message":"Welcome to Siraj API"}