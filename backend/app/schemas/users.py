from pydantic import BaseModel,EmailStr,Field,ConfigDict
from typing import Optional
class UserBase(BaseModel):
  email: EmailStr
  phone_number:Optional[str] = None

class UserCreate(UserBase):
  password:str

class UserOut(BaseModel):
  id:int
  full_name:str
  email:EmailStr
  phone_number:Optional[str]=None
  role:str
  model_config = ConfigDict(from_attributes=True)

class ForgotPasswordRequest(BaseModel):
  email: EmailStr

class ResetPassword(BaseModel):
  new_password:str
  confirm_password:str
      

    