import { initTheme } from "./theme.js";
initTheme();

import { doSignUp } from "./auth.js";

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const msg = document.getElementById("msg");

document.getElementById("signupBtn").addEventListener("click", async () => {
  msg.textContent = "";
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    msg.textContent = "Email and password required.";
    msg.className = "error";
    return;
  }

  const result = await doSignUp(email, password);

  if (result.success) {
    msg.textContent = "Signup successful! Check your email for a code.";
    msg.className = "success";
    // pass email forward to confirm page
    sessionStorage.setItem("pendingEmail", email);
    setTimeout(() => (window.location.href = "/confirm.html"), 1500);
  } else {
    msg.textContent = result.error;
    msg.className = "error";
  }
});
