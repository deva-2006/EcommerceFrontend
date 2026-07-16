import { initTheme } from "./theme.js";
initTheme();

import { doConfirmSignUp } from "./auth.js";

const emailInput = document.getElementById("email");
const codeInput = document.getElementById("code");
const msg = document.getElementById("msg");

// prefill email if coming from signup
const pending = sessionStorage.getItem("pendingEmail");
if (pending) emailInput.value = pending;

document.getElementById("confirmBtn").addEventListener("click", async () => {
  msg.textContent = "";
  const email = emailInput.value.trim();
  const code = codeInput.value.trim();

  if (!email || !code) {
    msg.textContent = "Email and code required.";
    msg.className = "error";
    return;
  }

  const result = await doConfirmSignUp(email, code);

  if (result.success) {
    msg.textContent = "Account confirmed! Redirecting to login...";
    msg.className = "success";
    sessionStorage.removeItem("pendingEmail");
    setTimeout(() => (window.location.href = "/login.html"), 1500);
  } else {
    msg.textContent = result.error;
    msg.className = "error";
  }
});
