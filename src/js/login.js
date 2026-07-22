import { initTheme, toggleTheme, getTheme } from "./theme.js";
initTheme();

import { doSignIn, doResendSignUp, isAdmin, fetchUserAttributes, doSignOut } from "./auth.js";
import api from "./api.js";

const WARMUP_KEY = "lambda:warmed";

function warmUpLambdas() {
  if (sessionStorage.getItem(WARMUP_KEY)) return;
  sessionStorage.setItem(WARMUP_KEY, "1");

  const BASE = api.defaults.baseURL;
  const endpoints = ["/health/product", "/health/inventory", "/health/cart", "/health/order", "/health/payment"];

  Promise.allSettled(endpoints.map((ep) => fetch(`${BASE}${ep}`))).catch(() => {});
}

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

let mode = "customer";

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
  signupLink.style.display = "none";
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

  const loginBtn = document.getElementById("loginBtn");
  const originalHTML = loginBtn.innerHTML;
  loginBtn.disabled = true;
  loginBtn.innerHTML = '<span class="btn-spinner"></span> Signing you in...';
  loginBtn.classList.add("btn-loading");

  const result = await doSignIn(email, password);

  if (!result.success) {
    const errCode = result.code || "";
    if (errCode === "UserNotConfirmedException") {
      sessionStorage.setItem("pendingEmail", email);
      sessionStorage.setItem("pendingPassword", password);
      try { await doSignOut(); } catch (e) {}
      await doResendSignUp(email);
      window.location.href = "/confirm.html";
      return;
    }
    loginBtn.disabled = false;
    loginBtn.innerHTML = originalHTML;
    loginBtn.classList.remove("btn-loading");
    msg.textContent = result.error;
    msg.className = "error";
    return;
  }

  let attrs;
  try { attrs = await fetchUserAttributes(); } catch (e) { attrs = {}; }

  if (attrs.email_verified !== "true") {
    sessionStorage.setItem("pendingEmail", email);
    sessionStorage.setItem("pendingPassword", password);
    try { await doSignOut(); } catch (e) {}
    await doResendSignUp(email);
    window.location.href = "/confirm.html";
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

  warmUpLambdas();

  setTimeout(() => {
    window.location.href = admin ? "/admin/dashboard.html" : "/home.html";
  }, 600);
});
