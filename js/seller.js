// ============================================================
//  SWIFTCART — seller.js
// ============================================================

// ─── NAV ─────────────────────────────────────────────────────
document.getElementById("navToggle")?.addEventListener("click", () => {
  document.getElementById("navLinks")?.classList.toggle("open");
});

// ─── ORDER TABS ──────────────────────────────────────────────
const tabData = {
  pending: `<div class="empty-orders"><span style="font-size:28px;opacity:0.4">⏰</span><p>No pending orders right now</p></div>`,
  ready: `
    <div style="padding:16px">
      <div style="background:var(--surface2);border:1px solid var(--border2);border-radius:var(--radius-sm);padding:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <div>
            <div style="font-size:13px;font-weight:500;color:var(--text)">Order #SC-20481</div>
            <div style="font-size:11px;color:var(--text3);margin-top:2px">Smart Fitness Watch × 1</div>
          </div>
          <span class="badge badge-blue">Ready for Pickup</span>
        </div>
        <div style="font-size:12px;color:var(--text2)">Rider: Hassan Musa · ★ 4.9</div>
        <div style="display:flex;gap:8px;margin-top:12px">
          <button class="btn btn-green btn-sm">Mark Picked Up</button>
          <button class="btn btn-ghost btn-sm">View Details</button>
        </div>
      </div>
    </div>`,
  progress: `
    <div style="padding:16px;display:flex;flex-direction:column;gap:10px">
      <div style="background:var(--surface2);border:1px solid var(--border);border-radius:var(--radius-sm);padding:14px;display:flex;justify-content:space-between;align-items:center">
        <div>
          <div style="font-size:13px;font-weight:500;color:var(--text)">Order #SC-20479</div>
          <div style="font-size:11px;color:var(--text3);margin-top:2px">Wireless Headphones × 2</div>
        </div>
        <span class="badge badge-amber">In Transit</span>
      </div>
      <div style="background:var(--surface2);border:1px solid var(--border);border-radius:var(--radius-sm);padding:14px;display:flex;justify-content:space-between;align-items:center">
        <div>
          <div style="font-size:13px;font-weight:500;color:var(--text)">Order #SC-20476</div>
          <div style="font-size:11px;color:var(--text3);margin-top:2px">Leather Wallet × 1</div>
        </div>
        <span class="badge badge-amber">In Transit</span>
      </div>
    </div>`,
};

const ordersBody = document.getElementById("ordersBody");
document.querySelectorAll(".otab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".otab")
      .forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    ordersBody.innerHTML = tabData[tab.dataset.tab] || "";
  });
});

// ─── PRODUCT SEARCH ──────────────────────────────────────────
document
  .getElementById("productSearch")
  ?.addEventListener("input", function () {
    const term = this.value.toLowerCase().trim();
    const rows = document.querySelectorAll(".table-row");
    let visible = 0;
    rows.forEach((row) => {
      const name = (row.dataset.name || "").toLowerCase();
      const match = !term || name.includes(term);
      row.style.display = match ? "" : "none";
      if (match) visible++;
    });
    const noR = document.getElementById("noResults");
    if (noR) noR.style.display = visible === 0 ? "block" : "none";
  });

// ─── ADD PRODUCT MODAL (simple toast) ───────────────────────
document.getElementById("addProductBtn")?.addEventListener("click", () => {
  showToast("Add Product panel coming soon!");
});
document.getElementById("notifyBtn")?.addEventListener("click", () => {
  showToast("3 new order notifications");
});

function showToast(msg) {
  let t = document.getElementById("s-toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "s-toast";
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
  }, 2600);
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
