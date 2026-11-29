
from sqlalchemy.orm import Session
from sqlalchemy import DateTime 
from datetime import datetime
from app.models.users import User
from app.schemas.users import UserCreate, UserOut
from app.schemas.students import StudentCreate, StudentOut
from fastapi import HTTPException
from app.core.security import hash_password,password_matches
from app.models.students import Student
from app.models.teacher import Teacher
from app.schemas.teacher import TeacherCreate, TeacherOut
from app.schemas.users import UserCreate, UserOut
def create_teacher(db:Session, teacher:TeacherCreate):
    if teacher.password != teacher.confirm_password:
        raise HTTPException(status_code=400, detail="Passwords do not match")
    
    existing_user = db.query(User).filter(User.email == teacher.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = hash_password(teacher.password)
    data = teacher.model_dump(exclude={'confirm_password', 'password'})
    db_teacher = Teacher(**data, hashed_password=hashed_password, role="teacher", created_at=datetime.utcnow())
    db.add(db_teacher)
    db.commit()
    db.refresh(db_teacher)
    return db_teacher

def get_teacher(db:Session, teacher_id:int):
    teacher = db.query(Teacher).filter(Teacher.id==teacher_id).first()
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")
    return teacher

def get_teachers(db:Session):
    return db.query(Teacher).all()

def delete_teacher(db:Session, teacher_id:int):
    teacher = db.query(Teacher).filter(Teacher.id==teacher_id).first()
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")
    db.delete(teacher)
    db.commit()
    return True

def delete_all_teachers(db:Session):
    db.query(Teacher).delete()
    db.commit()

def modify_password(db:Session, teacher_email:str, old_password:str, new_password:str):
    teacher = db.query(Teacher).filter(Teacher.email==teacher_email).first()
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")
    if not password_matches(old_password, teacher.hashed_password):
        raise HTTPException(status_code=400, detail="Old password is incorrect")
    teacher.hashed_password = hash_password(new_password)
    db.add(teacher)
    db.commit()
    db.refresh(teacher)
    return teacher