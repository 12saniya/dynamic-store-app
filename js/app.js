const $ = (id) => document.getElementById(id);
const state = { products: [], category: "all", search: "", sort: "", cart: [] };

try {
  state.cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch (e) {
  state.cart = [];
}

function make(tag, text) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  return el;
}

function showCart() {
  const total = state.cart.reduce((sum, item) => sum + item.price, 0);
  $("cart").textContent = "Cart: " + state.cart.length + " items, $" + total.toFixed(2);
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(state.cart));
  showCart();
}

function render() {
  const items = state.products.filter((p) =>
    (state.category === "all" || p.category === state.category) &&
    p.title.toLowerCase().includes(state.search));
  if (state.sort === "low") items.sort((a, b) => a.price - b.price);
  if (state.sort === "high") items.sort((a, b) => b.price - a.price);

  $("list").innerHTML = "";
  $("status").textContent = items.length + " products found";
  items.forEach((p) => {
    const card = make("article");
    card.className = "card";
    const img = make("img");
    img.src = p.image;
    img.alt = p.title;
    const button = make("button", "Add to cart");
    button.type = "button";
    button.onclick = () => {
      state.cart.push({ id: p.id, price: p.price });
      saveCart();
    };
    card.append(img, make("h2", p.title), make("p", "$" + p.price.toFixed(2)), button);
    $("list").append(card);
  });
}

function renderTabs() {
  const names = ["all", ...new Set(state.products.map((p) => p.category))];
  $("tabs").innerHTML = "";
  names.forEach((name) => {
    const tab = make("button", name);
    tab.type = "button";
    if (name === state.category) tab.className = "active";
    tab.onclick = () => {
      state.category = name;
      renderTabs();
      render();
    };
    $("tabs").append(tab);
  });
}

async function load() {
  $("error").hidden = true;
  $("status").textContent = "Loading...";
  $("list").innerHTML = '<div class="skeleton"></div>'.repeat(8);
  try {
    state.products = await fetchProducts();
    renderTabs();
    render();
  } catch (e) {
    console.error(e);
    $("list").innerHTML = "";
    $("status").textContent = "";
    $("error").hidden = false;
  }
}

$("search").oninput = (e) => { state.search = e.target.value.toLowerCase(); render(); };
$("sort").onchange = (e) => { state.sort = e.target.value; render(); };
$("retry").onclick = load;
$("clear").onclick = () => { state.cart = []; saveCart(); };

showCart();
load();
