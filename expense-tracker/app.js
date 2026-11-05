// Spendly - Expense Tracker

// localStorage keys
const EXPENSES_KEY = "spendly-expenses";
const BUDGET_KEY = "spendly-budget";

// app data
let expenses = loadExpenses();
let budget = Number(localStorage.getItem(BUDGET_KEY)) || 0;
let editId = null; // id of the expense we are editing, null = adding a new one

// form elements
const form = document.getElementById("expense-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");

// table + filters
const tableBody = document.getElementById("expenses-body");
const emptyMsg = document.getElementById("empty-msg");
const filterSelect = document.getElementById("filter-category");
const sortSelect = document.getElementById("sort-by");

// cards
const totalCard = document.getElementById("total-card");
const totalText = document.getElementById("total-spent");
const countText = document.getElementById("expenses-count");
const biggestText = document.getElementById("biggest-expense");
const biggestName = document.getElementById("biggest-name");
const budgetNote = document.getElementById("budget-note");

// budget form
const budgetForm = document.getElementById("budget-form");
const budgetInput = document.getElementById("budget");

/* ===== localStorage ===== */

function loadExpenses() {
  const saved = localStorage.getItem(EXPENSES_KEY);
  if (saved === null) {
    return [];
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return [];
  }
}

function saveExpenses() {
  localStorage.setItem(EXPENSES_KEY, JSON.stringify(expenses));
}

/* ===== helpers ===== */

// biggest id + 1, so two expenses never get the same id
function newId() {
  if (expenses.length === 0) return 1;
  return Math.max(...expenses.map((expense) => expense.id)) + 1;
}

function formatMoney(number) {
  return number.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " EGP";
}

// "2026-11-05" -> "5 Nov 2026"
function formatDate(dateText) {
  const date = new Date(dateText + "T00:00:00");
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

// "2026-11" for the month we are in now
function currentMonth() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  return now.getFullYear() + "-" + month;
}

/* ===== validation ===== */

function showError(input, message) {
  input.classList.add("is-invalid");
  document.getElementById(input.id + "-error").textContent = message;
}

function clearError(input) {
  input.classList.remove("is-invalid");
  document.getElementById(input.id + "-error").textContent = "";
}

function clearAllErrors() {
  clearError(descriptionInput);
  clearError(amountInput);
  clearError(categoryInput);
  clearError(dateInput);
}

function validateForm() {
  clearAllErrors();
  let isValid = true;

  const description = descriptionInput.value.trim();
  if (description.length < 3) {
    showError(descriptionInput, "Description must be at least 3 letters");
    isValid = false;
  }

  const amount = Number(amountInput.value);
  if (amountInput.value.trim() === "" || isNaN(amount) || amount <= 0) {
    showError(amountInput, "Amount must be a number above 0");
    isValid = false;
  }

  if (categoryInput.value === "") {
    showError(categoryInput, "Please choose a category");
    isValid = false;
  }

  if (dateInput.value === "") {
    showError(dateInput, "Date is required");
    isValid = false;
  }

  return isValid;
}

/* ===== add / edit / delete ===== */

function handleSubmit(event) {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  const expenseData = {
    description: descriptionInput.value.trim(),
    amount: Number(amountInput.value),
    category: categoryInput.value,
    date: dateInput.value,
  };

  if (editId === null) {
    expenseData.id = newId();
    expenses.push(expenseData);
  } else {
    // keep the same id, change the rest
    expenses = expenses.map(function (expense) {
      if (expense.id === editId) {
        return { ...expense, ...expenseData };
      }
      return expense;
    });
  }

  resetForm();
  updateApp();
}

function deleteExpense(id) {
  const expense = expenses.find((item) => item.id === id);
  if (!expense) return;

  const sure = confirm('Delete "' + expense.description + '"?');
  if (!sure) return;

  expenses = expenses.filter((item) => item.id !== id);

  // if we deleted the one we were editing, leave edit mode
  if (editId === id) {
    resetForm();
  }

  updateApp();
}

function startEdit(id) {
  const expense = expenses.find((item) => item.id === id);
  if (!expense) return;

  editId = id;
  descriptionInput.value = expense.description;
  amountInput.value = expense.amount;
  categoryInput.value = expense.category;
  dateInput.value = expense.date;

  clearAllErrors();
  formTitle.textContent = "Edit expense";
  submitBtn.textContent = "Save changes";
  cancelBtn.classList.remove("d-none");
  descriptionInput.focus();
  renderTable(); // to highlight the row
}

function resetForm() {
  editId = null;
  form.reset();
  clearAllErrors();
  formTitle.textContent = "Add expense";
  submitBtn.textContent = "Add expense";
  cancelBtn.classList.add("d-none");
}

/* ===== showing the data ===== */

// filter by category, then sort
function getShownExpenses() {
  let list = expenses;

  if (filterSelect.value !== "all") {
    list = list.filter((expense) => expense.category === filterSelect.value);
  }

  // copy before sorting so the saved order stays the same
  list = [...list];

  if (sortSelect.value === "low") {
    list.sort((a, b) => a.amount - b.amount);
  } else if (sortSelect.value === "high") {
    list.sort((a, b) => b.amount - a.amount);
  } else {
    list.sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  }

  return list;
}

function makeButton(className, icon, title, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-sm " + className;
  btn.title = title;
  btn.innerHTML = '<i class="bi ' + icon + '"></i>';
  btn.addEventListener("click", onClick);
  return btn;
}

function renderTable() {
  const list = getShownExpenses();
  tableBody.innerHTML = "";

  for (const expense of list) {
    const row = document.createElement("tr");
    if (expense.id === editId) {
      row.classList.add("editing");
    }

    const descCell = document.createElement("td");
    descCell.textContent = expense.description;

    const categoryCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = "cat-badge cat-" + expense.category.toLowerCase();
    badge.textContent = expense.category;
    categoryCell.appendChild(badge);

    const dateCell = document.createElement("td");
    dateCell.className = "text-nowrap";
    dateCell.textContent = formatDate(expense.date);

    const amountCell = document.createElement("td");
    amountCell.className = "text-end fw-semibold text-nowrap";
    amountCell.textContent = formatMoney(expense.amount);

    const actionsCell = document.createElement("td");
    actionsCell.className = "text-end text-nowrap";
    actionsCell.append(
      makeButton("btn-light me-1", "bi-pencil", "Edit", () => startEdit(expense.id)),
      makeButton("btn-light text-danger", "bi-trash", "Delete", () => deleteExpense(expense.id))
    );

    // labels used by the CSS on small screens (each row becomes a small card)
    descCell.dataset.label = "Description";
    categoryCell.dataset.label = "Category";
    dateCell.dataset.label = "Date";
    amountCell.dataset.label = "Amount";
    actionsCell.dataset.label = "Actions";

    row.append(descCell, categoryCell, dateCell, amountCell, actionsCell);
    tableBody.appendChild(row);
  }

  // empty messages
  if (expenses.length === 0) {
    emptyMsg.textContent = "No expenses yet";
    emptyMsg.classList.remove("d-none");
  } else if (list.length === 0) {
    emptyMsg.textContent = "No expenses in this category";
    emptyMsg.classList.remove("d-none");
  } else {
    emptyMsg.classList.add("d-none");
  }
}

function renderCards() {
  let total = 0;
  let biggest = null;

  for (const expense of expenses) {
    total += expense.amount;
    if (biggest === null || expense.amount > biggest.amount) {
      biggest = expense;
    }
  }

  totalText.textContent = formatMoney(total);
  countText.textContent = expenses.length;

  if (biggest === null) {
    biggestText.textContent = "-";
    biggestName.textContent = "";
  } else {
    biggestText.textContent = formatMoney(biggest.amount);
    biggestName.textContent = biggest.description;
  }

  renderBudget();
}

// Bonus: monthly budget
function renderBudget() {
  if (budget <= 0) {
    budgetNote.textContent = "";
    totalCard.classList.remove("over-budget");
    return;
  }

  const month = currentMonth();
  let monthTotal = 0;
  for (const expense of expenses) {
    if (expense.date.startsWith(month)) {
      monthTotal += expense.amount;
    }
  }

  budgetNote.textContent = "This month: " + formatMoney(monthTotal) + " / " + formatMoney(budget);

  if (monthTotal > budget) {
    totalCard.classList.add("over-budget");
  } else {
    totalCard.classList.remove("over-budget");
  }
}

// called after every change
function updateApp() {
  saveExpenses();
  renderTable();
  renderCards();
}

/* ===== budget form ===== */

function handleBudget(event) {
  event.preventDefault();
  const value = Number(budgetInput.value);

  if (budgetInput.value.trim() === "" || isNaN(value) || value <= 0) {
    showError(budgetInput, "Budget must be a number above 0");
    return;
  }

  clearError(budgetInput);
  budget = value;
  localStorage.setItem(BUDGET_KEY, budget);
  renderCards();
}

/* ===== events ===== */

form.addEventListener("submit", handleSubmit);
cancelBtn.addEventListener("click", function () {
  resetForm();
  renderTable();
});
filterSelect.addEventListener("change", renderTable);
sortSelect.addEventListener("change", renderTable);
budgetForm.addEventListener("submit", handleBudget);

// remove the red border while the user fixes the field
[descriptionInput, amountInput, categoryInput, dateInput, budgetInput].forEach(function (input) {
  input.addEventListener("input", () => clearError(input));
});

// start
if (budget > 0) {
  budgetInput.value = budget;
}
renderTable();
renderCards();
