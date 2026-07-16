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
  const email = attrsRes.email || "N/A";
  const initial = email !== "N/A" ? email.charAt(0).toUpperCase() : "?";
  const verified = attrsRes.email_verified === "true";

  infoEl.innerHTML = `
    <div class="profile-card">
      <div class="profile-header">
        <div class="profile-avatar">${initial}</div>
        <h2 class="profile-name">${email}</h2>
      </div>
      <div class="profile-body">
        <div class="profile-row">
          <span class="profile-row-label">Email</span>
          <span class="profile-row-value">${email}</span>
        </div>
        <div class="profile-row">
          <span class="profile-row-label">User ID</span>
          <span class="profile-row-value" style="font-family:monospace;font-size:13px;">${attrsRes.sub || "N/A"}</span>
        </div>
        <div class="profile-row">
          <span class="profile-row-label">Email Verified</span>
          <span class="profile-row-value">
            <span class="badge ${verified ? "badge-delivered" : "badge-pending"}">${verified ? "Verified" : "Not Verified"}</span>
          </span>
        </div>
      </div>
    </div>`;
}
