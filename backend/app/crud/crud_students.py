
import datetime

from sqlalchemy.orm import Session
from app.models.users import User
from app.schemas.users import UserCreate, UserOut
from app.schemas.students import StudentCreate, StudentOut
from fastapi import HTTPException
from app.core.security import hash_password,password_matches
from app.models.students import Student

def create_student(db:Session, student:StudentCreate):
    if student.password != student.confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match")
    
    existing_user = db.query(User).filter(User.email == student.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = hash_password(student.password)  # ← move here
    data = student.model_dump(exclude={'confirm_password', 'password'})
    db_student = Student(**data, hashed_password=hashed_password, role="student", created_at=datetime.utcnow())
    db.add(db_student)
    db.commit()
    db.refresh(db_student)
    return db_student
def get_student(db:Session,student_id:int):
  student=db.query(Student).filter(Student.id==student_id).first()
  return student
def get_students(db:Session):
  return db.query(Student).all()
def delete_student(db:Session, student_id:int):
    student = db.query(Student).filter(Student.id==student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    db.delete(student)
    db.commit()
    return True
  
def delete_all_students(db:Session):
    db.query(Student).delete()
    db.commit()
def modify_password(db:Session,student_email:str,old_password:str,new_password:str):
  student = db.query(Student).filter(Student.email==student_email).first()
  if student:
    if not password_matches(old_password, student.hashed_password):
      raise HTTPException(status_code=404, detail="Student not found or old password is incorrect")
    student.hashed_password = hash_password(new_password)
    db.add(student)
    db.commit()
    db.refresh(student)
    return student
  raise HTTPException(status_code=404, detail="Student not found or old password is incorrect")
  

