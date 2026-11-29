from fastapi import APIRouter, Depends, HTTPException,FastAPI, Query

from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.users import User
from app.models.students import Student
from app.crud import crud_students, crud_users
from app.schemas.students import StudentCreate, StudentOut
from app.schemas.teacher import TeacherCreate,  TeacherOut
from app.models.teacher import Teacher
from sqlalchemy import Integer, or_,func,DateTime
from app.crud import crud_teachers


router =APIRouter (
prefix="/teachers",
tags=["teachers"]




)
@router.post("/",response_model=TeacherOut)
def create_teacher(teacher: TeacherCreate, db: Session = Depends(get_db)):
    return crud_teachers.create_teacher(db=db, teacher=teacher)



@router.get('/',response_model=list[TeacherOut])
def get_teachers(teacher:TeacherCreate,db:Session =Depends(get_db)):
   return crud_teachers.get_teachers(db)


@router.delete("/")
def delete_all_teachers(db:Session=Depends(get_db)):
    delete_all_teachers(db)
    return {"Teachers deleted  !!!!!"}




#@router.put('/modify_my_profile')
#def modify_profile( db:Session,mosque_school_name:str,teaching_experience:int,specialization:str,response_model=TeacherOut):
 #return modify_profile(db,mosque_school_name,teaching_experience,specialization)

@router.get("/{teacher_id}", response_model=TeacherOut)
def get_teacher_endpoint(teacher_id: int, db: Session = Depends(get_db)):
  teacher = crud_teachers.get_teacher(db, teacher_id)
  if not teacher:
    raise HTTPException(status_code=404, detail="Teacher not found")
  return teacher

@router.delete("/{teacher_email}")
def delete_teacher_endpoint(teacher_email: str, teacher_password: str, db: Session = Depends(get_db)):
  if crud_teachers.delete_teacher(db, teacher_email, teacher_password):
    return {"message": "Teacher deleted successfully"}
  raise HTTPException(status_code=404, detail="Teacher not found")