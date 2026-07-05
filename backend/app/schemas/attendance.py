from pydantic import BaseModel, Field,ConfigDict
from typing import Optional
class AttendanceBase(BaseModel):
  date:str
  status:str
  notes:Optional[str]=None
class AttendanceCreate(AttendanceBase):
  student_id:int
  recorded_by:int

class AttendanceOut(AttendanceBase):
  id:int
  student_id:int
  recorded_by:int
  model_config = ConfigDict(from_attributes=True)
  


