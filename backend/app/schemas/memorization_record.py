from pydantic import BaseModel, Field,ConfigDict
from typing import Optional
class MemorizationRecordBase(BaseModel):
  surah_name:str
  start_ayah:int
  end_ayah:int
  type:str #حفظ or مراجعة
  evaluation:str
class MemorizationRecordCreate(MemorizationRecordBase):
  student_id:int
  evaluated_by:int
  date_recorded:str

class MemorizationRecordOut(MemorizationRecordBase):
  id:int
  student_id:int
  evaluated_by:int
  date_recorded:str
  model_config = ConfigDict(from_attributes=True)    