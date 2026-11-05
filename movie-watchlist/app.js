// CineList - Movie Watchlist

const STORAGE_KEY = "cinelist-movies";
const MIN_YEAR = 1900;
const THIS_YEAR = new Date().getFullYear();

let movies = loadMovies();
let lastRandomId = null;

// form
const form = document.getElementById("movie-form");
const titleInput = document.getElementById("title");
const genreInput = document.getElementById("genre");
const yearInput = document.getElementById("year");
const ratingInput = document.getElementById("rating");

// list controls
const grid = document.getElementById("movies-grid");
const emptyMsg = document.getElementById("empty-msg");
const searchInput = document.getElementById("search");
const genreFilter = document.getElementById("filter-genre");
const sortSelect = document.getElementById("sort-by");

// cards
const moviesCount = document.getElementById("movies-count");
const watchedCount = document.getElementById("watched-count");
const averageRating = document.getElementById("average-rating");

// random movie (bonus)
const randomBtn = document.getElementById("random-btn");
const againBtn = document.getElementById("again-btn");
const randomBody = document.getElementById("random-body");
const randomModalEl = document.getElementById("random-modal");

yearInput.max = THIS_YEAR;
yearInput.min = MIN_YEAR;

/* ===== localStorage ===== */

function loadMovies() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveMovies() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
}

/* ===== helpers ===== */

// 4 -> "★★★★☆"
function stars(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

// biggest id + 1, so two movies never get the same id
function newId() {
  if (movies.length === 0) return 1;
  return Math.max(...movies.map((movie) => movie.id)) + 1;
}

// "the dark knight" and "The Dark Knight " are the same title
function sameTitle(a, b) {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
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
  [titleInput, genreInput, yearInput, ratingInput].forEach(clearError);
  let isValid = true;

  const title = titleInput.value.trim();
  if (title.length < 2) {
    showError(titleInput, "Title must be at least 2 letters");
    isValid = false;
  } else if (movies.some((movie) => sameTitle(movie.title, title))) {
    showError(titleInput, '"' + title + '" is already in your list');
    isValid = false;
  }

  if (genreInput.value === "") {
    showError(genreInput, "Please choose a genre");
    isValid = false;
  }

  const year = Number(yearInput.value);
  if (yearInput.value.trim() === "" || !Number.isInteger(year) || year < MIN_YEAR || year > THIS_YEAR) {
    showError(yearInput, "Year must be from " + MIN_YEAR + " to " + THIS_YEAR);
    isValid = false;
  }

  if (ratingInput.value === "") {
    showError(ratingInput, "Please choose a rating");
    isValid = false;
  }

  return isValid;
}

/* ===== actions ===== */

function addMovie(event) {
  event.preventDefault();
  if (!validateForm()) return;

  movies.push({
    id: newId(),
    title: titleInput.value.trim(),
    genre: genreInput.value,
    year: Number(yearInput.value),
    rating: Number(ratingInput.value),
    watched: false,
  });

  form.reset();
  updateApp();
}

function toggleWatched(id) {
  movies = movies.map(function (movie) {
    if (movie.id === id) {
      return { ...movie, watched: !movie.watched };
    }
    return movie;
  });
  updateApp();
}

function deleteMovie(id) {
  const movie = movies.find((m) => m.id === id);
  if (!movie) return;

  if (!confirm('Delete "' + movie.title + '" from your list?')) return;

  movies = movies.filter((m) => m.id !== id);
  updateApp();
}

/* ===== showing the movies ===== */

// search + genre filter + sort
function getShownMovies() {
  const searchText = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;

  let list = movies.filter(function (movie) {
    const matchTitle = movie.title.toLowerCase().includes(searchText);
    const matchGenre = genre === "all" || movie.genre === genre;
    return matchTitle && matchGenre;
  });

  const sort = sortSelect.value;
  if (sort === "rating") {
    list.sort((a, b) => b.rating - a.rating);
  } else if (sort === "year-new") {
    list.sort((a, b) => b.year - a.year);
  } else if (sort === "year-old") {
    list.sort((a, b) => a.year - b.year);
  } else {
    list.sort((a, b) => b.id - a.id); // last added first
  }

  return list;
}

function createMovieCard(movie) {
  const col = document.createElement("div");
  col.className = "col-12 col-sm-6 col-xl-4";

  col.innerHTML = `
    <div class="movie-card ${movie.watched ? "is-watched" : ""}">
      <div class="poster genre-${movie.genre.toLowerCase().replace("-", "")}">
        <span class="poster-letter"></span>
        <span class="watched-badge"><i class="bi bi-check2-circle"></i> Watched</span>
      </div>
      <div class="movie-body">
        <h6 class="movie-title"></h6>
        <p class="movie-meta">${movie.genre} &middot; ${movie.year}</p>
        <p class="movie-stars" title="${movie.rating} / 5">${stars(movie.rating)}</p>
        <div class="d-flex gap-2">
          <button type="button" class="btn btn-sm flex-grow-1 toggle-btn ${movie.watched ? "btn-outline-secondary" : "btn-main"}">
            ${movie.watched ? '<i class="bi bi-arrow-counterclockwise"></i> Not watched' : '<i class="bi bi-eye"></i> Mark watched'}
          </button>
          <button type="button" class="btn btn-sm btn-outline-danger delete-btn" title="Delete">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  // the title comes from the user, so it goes in with textContent
  col.querySelector(".movie-title").textContent = movie.title;
  col.querySelector(".poster-letter").textContent = movie.title.charAt(0).toUpperCase();

  col.querySelector(".toggle-btn").addEventListener("click", () => toggleWatched(movie.id));
  col.querySelector(".delete-btn").addEventListener("click", () => deleteMovie(movie.id));

  return col;
}

function renderMovies() {
  const list = getShownMovies();
  grid.innerHTML = "";

  list.forEach((movie) => grid.appendChild(createMovieCard(movie)));

  if (movies.length === 0) {
    emptyMsg.textContent = "Your watchlist is empty. Add your first movie!";
    emptyMsg.classList.remove("d-none");
  } else if (list.length === 0) {
    emptyMsg.textContent = "No movies match your search.";
    emptyMsg.classList.remove("d-none");
  } else {
    emptyMsg.classList.add("d-none");
  }
}

function renderCards() {
  const watched = movies.filter((movie) => movie.watched).length;

  moviesCount.textContent = movies.length;
  watchedCount.textContent = watched + " / " + movies.length;

  if (movies.length === 0) {
    averageRating.textContent = "-";
  } else {
    const sum = movies.reduce((total, movie) => total + movie.rating, 0);
    averageRating.textContent = (sum / movies.length).toFixed(1) + " ★";
  }
}

function updateApp() {
  saveMovies();
  renderMovies();
  renderCards();
}

/* ===== bonus: random movie ===== */

function pickRandomMovie() {
  // only the ones we did not watch yet
  let options = movies.filter((movie) => !movie.watched);

  if (movies.length === 0) {
    randomBody.innerHTML = '<p class="mb-0">Add some movies first!</p>';
    againBtn.classList.add("d-none");
    return;
  }

  if (options.length === 0) {
    randomBody.innerHTML = '<p class="mb-0">You watched everything on your list. Time to add new movies!</p>';
    againBtn.classList.add("d-none");
    return;
  }

  // try not to show the same movie two times in a row
  if (options.length > 1) {
    options = options.filter((movie) => movie.id !== lastRandomId);
  }

  const movie = options[Math.floor(Math.random() * options.length)];
  lastRandomId = movie.id;

  randomBody.innerHTML = `
    <p class="text-muted mb-1">Tonight you should watch</p>
    <h3 class="random-title"></h3>
    <p class="mb-1">${movie.genre} &middot; ${movie.year}</p>
    <p class="movie-stars fs-5 mb-0">${stars(movie.rating)}</p>
  `;
  randomBody.querySelector(".random-title").textContent = movie.title;
  againBtn.classList.toggle("d-none", movies.filter((m) => !m.watched).length < 2);
}

function openRandom() {
  lastRandomId = null;
  pickRandomMovie();
  bootstrap.Modal.getOrCreateInstance(randomModalEl).show();
}

/* ===== events ===== */

form.addEventListener("submit", addMovie);
searchInput.addEventListener("input", renderMovies); // search while typing
genreFilter.addEventListener("change", renderMovies);
sortSelect.addEventListener("change", renderMovies);
randomBtn.addEventListener("click", openRandom);
againBtn.addEventListener("click", pickRandomMovie);

[titleInput, genreInput, yearInput, ratingInput].forEach(function (input) {
  input.addEventListener("input", () => clearError(input));
});

renderMovies();
renderCards();
