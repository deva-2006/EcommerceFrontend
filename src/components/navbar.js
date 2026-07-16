import { doSignOut, getAccessToken, getCachedUserAttributes } from "../js/auth.js";
import { initTheme, toggleTheme, getTheme } from "../js/theme.js";

initTheme();

export async function renderNavbar(containerId) {
  const container = document.getElementById(containerId);
  const token = await getAccessToken();

  if (!token) {
    container.innerHTML = `
      <nav>
        <a href="/login.html">Login</a> | <a href="/signup.html">Sign Up</a>
        <button id="themeToggle">${getTheme() === "dark" ? "Light mode" : "Dark mode"}</button>
      </nav>`;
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

  container.innerHTML = `
    <nav>
      <span>${email}</span> |
      <a href="/home.html">Home</a> |
      <a href="/product.html">Products</a> |
      <a href="/cart.html">Cart</a> |
      <a href="/orders.html">Orders</a> |
      <a href="/profile.html">Profile</a> |
      <button id="logoutBtn" class="secondary">Log Out</button>
      <button id="themeToggle">${getTheme() === "dark" ? "Light mode" : "Dark mode"}</button>
    </nav>`;

  document.getElementById("logoutBtn").addEventListener("click", async () => {
    await doSignOut();
    window.location.href = "/login.html";
  });

  wireThemeToggle();
}

function wireThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const next = toggleTheme();
    btn.textContent = next === "dark" ? "Light mode" : "Dark mode";
  });
}
