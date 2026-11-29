from fastapi import APIRouter, Depends, HTTPException,FastAPI, Query
from sqlalchemy import String,Integer,DateTime
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.users import User
from app.models.students import Student
from app.crud import crud_students
from app.crud import crud_users

from app.schemas.students import StudentCreate, StudentOut
from sqlalchemy import or_,func,DateTime

router=APIRouter(
 prefix="/students",
 tags=["students"],
)



@router.post("/",response_model=StudentOut)
def create_student(student: StudentCreate, db: Session = Depends(get_db)):
    return crud_students.create_student(db=db, student=student)
@router.get('/',response_model=list[StudentOut])
def get_students(student:StudentCreate,db:Session =Depends(get_db)):
   return crud_students.get_students(db)
@router.delete("/")
def delete_allstudents(db:Session=Depends(get_db)):
    delete_allstudents(db)
    return {"Students deleted  !!!!!"}
#@#router.put('/modify_my_profile')
#def modify_profile( db:Session,age:int,parent_name:str,parent_phone:str,response_model=StudentOut):
 #r#eturn modify_profile(db,age,parent_name,parent_phone)

@router.get("/{student_id}", response_model=StudentOut)
def get_student_endpoint(student_id: int, db: Session = Depends(get_db)):
  student = crud_students.get_student(db, student_id)
  if not student:
    raise HTTPException(status_code=404, detail="Student not found")
  return student

@router.delete("/{student_email}")
def delete_student_endpoint(student_email: str, student_password: str, db: Session = Depends(get_db)):
  if crud_students.delete_student(db, student_email, student_password):
    return {"message": "Student deleted successfully"}
  raise HTTPException(status_code=404, detail="Student not found")
