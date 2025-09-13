from app.database import employee_collection
from pymongo.errors import DuplicateKeyError

class EmployeeRepository:
    # Tạo unique index cho Manv
    employee_collection.create_index("Manv", unique=True)

    def get_all():
        return list(employee_collection.find({}, {"_id": 0}))

    def get_by_field(field: str, value: str):
        query = {field: {"$regex": value, "$options": "i"}}
        return list(employee_collection.find(query, {"_id": 0}))

    def insert(employee: dict):
        exists = employee_collection.find_one({"Manv": employee["Manv"]})
        if exists:
            raise ValueError(f"Nhân viên với Manv={employee['Manv']} đã tồn tại")
        employee_collection.insert_one(employee)

    def update(manv: str, update_data: dict):
        exists = employee_collection.find_one({"Manv": manv})
        if not exists:
            raise ValueError(f"Không tìm thấy nhân viên với Manv={manv}")
        employee_collection.update_one({"Manv": manv}, {"$set": update_data})

    def delete(manv: str):
        employee_collection.delete_one({"Manv": manv})
