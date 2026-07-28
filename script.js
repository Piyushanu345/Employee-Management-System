/* ============================================
   STATE
   The array below is the single source of truth.
   The table is just a *rendering* of this array —
   never edit <tbody> directly, always edit this
   array then call renderTable().
   ============================================ */
let employees = [];
let nextId = 1;

const STORAGE_KEY = "ems_employees";

/* ============================================
   DOM REFERENCES
   Grabbed once, at the top, so we don't call
   getElementById() repeatedly inside functions.
   ============================================ */
const form = document.getElementById("employee-form");
const tbody = document.getElementById("employee-tbody");
const emptyState = document.getElementById("empty-state");
const resultCount = document.getElementById("result-count");
const searchInput = document.getElementById("search-input");
const filterDepartment = document.getElementById("filter-department");

/* ============================================
   PERSISTENCE (Optional Phase 3 requirement)
   ============================================ */
function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}

function loadFromStorage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    employees = JSON.parse(saved);
    // nextId must continue after the highest existing id,
    // otherwise a page refresh could create duplicate ids
    nextId = employees.reduce((max, e) => Math.max(max, e.id), 0) + 1;
  } else {
    // Seed with sample data the first time, so the table
    // isn't empty on a fresh load (Phase 2 requirement)
    employees = [
      { id: nextId++, name: "Ananya Rao", email: "ananya.rao@company.com", department: "Engineering", position: "Frontend Developer", salary: 62000 },
      { id: nextId++, name: "Vikram Shah", email: "vikram.shah@company.com", department: "Design", position: "UI Designer", salary: 54000 },
      { id: nextId++, name: "Priya Nair", email: "priya.nair@company.com", department: "Sales", position: "Sales Executive", salary: 41000 },
    ];
    saveToStorage();
  }
}

/* ============================================
   VALIDATION
   Returns an object of { fieldName: errorMessage }.
   An empty object means the form is valid.
   ============================================ */
function validateEmployee(data) {
  const errors = {};

  if (!data.name.trim()) {
    errors.name = "Name is required.";
  } else if (data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim()) {
    errors.email = "Email is required.";
  } else if (!emailPattern.test(data.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!data.department) {
    errors.department = "Please select a department.";
  }

  if (!data.position.trim()) {
    errors.position = "Position is required.";
  }

  if (data.salary === "" || isNaN(data.salary)) {
    errors.salary = "Salary is required.";
  } else if (Number(data.salary) <= 0) {
    errors.salary = "Salary must be greater than 0.";
  }

  return errors;
}

function showErrors(errors) {
  // Clear all previous error states first
  document.querySelectorAll(".field").forEach((field) => {
    field.classList.remove("has-error");
  });
  document.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));

  // Then apply current errors
  Object.keys(errors).forEach((fieldName) => {
    const input = document.getElementById(`emp-${fieldName}`);
    const errorEl = document.getElementById(`err-${fieldName}`);
    if (input) input.closest(".field").classList.add("has-error");
    if (errorEl) errorEl.textContent = errors[fieldName];
  });
}

/* ============================================
   CRUD: CREATE
   ============================================ */
function addEmployee(employee) {
  employees.push({ id: nextId++, ...employee });
  saveToStorage();
  renderTable();
}

/* ============================================
   CRUD: DELETE
   ============================================ */
function deleteEmployee(id) {
  employees = employees.filter((emp) => emp.id !== id);
  saveToStorage();
  renderTable();
}

/* ============================================
   READ + FILTER
   Combines the search box and department dropdown
   into a single filtered list.
   ============================================ */
function getFilteredEmployees() {
  const query = searchInput.value.trim().toLowerCase();
  const dept = filterDepartment.value;

  return employees.filter((emp) => {
    const matchesQuery =
      !query ||
      emp.name.toLowerCase().includes(query) ||
      emp.department.toLowerCase().includes(query);
    const matchesDept = dept === "all" || emp.department === dept;
    return matchesQuery && matchesDept;
  });
}

/* ============================================
   RENDER
   Rebuilds the table body from `employees`.
   Called after every add / delete / search / filter.
   ============================================ */
function renderTable() {
  const visible = getFilteredEmployees();

  tbody.innerHTML = "";

  visible.forEach((emp) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td class="id-cell">#${String(emp.id).padStart(3, "0")}</td>
      <td>${escapeHtml(emp.name)}</td>
      <td>${escapeHtml(emp.email)}</td>
      <td><span class="dept-tag">${escapeHtml(emp.department)}</span></td>
      <td>${escapeHtml(emp.position)}</td>
      <td>₹${Number(emp.salary).toLocaleString("en-IN")}</td>
      <td><button class="btn-danger" data-id="${emp.id}">Delete</button></td>
    `;
    tbody.appendChild(row);
  });

  emptyState.style.display = visible.length === 0 ? "block" : "none";
  resultCount.textContent = `${visible.length} employee${visible.length === 1 ? "" : "s"}`;
}

// Basic escaping so a name like "<script>" typed into the
// form can't break the table HTML (XSS safety habit worth keeping)
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ============================================
   EVENT LISTENERS
   ============================================ */
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = {
    name: form.name.value,
    email: form.email.value,
    department: form.department.value,
    position: form.position.value,
    salary: form.salary.value,
  };

  const errors = validateEmployee(data);
  showErrors(errors);

  if (Object.keys(errors).length > 0) return;

  addEmployee({
    ...data,
    name: data.name.trim(),
    email: data.email.trim(),
    position: data.position.trim(),
    salary: Number(data.salary),
  });

  form.reset();
});

// Event delegation: one listener on the tbody handles
// clicks on ANY delete button, including ones added later.
// This avoids re-attaching listeners every renderTable() call.
tbody.addEventListener("click", (e) => {
  if (e.target.matches(".btn-danger")) {
    const id = Number(e.target.dataset.id);
    deleteEmployee(id);
  }
});

searchInput.addEventListener("input", renderTable);
filterDepartment.addEventListener("change", renderTable);

/* ============================================
   INIT
   ============================================ */
loadFromStorage();
renderTable();
