from pydantic import BaseMode, BaseModel, BaseModell, BaseModell,EmailStr,Field,ConfigDict
from typing import Optional

class StudentBase(BaseModel):
  full_name:str
  current_level:Optional[str]=None
  parent_id:Optional[int]=None

class StudentCreate(StudentBase):
  password:str
  confirm_password:str

class StudentOut(StudentBase):
  id:int
  parent_id:Optional[int]=None
  model_config = ConfigDict(from_attributes=True)

  

  

