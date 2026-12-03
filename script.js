
// Student Management Portal

// Store student details in an array
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

let editIndex = -1;

// Save student data in JSON format
function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

// Display students dynamically
function displayStudents() {

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach((student, index) => {

        const row = document.createElement("tr");

        const name = document.createElement("td");
        name.textContent = student.name;

        const regno = document.createElement("td");
        regno.textContent = student.regno;

        const email = document.createElement("td");
        email.textContent = student.email;

        const department = document.createElement("td");
        department.textContent = student.department;

        const action = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.onclick = function () {
            editStudent(index);
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            deleteStudent(index);
        };

        action.appendChild(editButton);
        action.appendChild(deleteButton);

        row.appendChild(name);
        row.appendChild(regno);
        row.appendChild(email);
        row.appendChild(department);
        row.appendChild(action);

        table.appendChild(row);
    });
}

// Add and Update Student
document.getElementById("studentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        regno: document.getElementById("regno").value.trim(),
        email: document.getElementById("email").value.trim(),
        department: document.getElementById("department").value.trim()
    };

    if (!student.name || !student.regno ||
        !student.email || !student.department) {

        alert("Please fill all the fields");
        return;
    }

    if (!/^[A-Za-z ]{2,}$/.test(student.name)) {
        alert("Enter a valid student name");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
        alert("Enter a valid email address");
        return;
    }

    const duplicate = students.some((s, i) =>
        s.regno.toLowerCase() === student.regno.toLowerCase()
        && i !== editIndex
    );

    if (duplicate) {
        alert("Register number already exists");
        return;
    }

    if (editIndex === -1) {

        students.push(student);
        alert("Student Added Successfully!");

    } else {

        students[editIndex] = student;
        editIndex = -1;

        document.querySelector(
            "#studentForm button[type='submit']"
        ).textContent = "Add Student";

        alert("Student Updated Successfully!");
    }

    saveStudents();
    displayStudents();

    document.getElementById("studentForm").reset();
});

// Edit Student
function editStudent(index) {

    const student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("regno").value = student.regno;
    document.getElementById("email").value = student.email;
    document.getElementById("department").value =
        student.department;

    editIndex = index;

    document.querySelector(
        "#studentForm button[type='submit']"
    ).textContent = "Update Student";
}

// Delete Student
function deleteStudent(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students.splice(index, 1);

        saveStudents();
        displayStudents();

        alert("Student Deleted Successfully!");
    }
}

// Display saved students when page opens
displayStudents();

// Fetch Student Details from JSON file

document.getElementById("loadJson")
.addEventListener("click", async function () {

    try {

        const response = await fetch("students.json");

        if (!response.ok) {
            throw new Error("Unable to fetch student data");
        }

        const data = await response.json();

        students = data;

        saveStudents();
        displayStudents();

        document.getElementById("message").textContent =
            "Student Data Loaded Successfully!";

    } catch (error) {

        document.getElementById("message").textContent =
            error.message;

    }

});


