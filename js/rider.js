// ============================================================
//  SWIFTCART — rider.js
// ============================================================

// ─── NAV ─────────────────────────────────────────────────────
document.getElementById("navToggle")?.addEventListener("click", () => {
  document.getElementById("navLinks")?.classList.toggle("open");
});

// ─── ONLINE TOGGLE ───────────────────────────────────────────
const onlineToggle = document.getElementById("onlineToggle");
const statusBadge = document.getElementById("statusBadge");

onlineToggle?.addEventListener("change", () => {
  if (onlineToggle.checked) {
    statusBadge.textContent = "Online";
    statusBadge.className = "badge badge-green";
    showToast("You are now online — orders will come your way 🟢");
  } else {
    statusBadge.textContent = "Offline";
    statusBadge.className = "badge badge-muted";
    showToast("You are now offline");
  }
});

// ─── TABS ────────────────────────────────────────────────────
const activeSection = document.getElementById("activeSection");
const availableSection = document.getElementById("availableSection");

document.querySelectorAll(".rtab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".rtab")
      .forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    if (tab.dataset.tab === "active") {
      activeSection?.classList.remove("hidden");
      availableSection?.classList.add("hidden");
    } else {
      availableSection?.classList.remove("hidden");
      activeSection?.classList.add("hidden");
    }
  });
});

// ─── COMPLETE DELIVERY ───────────────────────────────────────
document.getElementById("completeBtn")?.addEventListener("click", () => {
  const card = document.querySelector("#activeSection .order-big-card");
  if (!card) return;

  // Animate complete
  card.style.transition = "opacity 0.35s, transform 0.35s";
  card.style.opacity = "0";
  card.style.transform = "translateY(-10px)";

  setTimeout(() => {
    card.innerHTML = `
      <div style="text-align:center;padding:28px;display:flex;flex-direction:column;align-items:center;gap:12px">
        <div style="font-size:40px">✅</div>
        <div style="font-family:'Syne',sans-serif;font-size:18px;font-weight:700;color:var(--green)">Delivery Complete!</div>
        <div style="font-size:13px;color:var(--text2)">₦1,200 has been added to your earnings.</div>
      </div>`;
    card.style.opacity = "1";
    card.style.transform = "translateY(0)";
  }, 350);

  showToast("Delivery marked as complete! ✅");
});

// ─── ACCEPT ORDER ────────────────────────────────────────────
document.getElementById("acceptBtn")?.addEventListener("click", () => {
  const btn = document.getElementById("acceptBtn");
  if (!btn) return;
  btn.textContent = "✓ Accepted!";
  btn.classList.remove("btn-primary");
  btn.classList.add("btn-green");
  btn.disabled = true;
  showToast("Order #ilorin-0002 accepted — head to pickup location 🏍");
});

// ─── CALL ────────────────────────────────────────────────────
document.getElementById("callBtn")?.addEventListener("click", () => {
  showToast("Calling +234 803 123 4567…");
});

// ─── TOAST ───────────────────────────────────────────────────
function showToast(msg) {
  let t = document.getElementById("r-toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "r-toast";
    Object.assign(t.style, {
      position: "fixed",
      bottom: "24px",
      right: "24px",
      zIndex: "999",
      background: "var(--text)",
      color: "var(--bg)",
      padding: "10px 20px",
      borderRadius: "99px",
      fontSize: "13px",
      fontWeight: "500",
      opacity: "0",
      transition: "all 0.25s",
      transform: "translateY(10px)",
      fontFamily: "'DM Sans',sans-serif",
      maxWidth: "320px",
      textAlign: "center",
    });
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = "1";
  t.style.transform = "translateY(0)";
  clearTimeout(t._t);
  t._t = setTimeout(() => {
    t.style.opacity = "0";
    t.style.transform = "translateY(10px)";
  }, 2800);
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
