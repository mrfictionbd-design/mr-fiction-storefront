/* ============ Mr. Fiction — Storefront JS ============ */

// ---------- Product Catalog ----------
const IMG = {
  tee: "https://sspark.genspark.ai/cfimages?u1=g0wCBJoSlkAYlvvtX9B1VoR08BTC0ftw8ReLNDKZmU9PHP3seNGyFwAMeTSSuR%2FXhwrWjZtzMbrhigUpekCBbw7D4TfBD5tpcpOSD4UhMxMPJzk%3D&u2=NnmSqhFRnIhlh0A6&width=800",
  teeRed: "https://sspark.genspark.ai/cfimages?u1=elp18IqzvtQ4s6pJ24tCY2B7capYKXoR%2F3Y6wIeGguqOOHW8EvuN%2FhUoyeYAUAA5I9t433xoW4pKChtpk8OyRnZJkfnovdwpYAc9W4WB0lnWwcioAriMl2as&u2=cmIxgOX1FVMdLfb1&width=800",
  hoodie: "https://sspark.genspark.ai/cfimages?u1=RAYtFez%2BBqoBfDQCkLfN2VrOEPNOxAR1W%2Fo%2FxovqhDHxyK%2B5IHVVN3c0nnyyFH4v8HUmdszbwjdyluTHGZI4p0bJvoLd9uHvYrjN9PUQ8WU6NWNKE9VrKq%2FpnAshrwii5U6k4VyeAB7%2F&u2=cOIRoXE2eDC5e7Ko&width=800",
  rack: "https://sspark.genspark.ai/cfimages?u1=igMaoj3gjFBsaV8qRzSvZJqcouc8Zb415sRG7clBiqHIdcd4m6ICP4cuwGe%2Fi7fRNvnjOmT47AHIdVL%2BvHLXrYZcL6CU0ErmX%2FjThs%2BsoiTF3O9N5kVE&u2=%2FgtJQZctvTWYN%2BlM&width=800",
  folded: "https://sspark.genspark.ai/cfimages?u1=Lw7H8C6PwTqVXXMG5mKpcw9YWc33jdrnixTR5sXo82DNEW4WTCPzpMsypDnQRxVWaa%2F2imt8coes2URSbA3XOc17WTKYb0oihc4YfI9SMkec55R9jGClEApU8zYhK6K9u%2BhlpN2uW6bII3p2Y%2FXAAAGSVUfdNH8%3D&u2=mJXpUdYV%2BySLTyBg&width=800",
  knits: "https://sspark.genspark.ai/cfimages?u1=FK6HcTPItX%2FiFvS%2BBC8LoOEUIKn20YYJpZRpMZf%2FWm%2BlfruFwel%2BA7416pqj3sTDfp70Qjb0Ec4uOyz6pa8iCJWhL93%2FBRPZmpxbvT0DrG0hjt74T%2BGhdKipPhD3RyJwXb4%3D&u2=xcBCbCC7ZFgtyYBy&width=800",
  linen: "https://sspark.genspark.ai/cfimages?u1=fnNvfLhCdmqA5wVatF9DzBP4c9H1oQA6a0DeB%2FJ6ojmZdaBKokuZSdjaXSwKRD0SYiqMssIpoujWVXtxLGO4pEn6uVRh4DixAP%2BhUEHg6a%2Bz%2FqJvrH3rOE5YWoCZz1s%2FXTNAzlyPN0PogRQYkhxfAgiuQ%2FNoMFP5HaY9%2FQ%3D%3D&u2=%2Bul3JbEWmrgHQShb&width=800",
  blazer: "https://sspark.genspark.ai/cfimages?u1=2GWHEELcBcS3QqA02tGEo4yl4OzClj%2BbPQlPn76JbqOZIFSGoPxctvylpeDA%2FNHDD2hIdoOxiBKxrqXenyG4BCur2DduW1%2BLtHCh54RqhITpB5DpBgk8SOLOfIXrbbqz0c5pmyMjy24bjC4u9gRsjbcAtv33BDl2e5Ky%2FVBZg883Ngw5z3GS3rK0cOg64g9p%2FRfLGhnbEX%2FG%2BZoD2e0BPJDmTWfjCaDbncc%3D&u2=%2ByuUwkLRMGGr2B2c&width=800",
  stack: "https://sspark.genspark.ai/cfimages?u1=mwX6pZApYoybz17aRD5iyPW2%2FUTqXJV2kXrDtw6aC7E7vzFFci4MYUsatgNtJTVmXo30Jh9sQTuuGrHnSoKCsHwMebBmiFrn6TDMW7joDz7WnRxjR6y0FoxEbUBRvTeBw99V7XVtqv3SHzV2&u2=HcJdPROChTrR%2BpBR&width=800"
};

const PRODUCTS = [
  { id: 1, name: "The Essential Tee", cat: "tops", catLabel: "Tops", desc: "Heavyweight organic cotton. Boxy, pre-shrunk, forever.", price: 38, img: IMG.tee, badge: "Bestseller" },
  { id: 2, name: "The Signal Tee — Rust", cat: "tops", catLabel: "Tops", desc: "The one bold piece every capsule earns.", price: 42, img: IMG.teeRed },
  { id: 3, name: "The Weekend Hoodie", cat: "outerwear", catLabel: "Outerwear", desc: "Brushed loopback fleece, double-lined hood.", price: 88, oldPrice: 110, img: IMG.hoodie, badge: "Sale", sale: true },
  { id: 4, name: "The Everyday Oxford", cat: "tops", catLabel: "Tops", desc: "Wrinkle-resistant weave. Desk to dinner.", price: 74, img: IMG.folded },
  { id: 5, name: "The Merino Crew", cat: "tops", catLabel: "Tops", desc: "Extra-fine 18.5 micron merino. Temperature-proof.", price: 96, img: IMG.knits, badge: "New" },
  { id: 6, name: "The Structured Blazer", cat: "outerwear", catLabel: "Outerwear", desc: "Half-canvas construction, recycled wool blend.", price: 189, img: IMG.blazer },
  { id: 7, name: "The Linen Overshirt", cat: "outerwear", catLabel: "Outerwear", desc: "European flax. Your third layer, all year.", price: 112, img: IMG.linen },
  { id: 8, name: "The Capsule Starter Set", cat: "accessories", catLabel: "Sets", desc: "3 tees + 1 crew, palette-matched. Save 15%.", price: 168, oldPrice: 198, img: IMG.stack, badge: "Bundle" },
  { id: 9, name: "The Wool Beanie", cat: "accessories", catLabel: "Accessories", desc: "Ribbed merino, one size, three neutrals.", price: 32, img: IMG.rack }
];

// ---------- State ----------
let cart = JSON.parse(localStorage.getItem("mf_cart") || "[]");

// ---------- DOM ----------
const grid = document.getElementById("productGrid");
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const toast = document.getElementById("toast");

const fmt = n => "$" + n.toFixed(2);

// ---------- Render products ----------
function renderProducts(filter = "all") {
  const items = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);
  grid.innerHTML = items.map((p, i) => `
    <article class="card" style="animation-delay:${i * 0.05}s">
      <div class="card-media">
        ${p.badge ? `<span class="badge ${p.sale ? "sale" : ""}">${p.badge}</span>` : ""}
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="card-body">
        <p class="card-cat">${p.catLabel}</p>
        <h3 class="card-name">${p.name}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="card-row">
          <span class="price">${p.oldPrice ? `<s>${fmt(p.oldPrice)}</s>` : ""}${fmt(p.price)}</span>
          <button class="add-btn" data-id="${p.id}">Add +</button>
        </div>
      </div>
    </article>
  `).join("");
}

// ---------- Filters ----------
document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  document.querySelectorAll(".filter").forEach(f => f.classList.remove("active"));
  btn.classList.add("active");
  renderProducts(btn.dataset.filter);
});

// ---------- Cart logic ----------
function saveCart() {
  localStorage.setItem("mf_cart", JSON.stringify(cart));
}

function addToCart(id) {
  const item = cart.find(c => c.id === id);
  if (item) item.qty++;
  else {
    const p = PRODUCTS.find(p => p.id === id);
    cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast("Added to your capsule ✓");
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
  saveCart();
  renderCart();
}

function removeItem(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const total = cart.reduce((s, c) => s + c.qty * c.price, 0);
  cartCountEl.textContent = count;
  cartTotalEl.textContent = fmt(total);

  if (!cart.length) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Your capsule is empty.<br/>Start with the essentials.</p>`;
    return;
  }
  cartItemsEl.innerHTML = cart.map(c => `
    <div class="cart-item">
      <img src="${c.img}" alt="${c.name}" />
      <div>
        <p class="cart-item-name">${c.name}</p>
        <p class="cart-item-price">${fmt(c.price)} each</p>
        <div class="qty-row">
          <button class="qty-btn" data-act="dec" data-id="${c.id}">−</button>
          <span class="qty-val">${c.qty}</span>
          <button class="qty-btn" data-act="inc" data-id="${c.id}">+</button>
        </div>
      </div>
      <div style="text-align:right">
        <p class="cart-item-total">${fmt(c.price * c.qty)}</p>
        <button class="remove-btn" data-act="rm" data-id="${c.id}">Remove</button>
      </div>
    </div>
  `).join("");
}

// Event delegation
grid.addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (btn) addToCart(Number(btn.dataset.id));
});

cartItemsEl.addEventListener("click", e => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  if (btn.dataset.act === "inc") changeQty(id, 1);
  else if (btn.dataset.act === "dec") changeQty(id, -1);
  else if (btn.dataset.act === "rm") removeItem(id);
});

// ---------- Drawer ----------
function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}
cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) { showToast("Your capsule is empty"); return; }
  showToast("Preview mode — checkout coming soon ✦");
});

// ---------- Toast ----------
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

// ---------- Mobile menu ----------
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
menuBtn.addEventListener("click", () => mobileMenu.classList.toggle("open"));
mobileMenu.addEventListener("click", e => {
  if (e.target.tagName === "A") mobileMenu.classList.remove("open");
});

// ---------- Newsletter ----------
document.getElementById("newsletterForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = e.target.querySelector("input");
  document.getElementById("newsletterMsg").textContent =
    `Welcome to the Fiction, ${input.value}. Check your inbox for 10% off.`;
  input.value = "";
});

// ---------- Init ----------
renderProducts();
renderCart();
