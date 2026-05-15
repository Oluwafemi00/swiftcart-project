// ============================================================
//  SWIFTCART — checkout.js
// ============================================================

const addressEl = document.getElementById("address");
const phoneEl = document.getElementById("phone");
const confirmBtn = document.getElementById("confirmBtn");

// Highlight selected rider/payment options visually
document.querySelectorAll(".rider-option, .payment-option").forEach((opt) => {
  const radio = opt.querySelector("input[type=radio]");
  radio.addEventListener("change", () => {
    // Deselect siblings
    document.querySelectorAll(`input[name="${radio.name}"]`).forEach((r) => {
      r.closest(".rider-option, .payment-option")?.classList.remove("selected");
    });
    opt.classList.add("selected");
    validate();
  });
});

function validate() {
  const address = addressEl?.value.trim();
  const phone = phoneEl?.value.trim();
  const rider = document.querySelector('input[name="rider"]:checked');
  const payment = document.querySelector('input[name="payment"]:checked');
  if (confirmBtn) {
    confirmBtn.disabled = !(address && phone && rider && payment);
  }
}

addressEl?.addEventListener("input", validate);
phoneEl?.addEventListener("input", validate);

confirmBtn?.addEventListener("click", () => {
  const address = addressEl?.value.trim();
  const phone = phoneEl?.value.trim();
  const rider = document.querySelector('input[name="rider"]:checked');
  const payment = document.querySelector('input[name="payment"]:checked');

  if (!address) {
    pulse(addressEl, "Please enter your delivery address");
    return;
  }
  if (!phone) {
    pulse(phoneEl, "Please enter your phone number");
    return;
  }
  if (!rider) {
    showToast("Please select a rider");
    return;
  }
  if (!payment) {
    showToast("Please select a payment method");
    return;
  }

  // Save order meta so order page can display it
  localStorage.setItem(
    "sc_order",
    JSON.stringify({
      address,
      phone,
      rider: rider.value,
      payment: payment.value,
      id: "SC-" + Math.floor(Math.random() * 90000 + 10000),
      total: "₦33,500",
      ts: new Date().toISOString(),
    }),
  );

  // Clear cart
  localStorage.removeItem("sc_cart");

  window.location.href = "order.html";
});

function pulse(el, msg) {
  if (!el) return;
  el.style.borderColor = "var(--red)";
  el.style.boxShadow = "0 0 0 3px rgba(239,68,68,0.12)";
  el.focus();
  showToast(msg);
  setTimeout(() => {
    el.style.borderColor = "";
    el.style.boxShadow = "";
  }, 1800);
}

function showToast(msg) {
  let t = document.getElementById("co-toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "co-toast";
    Object.assign(t.style, {
      position: "fixed",
      bottom: "24px",
      left: "50%",
      transform: "translateX(-50%) translateY(10px)",
      background: "var(--text)",
      color: "var(--bg)",
      padding: "10px 22px",
      borderRadius: "99px",
      fontSize: "13px",
      fontWeight: "500",
      opacity: "0",
      transition: "all 0.25s",
      zIndex: "999",
      whiteSpace: "nowrap",
      pointerEvents: "none",
      fontFamily: "'DM Sans',sans-serif",
    });
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = "1";
  t.style.transform = "translateX(-50%) translateY(0)";
  clearTimeout(t._t);
  t._t = setTimeout(() => {
    t.style.opacity = "0";
    t.style.transform = "translateX(-50%) translateY(10px)";
  }, 2600);
}

// Nav toggle
document.getElementById("navToggle")?.addEventListener("click", () => {
  document.getElementById("navLinks")?.classList.toggle("open");
});
