from app.schemas.users import UserCreate, UserOut
from typing import Optional
from pydantic import ConfigDict


class TeacherCreate(UserCreate):
    # From UI
    mosque_school_name: Optional[str] = None
    teaching_experience: Optional[str] = None
    specialization: Optional[str] = None

class TeacherOut(UserOut):
    mosque_school_name: Optional[str] = None
    teaching_experience: Optional[str] = None
    specialization: Optional[str] = None
    model_config = ConfigDict(from_attributes=True)