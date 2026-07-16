import { requireAdmin, doSignOut } from "./auth.js";
import { hideLoader } from "../components/loader.js";
import { initTheme, toggleTheme, getTheme } from "./theme.js";

initTheme();

function wireThemeToggle() {
  const btn = document.getElementById("adminThemeToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const next = toggleTheme();
    btn.textContent = next === "dark" ? "Light" : "Dark";
  });
}

const navEl = document.getElementById("navbar");
if (navEl) {
  navEl.innerHTML = `
    <header class="header">
      <div class="header-inner">
        <a href="/admin/dashboard.html" class="nav-brand">
          <span class="nav-brand-icon">S</span>
          ShopVibe Admin
        </a>
        <nav class="nav-actions">
          <button id="adminThemeToggle" class="btn btn-ghost btn-sm">${getTheme() === "dark" ? "Light" : "Dark"}</button>
          <button id="adminLogoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
        </nav>
      </div>
    </header>`;
  wireThemeToggle();
  document.getElementById("adminLogoutBtn").addEventListener("click", async () => {
    await doSignOut();
    window.location.href = "/login.html";
  });
}

requireAdmin().then((ok) => {
  if (ok) hideLoader("loader");
});

// Admin sidebar mobile toggle
const sidebarToggle = document.getElementById("adminSidebarToggle");
const adminSidebar = document.getElementById("adminSidebar");
const sidebarBackdrop = document.getElementById("adminSidebarBackdrop");
if (sidebarToggle && adminSidebar) {
  const closeSidebar = () => adminSidebar.classList.remove("open");
  sidebarToggle.addEventListener("click", () => {
    adminSidebar.classList.toggle("open");
  });
  if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", closeSidebar);
  }
}
