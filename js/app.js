import { getProducts, getCategories } from "./api.js";

const listEl = document.getElementById("product-list");
const tabsEl = document.getElementById("tabs");
const searchEl = document.getElementById("search");
const sortEl = document.getElementById("sort");
const statusEl = document.getElementById("status");
const errorEl = document.getElementById("error-banner");
const cartCountEl = document.getElementById("cart-count");

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch (error) {
    return [];
  }
}

const state = { products: [], category: "all", search: "", sort: "default", cart: loadCart() };

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(state.cart));
  cartCountEl.textContent = state.cart.length;
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = false;
}

function showSkeletons() {
  listEl.innerHTML = "";
  for (let i = 0; i < 6; i++) {
    const card = document.createElement("div");
    card.className = "card skeleton";
    listEl.appendChild(card);
  }
}

function getVisibleProducts() {
  const items = state.products.filter(function (p) {
    const matchesCategory = state.category === "all" || p.category === state.category;
    const matchesSearch = p.title.toLowerCase().includes(state.search.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  if (state.sort === "price-asc") items.sort((a, b) => a.price - b.price);
  if (state.sort === "price-desc") items.sort((a, b) => b.price - a.price);
  if (state.sort === "title") items.sort((a, b) => a.title.localeCompare(b.title));
  return items;
}

function addToCart(product) {
  state.cart.push({ id: product.id, title: product.title, price: product.price });
  saveCart();
}

function render() {
  const items = getVisibleProducts();
  listEl.innerHTML = "";
  statusEl.textContent = items.length + " products found";
  items.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "card";
    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.title;
    img.loading = "lazy";
    const title = document.createElement("h2");
    title.textContent = p.title;
    const price = document.createElement("p");
    price.textContent = "$" + p.price.toFixed(2);
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Add to car
