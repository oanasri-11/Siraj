from pydantic import BaseModel, Field,ConfigDict
from typing import Optional
class CompetitionRegistrationBase(BaseModel):
  
  registration_date:str
  status:str #pending, approved, rejected
  
class CompetitionRegistrationCreate(CompetitionRegistrationBase):
  student_id:int
  competition_id:int
  registration_date:str

class CompetitionRegistrationOut(CompetitionRegistrationBase):
  id:int
  student_id:int
  competition_id:int
  registration_date:str
  model_config = ConfigDict(from_attributes=True)  
  notes=Optional[str]=None
  score=Optional[int]=None
  rank=Optional[int]=None
