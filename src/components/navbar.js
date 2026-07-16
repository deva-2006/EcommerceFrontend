import { doSignOut, getAccessToken, getCachedUserAttributes } from "../js/auth.js";
import { initTheme, toggleTheme, getTheme } from "../js/theme.js";

initTheme();

export async function renderNavbar(containerId) {
  const container = document.getElementById(containerId);
  const token = await getAccessToken();

  if (!token) {
    container.innerHTML = `
      <header class="header">
        <div class="header-inner">
          <a href="/home.html" class="nav-brand">
            <span class="nav-brand-icon">S</span>
            ShopVibe
          </a>
          <nav class="nav-actions">
            <button id="themeToggle" class="btn btn-ghost btn-sm">${getTheme() === "dark" ? "Light" : "Dark"}</button>
            <a href="/login.html" class="btn btn-ghost btn-sm">Sign In</a>
            <a href="/signup.html" class="btn btn-primary btn-sm">Sign Up</a>
          </nav>
        </div>
      </header>`;
    wireThemeToggle();
    return;
  }

  let email = "";
  try {
    const attrs = await getCachedUserAttributes();
    email = attrs.email || "";
  } catch (err) {
    console.error("Could not fetch user attributes:", err);
  }

  const initial = email ? email.charAt(0).toUpperCase() : "?";
  const path = window.location.pathname;

  container.innerHTML = `
    <header class="header">
      <div class="header-inner">
        <a href="/home.html" class="nav-brand">
          <span class="nav-brand-icon">S</span>
          ShopVibe
        </a>

        <button class="mobile-menu-btn" id="mobileMenuBtn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>

        <ul class="nav-links" id="navLinks">
          <li><a href="/home.html" ${path === "/home.html" ? 'class="active"' : ""}>Home</a></li>
          <li><a href="/orders.html" ${path === "/orders.html" ? 'class="active"' : ""}>Orders</a></li>
          <li><a href="/profile.html" ${path === "/profile.html" ? 'class="active"' : ""}>Profile</a></li>
        </ul>

        <nav class="nav-actions">
          <a href="/cart.html" class="nav-cart-btn" title="Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </a>
          <div class="nav-user">
            <span class="nav-user-avatar">${initial}</span>
            <span class="nav-user-email">${email}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm">${getTheme() === "dark" ? "Light" : "Dark"}</button>
        </nav>
      </div>
    </header>`;

  document.getElementById("logoutBtn").addEventListener("click", async () => {
    await doSignOut();
    window.location.href = "/login.html";
  });

  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  wireThemeToggle();
}

function wireThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const next = toggleTheme();
    btn.textContent = next === "dark" ? "Light" : "Dark";
  });
}
