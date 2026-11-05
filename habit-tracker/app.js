// HabitFlow - Habit Tracker

const HABITS_KEY = "habitflow-habits";
const DAY_KEY = "habitflow-day";

let habits = loadHabits();
let dayNumber = Number(localStorage.getItem(DAY_KEY)) || 1;
let currentFilter = "all";

// form
const form = document.getElementById("habit-form");
const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");

// list
const habitList = document.getElementById("habit-list");
const emptyMsg = document.getElementById("empty-msg");
const filterButtons = document.querySelectorAll(".btn-filter");
const newDayBtn = document.getElementById("new-day-btn");
const todayText = document.getElementById("today-text");

// cards + progress
const doneTodayText = document.getElementById("done-today");
const habitsCountText = document.getElementById("habits-count");
const bestStreakText = document.getElementById("best-streak");
const bestNameText = document.getElementById("best-name");
const progress = document.getElementById("progress");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

/* ===== localStorage ===== */

function loadHabits() {
  try {
    return JSON.parse(localStorage.getItem(HABITS_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveData() {
  localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
  localStorage.setItem(DAY_KEY, dayNumber);
}

/* ===== helpers ===== */

function newId() {
  if (habits.length === 0) return 1;
  return Math.max(...habits.map((habit) => habit.id)) + 1;
}

// 1 -> "1 day", 4 -> "4 days"
function daysText(number) {
  return number + (number === 1 ? " day" : " days");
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

function validateForm() {
  clearError(nameInput);
  clearError(categoryInput);
  let isValid = true;

  const name = nameInput.value.trim();
  if (name.length < 3) {
    showError(nameInput, "Habit name must be at least 3 letters");
    isValid = false;
  } else {
    const exists = habits.some((habit) => habit.name.toLowerCase() === name.toLowerCase());
    if (exists) {
      showError(nameInput, "You already have this habit");
      isValid = false;
    }
  }

  if (categoryInput.value === "") {
    showError(categoryInput, "Please choose a category");
    isValid = false;
  }

  return isValid;
}

/* ===== actions ===== */

function addHabit(event) {
  event.preventDefault();
  if (!validateForm()) return;

  habits.push({
    id: newId(),
    name: nameInput.value.trim(),
    category: categoryInput.value,
    streak: 0,
    doneToday: false,
  });

  form.reset();
  updateApp();
}

// +1 to the streak, only one time per day
function markDone(id) {
  habits = habits.map(function (habit) {
    if (habit.id === id && !habit.doneToday) {
      return { ...habit, streak: habit.streak + 1, doneToday: true };
    }
    return habit;
  });
  updateApp();
}

// Bonus: undo "Done today"
function undoDone(id) {
  habits = habits.map(function (habit) {
    if (habit.id === id && habit.doneToday) {
      return { ...habit, streak: Math.max(0, habit.streak - 1), doneToday: false };
    }
    return habit;
  });
  updateApp();
}

function deleteHabit(id) {
  const habit = habits.find((h) => h.id === id);
  if (!habit) return;

  if (!confirm('Delete the habit "' + habit.name + '"?')) return;

  habits = habits.filter((h) => h.id !== id);
  updateApp();
}

// habits that were not done go back to 0, then everything is "not done" again
function startNewDay() {
  if (habits.length === 0) return;

  const notDone = habits.filter((habit) => !habit.doneToday).length;
  let message = "Start a new day?";
  if (notDone > 0) {
    message += "\n" + notDone + " habit(s) not done today will go back to streak 0.";
  }
  if (!confirm(message)) return;

  habits = habits.map(function (habit) {
    return {
      ...habit,
      streak: habit.doneToday ? habit.streak : 0,
      doneToday: false,
    };
  });

  dayNumber++;
  updateApp();
}

/* ===== showing the habits ===== */

function getShownHabits() {
  if (currentFilter === "done") {
    return habits.filter((habit) => habit.doneToday);
  }
  if (currentFilter === "notdone") {
    return habits.filter((habit) => !habit.doneToday);
  }
  return habits;
}

function createHabitItem(habit) {
  const li = document.createElement("li");
  li.className = "habit-item" + (habit.doneToday ? " is-done" : "");

  li.innerHTML = `
    <div class="habit-check"><i class="bi ${habit.doneToday ? "bi-check-lg" : "bi-circle"}"></i></div>
    <div class="habit-info">
      <p class="habit-name"></p>
      <span class="cat-badge cat-${habit.category.toLowerCase()}">${habit.category}</span>
      <span class="streak"><i class="bi bi-fire"></i> ${daysText(habit.streak)}</span>
    </div>
    <div class="habit-actions">
      <button type="button" class="btn btn-sm done-btn" ${habit.doneToday ? "disabled" : ""}>
        ${habit.doneToday ? "Done" : "Done today"}
      </button>
    </div>
  `;

  li.querySelector(".habit-name").textContent = habit.name;

  const actions = li.querySelector(".habit-actions");

  if (habit.doneToday) {
    const undoBtn = document.createElement("button");
    undoBtn.type = "button";
    undoBtn.className = "btn btn-sm btn-light";
    undoBtn.title = "Undo";
    undoBtn.innerHTML = '<i class="bi bi-arrow-counterclockwise"></i>';
    undoBtn.addEventListener("click", () => undoDone(habit.id));
    actions.appendChild(undoBtn);
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "btn btn-sm btn-light text-danger";
  deleteBtn.title = "Delete";
  deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';
  deleteBtn.addEventListener("click", () => deleteHabit(habit.id));
  actions.appendChild(deleteBtn);

  li.querySelector(".done-btn").addEventListener("click", () => markDone(habit.id));

  return li;
}

function renderList() {
  const list = getShownHabits();
  habitList.innerHTML = "";
  list.forEach((habit) => habitList.appendChild(createHabitItem(habit)));

  if (habits.length === 0) {
    emptyMsg.textContent = "No habits yet. Add your first one!";
    emptyMsg.classList.remove("d-none");
  } else if (list.length === 0) {
    emptyMsg.textContent = currentFilter === "done" ? "Nothing done yet today." : "All done for today. Nice work!";
    emptyMsg.classList.remove("d-none");
  } else {
    emptyMsg.classList.add("d-none");
  }

  filterButtons.forEach(function (button) {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });

  newDayBtn.disabled = habits.length === 0;
  todayText.textContent = "Day " + dayNumber;
}

function renderCards() {
  const done = habits.filter((habit) => habit.doneToday).length;
  const total = habits.length;

  doneTodayText.textContent = done + " / " + total;
  habitsCountText.textContent = total;

  // best streak
  let best = null;
  for (const habit of habits) {
    if (best === null || habit.streak > best.streak) {
      best = habit;
    }
  }

  if (best === null || best.streak === 0) {
    bestStreakText.textContent = "0 days";
    bestNameText.textContent = "";
  } else {
    bestStreakText.textContent = daysText(best.streak);
    bestNameText.textContent = best.name;
  }

  // Bonus: progress bar
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  progressBar.style.width = percent + "%";
  progressText.textContent = percent + "%";
  progress.setAttribute("aria-valuenow", percent);
  progressBar.classList.toggle("complete", percent === 100);
}

function updateApp() {
  saveData();
  renderList();
  renderCards();
}

/* ===== events ===== */

form.addEventListener("submit", addHabit);
newDayBtn.addEventListener("click", startNewDay);

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;
    renderList();
  });
});

[nameInput, categoryInput].forEach(function (input) {
  input.addEventListener("input", () => clearError(input));
});

renderList();
renderCards();
