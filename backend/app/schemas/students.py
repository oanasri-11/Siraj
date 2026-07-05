from app.schemas.users import UserCreate, UserOut
from pydantic import ConfigDict
from typing import Optional

class StudentCreate(UserCreate):
    # From UI
    age: Optional[int] = None
    parent_name: Optional[str] = None
    parent_phone: Optional[str] = None
    teacher_id: Optional[int] = None  # اختر المعلم

class StudentOut(UserOut):
    age: Optional[int] = None
    parent_name: Optional[str] = None
    parent_phone: Optional[str] = None
    teacher_id: Optional[int] = None
    model_config = ConfigDict(from_attributes=True)
  

  

