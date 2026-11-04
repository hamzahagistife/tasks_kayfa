// Task 9 — Shop Stock Board

// ---------- Data ----------
const products = [
  { id: 1, name: "Laptop", category: "electronics", price: 25000, stock: 4 },
  { id: 2, name: "Mouse", category: "electronics", price: 350, stock: 0 },
  { id: 3, name: "T-Shirt", category: "clothes", price: 400, stock: 12 },
  { id: 4, name: "Jacket", category: "clothes", price: 1800, stock: 2 },
  { id: 5, name: "Rice 5kg", category: "food", price: 220, stock: 30 },
  { id: 6, name: "Coffee", category: "food", price: 300, stock: 0 },
  { id: 7, name: "Headphones", category: "electronics", price: 1500, stock: 7 },
  { id: 8, name: "Shoes", category: "clothes", price: 2200, stock: 5 },
];

// The original array must never change, so it (and every product in it) is frozen.
// Any mistake that tries to change it is then easy to see.
products.forEach((product) => Object.freeze(product));
Object.freeze(products);

const discountRate = 0.1;
const minimumPrice = 50;
const maxStock = 1000;

// ---------- State ----------
// items is the working copy. Every change makes a NEW array with NEW objects.
let items = copyProducts();
let nextId = getFirstFreeId();

let currentFilter = "all";
let currentCategory = "";
let isSorted = false;

// ---------- DOM elements ----------
const productList = document.getElementById("product-list");
const countElement = document.getElementById("count");
const totalValueElement = document.getElementById("total-value");
const mostExpensiveElement = document.getElementById("most-expensive");
const statusElement = document.getElementById("status");

const filterButtons = document.querySelectorAll(".btn-filter");
const sortButton = document.getElementById("sort-button");
const discountButton = document.getElementById("discount-button");
const resetButton = document.getElementById("reset-button");
const categoryFilter = document.getElementById("category-filter");

const addForm = document.getElementById("add-form");
const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const priceInput = document.getElementById("price");
const stockInput = document.getElementById("stock");
const formErrors = document.getElementById("form-errors");

// ---------- Helpers ----------
function copyProducts() {
  return products.map((product) => ({ ...product }));
}

// 9 for the original products, then 10, 11, ...
function getFirstFreeId() {
  return Math.max(...products.map((product) => product.id)) + 1;
}

// Money without float noise: 283.5 and not 283.50000000000006
function roundMoney(amount) {
  return Math.round(amount * 100) / 100;
}

// ---------- Filter functions ----------
// One function that makes filter functions.
// It gets a compare rule and gives back a function that waits for the limit.
function makePriceFilter(compare) {
  return function (limit) {
    return function (product) {
      return compare(product.price, limit);
    };
  };
}

const maxPrice = makePriceFilter((price, limit) => price <= limit);
const minPrice = makePriceFilter((price, limit) => price >= limit);

const filters = {
  all: () => true,
  inStock: (product) => product.stock > 0,
  cheap: maxPrice(500),
  expensive: minPrice(2000),
};

// ---------- The one function that changes the data ----------
// It takes a change (a function from the old array to a new array),
// saves the result and draws the list again.
function updateProducts(change) {
  items = change(items);
  render();
}

// ---------- What is shown ----------
function getVisibleProducts() {
  let visible = items.filter(filters[currentFilter]);

  // Bonus: the category select works together with the buttons.
  if (currentCategory !== "") {
    visible = visible.filter((product) => product.category === currentCategory);
  }

  // Sort works on a copy, so the real order of items never changes.
  if (isSorted) {
    visible = [...visible].sort((a, b) => a.price - b.price);
  }

  return visible;
}

function getStatus(visible) {
  if (visible.length === 0) {
    return "No products";
  }

  if (visible.every((product) => product.stock > 0)) {
    return "Everything is in stock";
  }

  return "Some products are out of stock";
}

function getMostExpensive(visible) {
  if (visible.length === 0) {
    return "-";
  }

  let mostExpensive = visible[0];

  for (const product of visible) {
    if (product.price > mostExpensive.price) {
      mostExpensive = product;
    }
  }

  return mostExpensive.name;
}

function createButton(text, action, id, className) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `btn btn-small ${className}`;
  button.textContent = text;
  button.dataset.action = action;
  button.dataset.id = id;
  return button;
}

// 1 - Laptop - 25000 EGP - stock: 4
function createProductItem(product) {
  const item = document.createElement("li");
  item.className = "product";

  if (product.stock === 0) {
    item.classList.add("out-of-stock");
  }

  const text = document.createElement("span");
  text.className = "product-text";
  // textContent and not innerHTML: the name can come from the form.
  text.textContent = `${product.id} - ${product.name} - ${product.price} EGP - stock: ${product.stock}`;

  const actions = document.createElement("div");
  actions.className = "product-actions";
  actions.append(
    createButton("+1", "add", product.id, "btn-success"),
    createButton("Sell", "sell", product.id, "btn-primary"),
    createButton("Remove", "remove", product.id, "btn-danger")
  );

  item.append(text, actions);
  return item;
}

function render() {
  const visible = getVisibleProducts();

  productList.innerHTML = "";

  for (const product of visible) {
    productList.appendChild(createProductItem(product));
  }

  // The summary is for the shown products only.
  const totalValue = visible.reduce((sum, product) => sum + product.price * product.stock, 0);
  const status = getStatus(visible);

  countElement.textContent = visible.length;
  totalValueElement.textContent = `${roundMoney(totalValue)} EGP`;
  mostExpensiveElement.textContent = getMostExpensive(visible);
  statusElement.textContent = status;

  statusElement.classList.toggle("status-ok", status === "Everything is in stock");
  statusElement.classList.toggle("status-warning", status === "Some products are out of stock");

  // Show which buttons are active.
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });
  sortButton.classList.toggle("active", isSorted);
}

// ---------- Data changes (all through updateProducts) ----------
// 10% off, but never below 50.
// A price that is already under 50 (a new product can have one) stays as it is:
// a discount must never raise a price.
function discountPrice(price) {
  const newPrice = roundMoney(price * (1 - discountRate));

  if (newPrice >= minimumPrice) {
    return newPrice;
  }

  return Math.min(price, minimumPrice);
}

function discountAll() {
  updateProducts((list) =>
    list.map((product) => ({ ...product, price: discountPrice(product.price) }))
  );
}

function changeStock(id, amount) {
  updateProducts((list) =>
    list.map((product) =>
      product.id === id
        ? { ...product, stock: Math.max(0, product.stock + amount) }
        : product
    )
  );
}

function removeProduct(id) {
  const product = items.find((item) => item.id === id);

  if (!product || !confirm(`Remove ${product.name}?`)) {
    return;
  }

  updateProducts((list) => list.filter((item) => item.id !== id));
}

function addProduct(product) {
  updateProducts((list) => [...list, product]);
}

function resetProducts() {
  nextId = getFirstFreeId();
  updateProducts(() => copyProducts());
}

// ---------- Add product form ----------
function validateProduct(name, category, priceText, stockText) {
  const errors = [];

  if (name.length < 3) {
    errors.push("Name is required and must be at least 3 characters");
  } else {
    const sameName = items.find(
      (product) => product.name.toLowerCase() === name.toLowerCase()
    );

    if (sameName) {
      errors.push(`${sameName.name} already exists (id ${sameName.id})`);
    }
  }

  if (category === "") {
    errors.push("Please choose a category");
  }

  const price = Number(priceText);

  if (priceText === "" || Number.isNaN(price) || price <= 0) {
    errors.push("Price must be a number more than 0");
  }

  const stock = Number(stockText);

  if (stockText === "" || !Number.isInteger(stock) || stock < 0 || stock > maxStock) {
    errors.push(`Stock must be a whole number from 0 to ${maxStock}`);
  }

  return errors;
}

function showErrors(errors) {
  formErrors.innerHTML = "";

  for (const error of errors) {
    const item = document.createElement("li");
    item.textContent = error;
    formErrors.appendChild(item);
  }
}

function handleAdd(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const category = categoryInput.value;
  const priceText = priceInput.value.trim();
  const stockText = stockInput.value.trim();

  const errors = validateProduct(name, category, priceText, stockText);
  showErrors(errors);

  // Any error -> the product is not added.
  if (errors.length > 0) {
    return;
  }

  addProduct({
    id: nextId,
    name,
    category,
    price: Number(priceText),
    stock: Number(stockText),
  });

  nextId = nextId + 1;
  addForm.reset();
}

// ---------- Events ----------
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    render();
  });
});

// Sort is on/off: a second click shows the real order again.
sortButton.addEventListener("click", () => {
  isSorted = !isSorted;
  render();
});

discountButton.addEventListener("click", discountAll);
resetButton.addEventListener("click", resetProducts);

categoryFilter.addEventListener("change", () => {
  currentCategory = categoryFilter.value;
  render();
});

// One listener for the buttons of every product (event delegation).
productList.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const id = Number(button.dataset.id);

  if (button.dataset.action === "add") {
    changeStock(id, 1);
  } else if (button.dataset.action === "sell") {
    changeStock(id, -1);
  } else if (button.dataset.action === "remove") {
    removeProduct(id);
  }
});

addForm.addEventListener("submit", handleAdd);

// ---------- Start ----------
render();
