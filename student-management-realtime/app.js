import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-analytics.js";
import {
  getDatabase,
  ref,
  push,
  set,
  onValue,
  update,
  remove
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCpjMYVMjM_-TF6O05HN86c8ZmdljlTb2o",
  authDomain: "student-management-syste-a2c75.firebaseapp.com",
  databaseURL: "https://student-management-syste-a2c75-default-rtdb.firebaseio.com",
  projectId: "student-management-syste-a2c75",
  storageBucket: "student-management-syste-a2c75.firebasestorage.app",
  messagingSenderId: "779868869659",
  appId: "1:779868869659:web:260cd6eb41f8bf3f3e94be",
  measurementId: "G-4W76SC4V1K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Reference to students node
const studentsRef = ref(db, "students");

// DOM elements
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const ageInput = document.getElementById("age");

const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");
const cancelBtn = document.getElementById("cancelBtn");
const studentTableBody = document.getElementById("studentTableBody");

// Current editing student id
let editStudentId = null;

// Clear form
function clearForm() {
  nameInput.value = "";
  emailInput.value = "";
  courseInput.value = "";
  ageInput.value = "";
  editStudentId = null;

  addBtn.style.display = "inline-block";
  updateBtn.style.display = "none";
  cancelBtn.style.display = "none";
}

// Validate form
function validateForm() {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const course = courseInput.value.trim();
  const age = ageInput.value.trim();

  if (!name || !email || !course || !age) {
    alert("Please fill all fields");
    return false;
  }

  return true;
}

// CREATE
addBtn.addEventListener("click", async () => {
  if (!validateForm()) return;

  try {
    const newStudentRef = push(studentsRef);

    await set(newStudentRef, {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      course: courseInput.value.trim(),
      age: Number(ageInput.value.trim())
    });

    alert("Student added successfully");
    clearForm();
  } catch (error) {
    console.error("Error adding student:", error);
    alert("Failed to add student");
  }
});

// READ - real-time listener
onValue(studentsRef, (snapshot) => {
  studentTableBody.innerHTML = "";

  if (!snapshot.exists()) {
    studentTableBody.innerHTML = `
      <tr>
        <td colspan="5">No students found</td>
      </tr>
    `;
    return;
  }

  const students = snapshot.val();

  Object.keys(students).forEach((id) => {
    const student = students[id];

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${student.course}</td>
      <td>${student.age}</td>
      <td>
        <button class="edit-btn" data-id="${id}">Edit</button>
        <button class="delete-btn" data-id="${id}">Delete</button>
      </td>
    `;

    studentTableBody.appendChild(row);
  });

  attachButtonEvents(students);
});

// UPDATE
updateBtn.addEventListener("click", async () => {
  if (!validateForm() || !editStudentId) return;

  try {
    const studentRef = ref(db, `students/${editStudentId}`);

    await update(studentRef, {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      course: courseInput.value.trim(),
      age: Number(ageInput.value.trim())
    });

    alert("Student updated successfully");
    clearForm();
  } catch (error) {
    console.error("Error updating student:", error);
    alert("Failed to update student");
  }
});

// CANCEL
cancelBtn.addEventListener("click", () => {
  clearForm();
});

// Edit and delete events
function attachButtonEvents(students) {
  const editButtons = document.querySelectorAll(".edit-btn");
  const deleteButtons = document.querySelectorAll(".delete-btn");

  editButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.getAttribute("data-id");
      const student = students[id];

      nameInput.value = student.name;
      emailInput.value = student.email;
      courseInput.value = student.course;
      ageInput.value = student.age;

      editStudentId = id;

      addBtn.style.display = "none";
      updateBtn.style.display = "inline-block";
      cancelBtn.style.display = "inline-block";
    });
  });

  deleteButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const id = button.getAttribute("data-id");
      const confirmDelete = confirm("Are you sure you want to delete this student?");
      if (!confirmDelete) return;

      try {
        await remove(ref(db, `students/${id}`));
        alert("Student deleted successfully");
      } catch (error) {
        console.error("Error deleting student:", error);
        alert("Failed to delete student");
      }
    });
  });
}