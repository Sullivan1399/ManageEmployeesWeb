const API_URL = "/employees/";

function fetchEmployees() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => renderTable(data));
}

function renderTable(employees) {
    const tbody = document.querySelector("#employeeTable tbody");
    tbody.innerHTML = "";
    employees.forEach(emp => {
        let ngsinh = emp.NgSinh ? new Date(emp.NgSinh).toLocaleDateString("vi-VN") : "";

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${emp.Manv}</td>
            <td>${emp.Tennv}</td>
            <td>${ngsinh}</td>
            <td>${emp.Gioitinh}</td>
            <td>${emp.Diachi}</td>
            <td>${emp.SoDT}</td>
            <td>${emp.Email}</td>
            <td>${emp.Chucvu}</td>
            <td>${emp.Luong}</td>
            <td>
                <button onclick="showEditForm('${emp.Manv}')">Sửa</button>
                <button onclick="deleteEmployee('${emp.Manv}')">Xóa</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}


function showAddForm() {
    document.getElementById("formTitle").innerText = "Thêm nhân viên";
    document.getElementById("form").reset();

    // Cho phép nhập mã nhân viên khi thêm mới
    document.getElementById("Manv").readOnly = false;
    document.getElementById("Manv").value = "";

    document.getElementById("employeeForm").classList.add("open");
    document.getElementById("submitBtn").onclick = addEmployee;
}


function showEditForm(id) {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            const emp = data.find(e => e.Manv === id);
            if (emp) {
                document.getElementById("formTitle").innerText = "Sửa nhân viên";
                document.getElementById("Manv").value = emp.Manv;
                document.getElementById("Manv").readOnly = true; // ID không đổi
                document.getElementById("Tennv").value = emp.Tennv;

                // convert ISO string -> yyyy-mm-dd cho input date
                if (emp.NgSinh) {
                    let d = new Date(emp.NgSinh);
                    document.getElementById("NgSinh").value = d.toISOString().split("T")[0];
                    console.log(d);
                } else {
                    document.getElementById("NgSinh").value = "";
                }

                document.getElementById("Gioitinh").value = emp.Gioitinh;
                document.getElementById("Diachi").value = emp.Diachi;
                document.getElementById("SoDT").value = emp.SoDT;
                document.getElementById("Email").value = emp.Email;
                document.getElementById("Chucvu").value = emp.Chucvu;
                document.getElementById("Luong").value = emp.Luong;

                document.getElementById("employeeForm").classList.add("open");
                document.getElementById("submitBtn").onclick = updateEmployee;
            }
        });
}

function closeForm() {
    document.getElementById("employeeForm").classList.remove("open");
}

function addEmployee(e) {
    e.preventDefault();
    const emp = getFormData();
    console.log("Payload to send:", JSON.stringify(emp, null, 2));
    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(emp)
    })
    .then(res => res.json())
    .then(() => {
        closeForm();
        fetchEmployees();
    });
}

function updateEmployee(e) {
    e.preventDefault();
    const emp = getFormData();
    fetch(API_URL + emp.Manv, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(emp)
    })
    .then(res => res.json())
    .then(() => {
        closeForm();
        fetchEmployees();
    });
}

function deleteEmployee(id) {
    if (confirm("Bạn có chắc muốn xóa nhân viên này?")) {
        fetch(API_URL + id, { method: "DELETE" })
            .then(res => res.json())
            .then(() => fetchEmployees());
    }
}

function searchEmployee() {
    const field = document.getElementById("searchField").value;
    const value = document.getElementById("searchValue").value;
    if (!value.trim()) {
        alert("Vui lòng nhập thông tin cần tìm!");
        return;
    }
    fetch(API_URL + `search?field=${field}&value=${encodeURIComponent(value)}`)
        .then(res => res.json())
        .then(data => renderTable(data));
}

function getFormData() {
    // input type="date" trả về yyyy-mm-dd
    let dateStr = document.getElementById("NgSinh").value;
    let ngsinhISO = dateStr ? new Date(dateStr).toISOString() : null;

    return {
        Manv: document.getElementById("Manv").value,
        Tennv: document.getElementById("Tennv").value,
        NgSinh: ngsinhISO,   // gửi ISO string lên API
        Gioitinh: document.getElementById("Gioitinh").value,
        Diachi: document.getElementById("Diachi").value,
        SoDT: document.getElementById("SoDT").value,
        Email: document.getElementById("Email").value,
        Chucvu: document.getElementById("Chucvu").value,
        Luong: parseInt(document.getElementById("Luong").value)
    };
}

document.getElementById("form").onsubmit = function(e) { e.preventDefault(); };

window.onload = fetchEmployees;
