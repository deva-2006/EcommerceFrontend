import { requireAuth, getCachedUserAttributes } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showLoader, hideLoader } from "../components/loader.js";

showLoader("loader");

const infoEl = document.getElementById("profileInfo");
const msg = document.getElementById("msg");

const [, , attrsRes] = await Promise.all([
  requireAuth(),
  renderNavbar("navbar"),
  getCachedUserAttributes().catch(() => ({ failed: true }))
]);

hideLoader("loader");

if (attrsRes.failed) {
  msg.textContent = "Failed to load profile — check console.";
} else {
  infoEl.innerHTML = `
    <p><strong>Email:</strong> ${attrsRes.email || "N/A"}</p>
    <p><strong>User ID:</strong> ${attrsRes.sub || "N/A"}</p>
    <p><strong>Email Verified:</strong> ${attrsRes.email_verified === "true" ? "Yes" : "No"}</p>
  `;
}
