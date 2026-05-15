// ============================================================
//  SWIFTCART — index.js
// ============================================================

// ─── NAV TOGGLE ──────────────────────────────────────────────
document.getElementById("navToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// ─── CART STATE ──────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem("sc_cart") || "[]");

function saveCart() {
  localStorage.setItem("sc_cart", JSON.stringify(cart));
}

function updateCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const badge = document.querySelector(".cart-count");
  if (badge) badge.textContent = total;
}

function showToast(msg) {
  let t = document.getElementById("sc-toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "sc-toast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2400);
}

document.querySelectorAll(".add-to-cart").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = parseInt(btn.dataset.price);
    const existing = cart.find((i) => i.name === name);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, price, qty: 1 });
    }
    saveCart();
    updateCartBadge();
    showToast(`${name} added to cart 🛒`);
    btn.textContent = "✓ Added";
    setTimeout(() => (btn.textContent = "+ Add"), 1500);
  });
});

updateCartBadge();

// ─── FILTER ──────────────────────────────────────────────────
const filterBtns = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const noProducts = document.getElementById("noProducts");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    let visible = 0;
    productCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.style.display = match ? "flex" : "none";
      if (match) visible++;
    });
    noProducts.style.display = visible === 0 ? "block" : "none";
  });
});

// ─── SEARCH ──────────────────────────────────────────────────
const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", () => {
    const term = searchInput.value.toLowerCase().trim();
    let visible = 0;
    productCards.forEach((card) => {
      const name = card
        .querySelector(".product-name")
        .textContent.toLowerCase();
      const match = !term || name.includes(term);
      card.style.display = match ? "flex" : "none";
      if (match) visible++;
    });
    noProducts.style.display = visible === 0 ? "block" : "none";
  });
}

// ─── SCROLL ANIMATIONS ───────────────────────────────────────
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1 },
);
document.querySelectorAll(".fade-up").forEach((el) => io.observe(el));

// ─── SMOOTH SCROLL ───────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const t = document.querySelector(a.getAttribute("href"));
    if (!t) return;
    e.preventDefault();
    t.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("navLinks").classList.remove("open");
  });
});
