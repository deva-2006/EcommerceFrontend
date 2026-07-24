import { requireAuth, getCachedUserAttributes } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showToast } from "../components/toast.js";
import { renderFooter } from "../components/footer.js";
import api from "./api.js";

const contentEl = document.getElementById("profileContent");
const msg = document.getElementById("msg");

const skProfile = `
  <div class="section-header" style="margin-top: var(--space-4); margin-bottom: var(--space-4);">
    <div class="skeleton" style="height: 28px; width: 140px; margin-bottom: 8px;"></div>
    <div class="skeleton" style="height: 16px; width: 260px;"></div>
  </div>

  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-bottom: 24px;">
    <div class="skeleton" style="height: 90px; border-radius: var(--radius-lg);"></div>
    <div class="skeleton" style="height: 90px; border-radius: var(--radius-lg);"></div>
  </div>

  <div class="profile-card">
    <div class="profile-header" style="display: flex; align-items: center; gap: 16px; padding: 24px;">
      <div class="skeleton" style="width: 64px; height: 64px; border-radius: 50%;"></div>
      <div style="flex: 1;">
        <div class="skeleton" style="height: 22px; width: 160px; margin-bottom: 8px;"></div>
        <div class="skeleton" style="height: 14px; width: 200px;"></div>
      </div>
    </div>
    <div class="profile-body" style="padding: 24px;">
      <div class="skeleton" style="height: 48px; width: 100%; margin-bottom: 16px; border-radius: var(--radius-sm);"></div>
      <div class="skeleton" style="height: 40px; width: 140px; border-radius: var(--radius-sm);"></div>
    </div>
  </div>
`;

contentEl.innerHTML = skProfile;
contentEl.style.display = "block";

async function init() {
  const authPromise = requireAuth();
  const navbarPromise = renderNavbar("navbar");

  const ordersPromise = api.get("/orders").catch(() => ({ data: [] }));

  await authPromise;
  await navbarPromise;

  const [attrsRes, ordersRes] = await Promise.all([
    getCachedUserAttributes().catch(() => ({ failed: true })),
    ordersPromise
  ]);

  if (attrsRes.failed) {
    contentEl.style.display = "none";
    msg.textContent = "Failed to load profile details.";
  } else {
    contentEl.style.display = "block";
    const email = attrsRes.email || "N/A";
    const initial = email !== "N/A" ? email.charAt(0).toUpperCase() : "?";
    const verified = attrsRes.email_verified === "true";

    const orders = ordersRes.data || [];
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const savedName = localStorage.getItem("user_profile_name") || attrsRes.name || "Customer";

    contentEl.classList.add("content-loaded");
    contentEl.innerHTML = `
      <div class="section-header" style="margin-top: var(--space-4); margin-bottom: var(--space-4);">
        <div>
          <h2 class="section-title">My Profile</h2>
          <p class="section-subtitle">Manage your personal details and account settings</p>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin-bottom: 24px;">
        <div style="background: var(--surface); border: 1px solid var(--border); padding: 20px 16px; border-radius: var(--radius-lg); box-shadow: var(--shadow-xs); text-align: center; overflow: hidden;">
          <div style="font-size: 1.5rem; font-weight: 800; color: var(--accent); letter-spacing:-0.03em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${totalOrders}</div>
          <div style="font-size: 13px; font-weight: 600; color: var(--text-muted); margin-top: 4px;">Total Orders</div>
        </div>
        <div style="background: var(--surface); border: 1px solid var(--border); padding: 20px 16px; border-radius: var(--radius-lg); box-shadow: var(--shadow-xs); text-align: center; overflow: hidden;">
          <div style="font-size: 1.35rem; font-weight: 800; color: var(--accent); letter-spacing:-0.03em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="₹${Math.round(totalSpent).toLocaleString("en-IN")}">₹${Math.round(totalSpent).toLocaleString("en-IN")}</div>
          <div style="font-size: 13px; font-weight: 600; color: var(--text-muted); margin-top: 4px;">Total Spent</div>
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
            <button type="submit" class="btn btn-primary" style="align-self: flex-start;">Save Profile Updates</button>
          </form>

          <div style="border-top: 1px solid var(--border); padding-top: 16px;">
            <div class="profile-row">
              <span class="profile-row-label">User ID</span>
              <span class="profile-row-value" style="font-family:monospace;font-size:13px;word-break:break-all;">${attrsRes.sub || "N/A"}</span>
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
      localStorage.setItem("user_profile_name", newName);
      document.getElementById("dispName").textContent = newName;
      showToast("Profile name updated successfully!", "success");
    });
  }
}

init();
renderFooter();
