// ============================================================
//  SWIFTCART — cart.js
// ============================================================

let cart = JSON.parse(localStorage.getItem("sc_cart") || "[]");

const cartRowsEl = document.getElementById("cartRows");
const cartEmptyEl = document.getElementById("cartEmpty");
const subtotalEl = document.getElementById("subtotal");
const totalEl = document.getElementById("total");
const checkoutBtn = document.getElementById("checkoutBtn");

const DELIVERY = 1000;

const ICONS = {
  "Wireless Bluetooth Headphones": "🎧",
  "Smart Fitness Watch": "⌚",
  "iPhone 15 Pro Max": "📱",
  "Leather Wristwatch": "⌚",
  "Laptop Stand": "💻",
  "LED Desk Lamp": "💡",
  "Smart Plug": "🔌",
  "Phone Mount": "📲",
};

function fmt(n) {
  return "₦" + n.toLocaleString();
}

function saveCart() {
  localStorage.setItem("sc_cart", JSON.stringify(cart));
}

function updateBadge() {
  const b = document.querySelector(".cart-count");
  if (b) b.textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function renderCart() {
  cartRowsEl.innerHTML = "";
  if (cart.length === 0) {
    cartEmptyEl.classList.add("show");
    subtotalEl.textContent = fmt(0);
    totalEl.textContent = fmt(DELIVERY);
    if (checkoutBtn) checkoutBtn.style.opacity = "0.4";
    return;
  }
  cartEmptyEl.classList.remove("show");
  if (checkoutBtn) checkoutBtn.style.opacity = "1";

  cart.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <div class="cart-product">
        <div class="cart-product-icon">${ICONS[item.name] || "📦"}</div>
        <div>
          <div class="cart-product-name">${item.name}</div>
          <div class="cart-product-price">${fmt(item.price)} each</div>
        </div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" data-idx="${idx}" data-action="dec">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" data-idx="${idx}" data-action="inc">+</button>
        <button class="row-del" data-idx="${idx}" title="Remove">✕</button>
      </div>
      <div class="row-total">${fmt(item.price * item.qty)}</div>
    `;
    cartRowsEl.appendChild(row);
  });

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  subtotalEl.textContent = fmt(subtotal);
  totalEl.textContent = fmt(subtotal + DELIVERY);

  // Listeners
  cartRowsEl.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.idx);
      if (btn.dataset.action === "inc") {
        cart[idx].qty++;
      } else if (cart[idx].qty > 1) {
        cart[idx].qty--;
      } else {
        cart.splice(idx, 1);
      }
      saveCart();
      updateBadge();
      renderCart();
    });
  });
  cartRowsEl.querySelectorAll(".row-del").forEach((btn) => {
    btn.addEventListener("click", () => {
      cart.splice(parseInt(btn.dataset.idx), 1);
      saveCart();
      updateBadge();
      renderCart();
    });
  });
}

document.getElementById("navToggle")?.addEventListener("click", () => {
  document.getElementById("navLinks")?.classList.toggle("open");
});

updateBadge();
renderCart();
