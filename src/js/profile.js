import { requireAuth, getCachedUserAttributes } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showToast } from "../components/toast.js";
import { renderFooter } from "../components/footer.js";
import api from "./api.js";

const contentEl = document.getElementById("profileContent");
const msg = document.getElementById("msg");

async function init() {
  await requireAuth();
  await renderNavbar("navbar");

  const [attrsRes, ordersRes] = await Promise.all([
    getCachedUserAttributes().catch(() => ({ failed: true })),
    api.get("/orders").catch(() => ({ data: [] }))
  ]);

  if (attrsRes.failed) {
    contentEl.style.display = "none";
    msg.textContent = "Failed to load profile — check console.";
  } else {
    const email = attrsRes.email || "N/A";
    const initial = email !== "N/A" ? email.charAt(0).toUpperCase() : "?";
    const verified = attrsRes.email_verified === "true";

    const orders = ordersRes.data || [];
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const savedName = localStorage.getItem("user_profile_name") || attrsRes.name || "Customer";
    const savedPhone = localStorage.getItem("user_profile_phone") || attrsRes.phone_number || "+1 555-0192";

    contentEl.innerHTML = `
      <div class="mt-3 mb-3">
        <h2 class="section-title">My Profile</h2>
        <p class="section-subtitle">Manage your account information and preferences</p>
      </div>

      <div style="display: flex; gap: 16px; margin-bottom: 24px;">
        <div style="flex: 1; background: var(--surface); border: 1px solid var(--border); padding: 16px; border-radius: var(--radius-md); box-shadow: var(--shadow-sm); text-align: center;">
          <div style="font-size: 24px; font-weight: 700; color: var(--accent);">${totalOrders}</div>
          <div style="font-size: 13px; color: var(--text-muted);">Total Orders</div>
        </div>
        <div style="flex: 1; background: var(--surface); border: 1px solid var(--border); padding: 16px; border-radius: var(--radius-md); box-shadow: var(--shadow-sm); text-align: center;">
          <div style="font-size: 24px; font-weight: 700; color: var(--accent);">₹${totalSpent.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</div>
          <div style="font-size: 13px; color: var(--text-muted);">Total Spent</div>
        </div>
      </div>

      <div class="profile-card">
        <div class="profile-header">
          <div class="profile-avatar">${initial}</div>
          <div>
            <h2 class="profile-name" id="dispName">${savedName}</h2>
            <p style="color: var(--text-muted); font-size: 14px;">${email}</p>
          </div>
        </div>
        
        <div class="profile-body">
          <form id="profileEditForm" style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 24px;">
            <div class="form-group">
              <label class="form-label" for="editName">Full Name</label>
              <input type="text" id="editName" class="form-input" value="${savedName}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="editPhone">Phone Number</label>
              <input type="tel" id="editPhone" class="form-input" value="${savedPhone}" required />
            </div>
            <button type="submit" class="btn btn-primary" style="align-self: flex-start;">Save Profile Updates</button>
          </form>

          <div style="border-top: 1px solid var(--border); padding-top: 16px;">
            <div class="profile-row">
              <span class="profile-row-label">User ID</span>
              <span class="profile-row-value" style="font-family:monospace;font-size:13px;">${attrsRes.sub || "N/A"}</span>
            </div>
            <div class="profile-row">
              <span class="profile-row-label">Email Verified</span>
              <span class="profile-row-value">
                <span class="badge ${verified ? "badge-confirmed" : "badge-pending"}">
                  ${verified ? "Verified" : "Unverified"}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>`;

    document.getElementById("profileEditForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const newName = document.getElementById("editName").value.trim();
      const newPhone = document.getElementById("editPhone").value.trim();
      localStorage.setItem("user_profile_name", newName);
      localStorage.setItem("user_profile_phone", newPhone);
      document.getElementById("dispName").textContent = newName;
      showToast("Profile details updated successfully!", "success");
    });
  }
}

init();
renderFooter();
