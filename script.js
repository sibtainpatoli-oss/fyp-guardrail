// Replace with your deployed Google Apps Script Web App URL
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwTGnvP7a9z0tlaFd2LCnc_Tk8Rc69OVrLJDftynJ-MHWKCzom3UvDizcT6sskVFtXR/exec";

// All 112 unique CS courses (Core + Departmental Electives)
const COURSES = [
  // Core / General Courses (52)
  "ACADEMIC & PROFESSIONAL WRITING",
  "APPLIED PHYSICS",
  "APPLIED PHYSICS (LAB)",
  "ARTIFICIAL INTELLIGENCE",
  "ARTIFICIAL INTELLIGENCE (LAB)",
  "CALCULUS & ANALYTICAL GEOMETRY",
  "COMMUNICATION SKILLS",
  "COMPILER CONSTRUCTION",
  "COMPUTER ORGANIZATION AND ASSEMBLY LANGUAGE",
  "COMPUTER ORGANIZATION AND ASSEMBLY LANGUAGE (LAB)",
  "DATA COMMUNICATION AND COMPUTER NETWORKS",
  "DATA COMMUNICATION AND COMPUTER NETWORKS (LAB)",
  "DATA STRUCTURES AND ALGORITHMS",
  "DATA STRUCTURES AND ALGORITHMS (LAB)",
  "DATABASE MANAGEMENT SYSTEMS",
  "DATABASE MANAGEMENT SYSTEMS (LAB)",
  "DESIGN & ANALYSIS OF ALGORITHMS",
  "DIGITAL LOGIC DESIGN",
  "DIGITAL LOGIC DESIGN (LAB)",
  "DISCRETE STRUCTURES",
  "ETHICS AND SOCIAL RESPONSIBILITY",
  "FINAL YEAR PROJECT - I",
  "FINAL YEAR PROJECT - II",
  "FINANCIAL ACCOUNTING PRINCIPLES",
  "FUNCTIONAL ENGLISH",
  "INFORMATION SECURITY",
  "INTRO TO INFORMATION & COMMUNICATION TECH",
  "INTRO TO INFORMATION & COMMUNICATION TECH (LAB)",
  "INTRODUCTION TO PYTHON",
  "ISLAMIC STUDIES",
  "LINEAR ALGEBRA AND DIFFERENTIAL EQUATIONS",
  "MATHEMATICS I",
  "MATHEMATICS II",
  "MULTIVARIATE CALCULUS",
  "NUMERICAL COMPUTING",
  "OBJECT ORIENTED PROGRAMMING",
  "OBJECT ORIENTED PROGRAMMING (LAB)",
  "OPERATING SYSTEMS",
  "OPERATING SYSTEMS (LAB)",
  "PAKISTAN STUDIES",
  "PARALLEL AND DISTRIBUTED COMPUTING",
  "PERSONAL DEVELOPMENT",
  "PHILOSOPHY AND CRITICAL THINKING",
  "PROBABILITY & STATISTICS",
  "PROGRAMMING FUNDAMENTALS",
  "PROGRAMMING FUNDAMENTALS (LAB)",
  "RELIGIOUS STUDIES",
  "SOCIOLOGY",
  "SOFTWARE ENGINEERING",
  "THEORY OF AUTOMATA",
  "WORLD HISTORY",
  "WORLD LITERATURE",

  // Departmental Electives (60)
  "3D MODELING & GAME DEVELOPMENT (DE)",
  "ADVANCED DATABASE MANAGEMENT SYSTEMS (DE)",
  "AGILE SOFTWARE DEVELOPMENT (DE)",
  "ARTIFICIAL NEURAL NETWORKS (DE)",
  "ARTIFICIAL NEURAL NETWORKS (LAB) (DE)",
  "BECOMING AN ENTREPRENEUR (DE)",
  "BLOCKCHAIN TECHNOLOGY (DE)",
  "CLOUD COMPUTING & VIRTUALIZATION (DE)",
  "COMPUTATIONAL INTELLIGENCE (DE)",
  "COMPUTER GRAPHICS (DE)",
  "COMPUTER GRAPHICS & ANIMATION (DE)",
  "COMPUTER GRAPHICS & ANIMATION (LAB) (DE)",
  "COMPUTER VISION (DE)",
  "COMPUTER VISION (LAB) (DE)",
  "CRYPTOGRAPHY & DATA SECURITY (DE)",
  "DATA ENGINEERING (DE)",
  "DATA SCIENCE (DE)",
  "DATA WAREHOUSING & DATA MINING (DE)",
  "DATA WAREHOUSING & DATA MINING (LAB) (DE)",
  "DEEP LEARNING (DE)",
  "DESIGN PATTERNS (DE)",
  "DIGITAL IMAGE PROCESSING (DE)",
  "DIGITAL IMAGE PROCESSING (LAB) (DE)",
  "DISTRIBUTED COMPUTING (DE)",
  "E-BUSINESS (DE)",
  "E-BUSINESS (LAB) (DE)",
  "EMBEDDED SYSTEMS (DE)",
  "EMBEDDED SYSTEMS (LAB) (DE)",
  "ENTERPRISE RESOURCE PLANNING (DE)",
  "ENTERPRISE SOFTWARE ARCHITECTURE (DE)",
  "EXPERT SYSTEMS (DE)",
  "FPGA BASED SYSTEM DESIGN (DE)",
  "FPGA BASED SYSTEM DESIGN (LAB) (DE)",
  "INFORMATION SYSTEM AUDIT (DE)",
  "INTRANET DEVELOPMENT (DE)",
  "INTRODUCTION TO GAME DEVELOPMENT (DE)",
  "MACHINE LEARNING (DE)",
  "MACHINE LEARNING (LAB) (DE)",
  "MOBILE APP DEVELOPMENT WITH REACT NATIVE (DE)",
  "MOBILE APPLICATION & DEVELOPMENT (DE)",
  "NATURAL LANGUAGE PROCESSING (DE)",
  "NATURAL LANGUAGE PROCESSING (LAB) (DE)",
  "NETWORK PERFORMANCE MANAGEMENT (DE)",
  "NETWORK SECURITY (DE)",
  "ROBOTICS PROGRAMMING (DE)",
  "ROUTING & SWITCHING (DE)",
  "ROUTING & SWITCHING (LAB) (DE)",
  "SOFTWARE CONSTRUCTION (DE)",
  "SOFTWARE ENGINEERING ESSENTIALS (DE)",
  "SOFTWARE EVOLUTION & MAINTENANCE (DE)",
  "SOFTWARE PROJECT MANAGEMENT (DE)",
  "SOFTWARE QUALITY ASSURANCE (DE)",
  "SOFTWARE REQUIREMENT ENGINEERING (DE)",
  "TECHNOPRENEURSHIP (DE)",
  "VIRTUAL REALITY APP DEVELOPMENT (DE)",
  "VISUAL PROGRAMMING LANGUAGES (DE)",
  "VISUAL PROGRAMMING LANGUAGES (LAB) (DE)",
  "WEB ENGINEERING (DE)",
  "WEB ENGINEERING (LAB) (DE)",
  "WIRELESS COMMUNICATION (DE)"
].sort();

// Elements
const form = document.getElementById("queryForm");
const thankYouScreen = document.getElementById("thankYouScreen");
const submitBtn = document.getElementById("submitBtn");
const submitAnotherBtn = document.getElementById("submitAnotherBtn");

const studentIdInput = document.getElementById("studentId");
const semesterSelect = document.getElementById("semester");
const courseSearch = document.getElementById("courseSearch");
const selectedCourseInput = document.getElementById("selectedCourse");
const courseDropdown = document.getElementById("courseDropdown");
const courseCombobox = document.getElementById("courseCombobox");
const queryText = document.getElementById("queryText");

const studentIdError = document.getElementById("studentIdError");
const semesterError = document.getElementById("semesterError");
const courseError = document.getElementById("courseError");
const queryError = document.getElementById("queryError");
const formError = document.getElementById("formError");

// Render filtered course options
function renderCourses(filter = "") {
  const term = filter.trim().toLowerCase();
  const filtered = COURSES.filter((course) =>
    course.toLowerCase().includes(term)
  );

  courseDropdown.innerHTML = "";

  if (filtered.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "No matching course found";
    emptyItem.className = "empty";
    courseDropdown.appendChild(emptyItem);
    return;
  }

  filtered.forEach((course) => {
    const li = document.createElement("li");
    li.textContent = course;
    li.addEventListener("click", () => {
      courseSearch.value = course;
      selectedCourseInput.value = course;
      courseError.textContent = "";
      courseDropdown.classList.remove("open");
    });
    courseDropdown.appendChild(li);
  });
}

// Show all courses on focus
courseSearch.addEventListener("focus", () => {
  renderCourses(courseSearch.value);
  courseDropdown.classList.add("open");
});

// Live filter as user types
courseSearch.addEventListener("input", () => {
  selectedCourseInput.value = ""; // Force selecting a valid option from the list
  renderCourses(courseSearch.value);
  courseDropdown.classList.add("open");
});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
  if (!courseCombobox.contains(e.target)) {
    courseDropdown.classList.remove("open");
  }
});

// Allow only digits in Student ID
studentIdInput.addEventListener("input", () => {
  studentIdInput.value = studentIdInput.value.replace(/\D/g, "").slice(0, 6);
  studentIdError.textContent = "";
});

// Validation
function validateForm() {
  let isValid = true;
  studentIdError.textContent = "";
  semesterError.textContent = "";
  courseError.textContent = "";
  queryError.textContent = "";
  formError.textContent = "";

  const idVal = studentIdInput.value.trim();
  if (!/^\d{5,6}$/.test(idVal)) {
    studentIdError.textContent = "Enter a valid 5 or 6 digit Student ID.";
    isValid = false;
  }

  if (!semesterSelect.value) {
    semesterError.textContent = "Please select your semester.";
    isValid = false;
  }

  if (!selectedCourseInput.value || !COURSES.includes(selectedCourseInput.value)) {
    courseError.textContent = "Please select a course from the dropdown list.";
    isValid = false;
  }

  if (queryText.value.trim().length < 3) {
    queryError.textContent = "Please enter your query.";
    isValid = false;
  }

  return isValid;
}

// Form submission
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  if (SCRIPT_URL === "PASTE_YOUR_WEB_APP_URL_HERE") {
    formError.textContent = "Please paste your Google Apps Script Web App URL in script.js.";
    return;
  }

  const payload = {
    studentId: studentIdInput.value.trim(),
    semester: semesterSelect.value,
    course: selectedCourseInput.value,
    query: queryText.value.trim()
  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";

  try {
    // Using mode: "no-cors" avoids browser CORS issues with Google Apps Script redirects
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload)
    });

    form.classList.add("hidden");
    thankYouScreen.classList.remove("hidden");
  } catch (err) {
    formError.textContent = "Something went wrong. Please check your connection and try again.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Submit Query";
  }
});

// Reset form to submit another query
submitAnotherBtn.addEventListener("click", () => {
  form.reset();
  selectedCourseInput.value = "";
  formError.textContent = "";
  thankYouScreen.classList.add("hidden");
  form.classList.remove("hidden");
});