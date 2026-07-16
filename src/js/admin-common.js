import { requireAdmin, doSignOut } from "./auth.js";
import { hideLoader } from "../components/loader.js";
import { initTheme } from "./theme.js";

initTheme();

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
          <button id="adminLogoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
        </nav>
      </div>
    </header>`;
  document.getElementById("adminLogoutBtn").addEventListener("click", async () => {
    await doSignOut();
    window.location.href = "/login.html";
  });
}

requireAdmin().then((ok) => {
  if (ok) hideLoader("loader");
});
