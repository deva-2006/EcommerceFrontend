import { requireAuth, getCachedUserAttributes } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";

const contentEl = document.getElementById("profileContent");
const msg = document.getElementById("msg");

const skProfile = `
  <div class="mt-3 mb-3">
    <h2 class="section-title">My Profile</h2>
    <p class="section-subtitle">Your account information</p>
  </div>
  <div class="skeleton-profile-card">
    <div class="skeleton skeleton-profile-avatar"></div>
    <div class="skeleton"></div>
    <div class="skeleton"></div>
    <div class="skeleton"></div>
  </div>
`;

contentEl.innerHTML = skProfile;
contentEl.style.display = "";

const [, , attrsRes] = await Promise.all([
  requireAuth(),
  renderNavbar("navbar"),
  getCachedUserAttributes().catch(() => ({ failed: true }))
]);

if (attrsRes.failed) {
  contentEl.style.display = "none";
  msg.textContent = "Failed to load profile — check console.";
} else {
  const email = attrsRes.email || "N/A";
  const initial = email !== "N/A" ? email.charAt(0).toUpperCase() : "?";
  const verified = attrsRes.email_verified === "true";

  contentEl.innerHTML = `
    <div class="mt-3 mb-3">
      <h2 class="section-title">My Profile</h2>
      <p class="section-subtitle">Your account information</p>
    </div>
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
