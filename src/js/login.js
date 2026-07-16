import { initTheme, toggleTheme, getTheme } from "./theme.js";
initTheme();

import { doSignIn, isAdmin } from "./auth.js";

const themeBtn = document.getElementById("themeToggle");
themeBtn.textContent = getTheme() === "dark" ? "Light mode" : "Dark mode";
themeBtn.addEventListener("click", () => {
  const next = toggleTheme();
  themeBtn.textContent = next === "dark" ? "Light mode" : "Dark mode";
});

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const msg = document.getElementById("msg");
const customerTab = document.getElementById("customerTab");
const adminTab = document.getElementById("adminTab");
const signupLink = document.getElementById("signupLink");

let mode = "customer"; // or "admin"

customerTab.addEventListener("click", () => {
  mode = "customer";
  customerTab.classList.add("active");
  adminTab.classList.remove("active");
  signupLink.style.display = "block";
});

adminTab.addEventListener("click", () => {
  mode = "admin";
  adminTab.classList.add("active");
  customerTab.classList.remove("active");
  signupLink.style.display = "none"; // admins are created manually, no self-signup
});

document.getElementById("loginBtn").addEventListener("click", async () => {
  msg.textContent = "";
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    msg.textContent = "Email and password required.";
    msg.className = "error";
    return;
  }

  const result = await doSignIn(email, password);

  if (!result.success) {
    msg.textContent = result.error;
    msg.className = "error";
    return;
  }

  const admin = await isAdmin();

  if (mode === "admin" && !admin) {
    msg.textContent = "This account is not an Admin. Use Customer Login instead.";
    msg.className = "error";
    return;
  }

  msg.textContent = "Login successful! Redirecting...";
  msg.className = "success";

  setTimeout(() => {
    window.location.href = admin ? "/admin/dashboard.html" : "/home.html";
  }, 600);
});
