from app.repository import EmployeeRepository

class EmployeeService:
    def list_employees():
        return EmployeeRepository.get_all()

    def search_employee(field, value):
        return EmployeeRepository.get_by_field(field, value)

    def add_employee(employee_data):
        EmployeeRepository.insert(employee_data)

    def edit_employee(emp_id, update_data):
        EmployeeRepository.update(emp_id, update_data)

    def remove_employee(emp_id):
        EmployeeRepository.delete(emp_id)
