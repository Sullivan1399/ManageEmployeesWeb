from fastapi import APIRouter
from app.model import Employee
from app.service import EmployeeService

router = APIRouter()

@router.get("/")
def get_all():
    return EmployeeService.list_employees()

@router.get("/search")
def search(field: str, value: str):
    return EmployeeService.search_employee(field, value)

@router.post("/")
def add(emp: Employee):
    EmployeeService.add_employee(emp.dict())
    return {"message": "Employee added successfully"}

@router.put("/{emp_id}")
def update(emp_id: str, emp: Employee):
    EmployeeService.edit_employee(emp_id, emp.dict(exclude_unset=True))
    return {"message": "Employee updated successfully"}

@router.delete("/{emp_id}")
def delete(emp_id: str):
    EmployeeService.remove_employee(emp_id)
    return {"message": "Employee deleted successfully"}
