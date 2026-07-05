from pydantic import BaseModel,EmailStr,Field,ConfigDict
from typing import Optional
class CompetitionBase(BaseModel):
  title :str
  description:Optional[str]=None
  date:str
  dead_line:str
  status:str
  category:str
  location:str

class CompetitionCreate(CompetitionBase):
  pass 
class CompetitionOut(CompetitionBase):
  id:int
  model_config = ConfigDict(from_attributes=True)



