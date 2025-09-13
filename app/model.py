from pydantic import BaseModel, EmailStr
from datetime import datetime

class Employee(BaseModel):
    Manv: str
    Tennv: str
    NgSinh: datetime
    Gioitinh: str
    Diachi: str
    SoDT: str
    Email: EmailStr
    Chucvu: str
    Luong: int
