import { requireAuth, getCachedUserAttributes, doSignOut, doChangePassword } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showToast } from "../components/toast.js";
import { renderFooter } from "../components/footer.js";
import api from "./api.js";

const contentEl = document.getElementById("profileContent");
const msg = document.getElementById("msg");

// Skeleton loader
const skProfile = `
  <div class="profile-layout">
    <div class="profile-sidebar">
      <div class="skeleton" style="height: 180px; border-radius: var(--radius-lg);"></div>
      <div class="skeleton" style="height: 220px; border-radius: var(--radius-lg);"></div>
    </div>
    <div>
      <div class="skeleton" style="height: 280px; border-radius: var(--radius-lg); margin-bottom: 24px;"></div>
      <div class="skeleton" style="height: 120px; border-radius: var(--radius-lg);"></div>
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
    return;
  }

  contentEl.style.display = "block";
  const email = attrsRes.email || "N/A";
  const savedName = localStorage.getItem("user_profile_name") || attrsRes.name || (email !== "N/A" ? email.split("@")[0] : "User");
  const savedPhone = localStorage.getItem("user_profile_phone") || attrsRes.phone_number || "";
  const initial = savedName.slice(0, 2).toUpperCase();

  const orders = ordersRes.data || [];

  // Render initial Profile Layout Structure
  contentEl.classList.add("content-loaded");
  contentEl.innerHTML = `
    <div class="profile-layout">
      <!-- Left Sidebar -->
      <aside class="profile-sidebar">
        <!-- User Card -->
        <div class="profile-user-card">
          <button class="avatar-edit-icon" id="editAvatarBtn" title="Edit Profile Details">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>
          <div class="profile-avatar-large" id="sidebarAvatar">${initial}</div>
          <h3 class="profile-user-name" id="sidebarName">${savedName}</h3>
          <p class="profile-user-email" id="sidebarEmail">${email}</p>
        </div>

        <!-- Navigation Menu -->
        <nav class="profile-nav-card">
          <button class="profile-nav-btn active" data-tab="overview">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            <span>Profile Overview</span>
          </button>
          <button class="profile-nav-btn" data-tab="orders">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
            <span>My Orders</span>
          </button>
          <button class="profile-nav-btn" data-tab="wishlist">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            <span>Wishlist</span>
          </button>
          <button class="profile-nav-btn" data-tab="settings">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
            <span>Settings</span>
          </button>
          <button class="profile-nav-btn logout-btn" id="logoutBtn">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            <span>Log out</span>
          </button>
        </nav>
      </aside>

      <!-- Main Content Area -->
      <main class="profile-main">
        <!-- TAB 1: Profile Overview -->
        <div class="tab-pane active" id="tab-overview">
          <!-- Recent Orders Card -->
          <div class="profile-content-card">
            <div class="profile-header-iconic" style="justify-content: space-between;">
              <div style="display:flex; align-items:center; gap:14px;">
                <div class="icon-badge icon-badge-cyan">
                  <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                </div>
                <h3 class="profile-card-title" style="margin:0;">Recent Orders</h3>
              </div>
              <button class="btn btn-ghost" id="viewAllOrdersLink" style="color: #06b6d4; font-weight: 600; font-size: 14px;">View all</button>
            </div>

            <div id="overviewOrdersContainer" style="margin-top: 16px;">
              ${renderOverviewOrders(orders)}
            </div>
          </div>

          <!-- Bottom Quick Action Cards -->
          <div class="profile-quick-grid">
            <div class="profile-quick-card" id="quickWishlistCard">
              <div class="quick-icon-pink">
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
              </div>
              <div>
                <h4 style="font-size: 15px; font-weight: 700; margin:0 0 2px 0;">My Wishlist</h4>
                <p style="font-size: 13px; color: var(--text-muted); margin:0;">View saved items</p>
              </div>
            </div>

            <div class="profile-quick-card" id="quickSettingsCard">
              <div class="quick-icon-cyan">
                <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
              </div>
              <div>
                <h4 style="font-size: 15px; font-weight: 700; margin:0 0 2px 0;">Account Settings</h4>
                <p style="font-size: 13px; color: var(--text-muted); margin:0;">Manage your password & details</p>
              </div>
            </div>
          </div>
        </div>

        <!-- TAB 2: My Orders -->
        <div class="tab-pane" id="tab-orders" style="display:none;">
          <div class="profile-content-card">
            <h3 class="profile-card-title">My Orders History</h3>
            <p class="profile-card-subtitle" style="margin-bottom: 20px;">Track your past orders and status</p>
            <div id="fullOrdersList">
              ${renderFullOrders(orders)}
            </div>
          </div>
        </div>

        <!-- TAB 3: Wishlist -->
        <div class="tab-pane" id="tab-wishlist" style="display:none;">
          <div class="profile-content-card">
            <h3 class="profile-card-title">My Saved Wishlist</h3>
            <p class="profile-card-subtitle" style="margin-bottom: 20px;">Items you saved for later</p>
            <div id="wishlistItemsContainer">
              ${renderWishlistItems()}
            </div>
          </div>
        </div>

        <!-- TAB 4: Settings -->
        <div class="tab-pane" id="tab-settings" style="display:none;">
          <!-- 1. Profile Information Card -->
          <div class="profile-content-card">
            <div class="profile-header-iconic">
              <div class="icon-badge icon-badge-cyan">
                <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </div>
              <div>
                <h3 class="profile-card-title">Profile Information</h3>
                <p class="profile-card-subtitle">Update your account details.</p>
              </div>
            </div>

            <div class="profile-divider"></div>

            <form id="profileInfoForm" style="display:flex; flex-direction:column; gap:20px;">
              <div class="form-grid-2">
                <div class="form-group">
                  <label class="form-label" for="profileFullName">Full Name</label>
                  <input type="text" id="profileFullName" class="form-input" value="${savedName}" required />
                </div>
                <div class="form-group">
                  <label class="form-label" for="profileEmail">Email Address</label>
                  <input type="email" id="profileEmail" class="form-input" value="${email}" readonly style="opacity: 0.7; cursor: not-allowed;" />
                  <span class="field-caption">
                    <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                    Email cannot be changed
                  </span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="profilePhone">Phone Number</label>
                <input type="tel" id="profilePhone" class="form-input" placeholder="+1234567890" value="${savedPhone}" />
              </div>

              <div style="display:flex; justify-content:flex-end; margin-top:8px;">
                <button type="submit" class="btn btn-cyan">
                  <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>

          <!-- 2. Change Password Card -->
          <div class="profile-content-card">
            <div class="profile-header-iconic">
              <div class="icon-badge icon-badge-danger">
                <svg width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </div>
              <div>
                <h3 class="profile-card-title">Change Password</h3>
                <p class="profile-card-subtitle">Ensure your account is using a long, random password to stay secure.</p>
              </div>
            </div>

            <div class="profile-divider"></div>

            <form id="changePasswordForm" style="display:flex; flex-direction:column; gap:16px;">
              <div class="form-group">
                <label class="form-label" for="currentPassword">Current Password</label>
                <input type="password" id="currentPassword" class="form-input" placeholder="••••••••" required />
              </div>

              <div class="form-group">
                <label class="form-label" for="newPassword">New Password</label>
                <input type="password" id="newPassword" class="form-input" placeholder="••••••••" required minlength="8" />
              </div>

              <div class="form-group">
                <label class="form-label" for="confirmNewPassword">Confirm New Password</label>
                <input type="password" id="confirmNewPassword" class="form-input" placeholder="••••••••" required minlength="8" />
              </div>

              <div style="display:flex; justify-content:flex-end; margin-top:8px;">
                <button type="submit" class="btn btn-cyan" id="updatePasswordBtn">
                  <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                  <span>Update Password</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  `;

  // Bind Event Listeners
  bindEvents();
}

function renderOverviewOrders(orders) {
  if (!orders || orders.length === 0) {
    return `
      <div class="recent-orders-empty">
        <div class="recent-orders-empty-icon">
          <svg width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
        </div>
        <h4 style="font-size: 16px; font-weight: 700; margin:0 0 4px 0;">No recent orders</h4>
        <p style="font-size: 13px; color: var(--text-muted); margin:0 0 20px 0;">You haven't placed any orders yet.</p>
        <a href="/home.html" class="btn btn-cyan" style="text-decoration:none;">Start Shopping</a>
      </div>
    `;
  }

  const recent = orders.slice(0, 3);
  return `
    <div style="display:flex; flex-direction:column; gap:12px;">
      ${recent.map(o => `
        <div style="background: var(--surface-hover); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <div style="font-weight: 700; font-size: 14px;">Order #${o.orderId.substring(0, 8)}</div>
            <div style="font-size: 12px; color: var(--text-muted);">${o.createdAt ? new Date(o.createdAt).toLocaleDateString() : 'Recent'} • ${o.items?.length || 0} item(s)</div>
          </div>
          <div style="display:flex; align-items:center; gap:12px;">
            <span class="badge ${o.status === 'COMPLETED' || o.status === 'PAID' ? 'badge-confirmed' : 'badge-pending'}">${o.status}</span>
            <span style="font-weight:700; font-size:15px; color: var(--accent);">₹${Math.round(o.totalAmount || 0).toLocaleString("en-IN")}</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderFullOrders(orders) {
  if (!orders || orders.length === 0) {
    return `<p style="color:var(--text-muted);">No orders found.</p>`;
  }
  return `
    <div style="display:flex; flex-direction:column; gap:16px;">
      ${orders.map(o => `
        <div style="background: var(--surface-hover); border: 1px solid var(--border); border-radius: var(--radius); padding: 20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
            <div>
              <span style="font-weight:700; font-size:15px;">Order ID: ${o.orderId}</span>
              <div style="font-size:12px; color:var(--text-muted);">${o.createdAt ? new Date(o.createdAt).toLocaleString() : ''}</div>
            </div>
            <span class="badge ${o.status === 'COMPLETED' || o.status === 'PAID' ? 'badge-confirmed' : 'badge-pending'}">${o.status}</span>
          </div>
          <div style="border-top:1px solid var(--border); padding-top:12px; display:flex; justify-content:space-between; align-items:center;">
            <div style="font-size:13px; color:var(--text-secondary);">${o.items?.length || 0} product(s)</div>
            <div style="font-size:16px; font-weight:800; color:var(--accent);">₹${Math.round(o.totalAmount || 0).toLocaleString("en-IN")}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderWishlistItems() {
  const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
  if (wishlist.length === 0) {
    return `<p style="color:var(--text-muted);">Your wishlist is empty.</p>`;
  }
  return `
    <div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap:16px;">
      ${wishlist.map(item => `
        <div style="background:var(--surface-hover); border:1px solid var(--border); border-radius:var(--radius); padding:16px; text-align:center;">
          <div style="font-weight:700; font-size:14px; margin-bottom:6px;">${item.name || 'Saved Product'}</div>
          <div style="color:var(--accent); font-weight:800; margin-bottom:12px;">₹${item.price || 0}</div>
          <a href="/product.html?id=${item.id}" class="btn btn-cyan" style="font-size:12px; padding:6px 12px; text-decoration:none;">View Details</a>
        </div>
      `).join('')}
    </div>
  `;
}

function bindEvents() {
  // Tab switching
  const navBtns = document.querySelectorAll(".profile-nav-btn[data-tab]");
  const tabPanes = {
    overview: document.getElementById("tab-overview"),
    orders: document.getElementById("tab-orders"),
    wishlist: document.getElementById("tab-wishlist"),
    settings: document.getElementById("tab-settings")
  };

  function switchTab(tabName) {
    navBtns.forEach(btn => {
      if (btn.getAttribute("data-tab") === tabName) btn.classList.add("active");
      else btn.classList.remove("active");
    });
    Object.keys(tabPanes).forEach(key => {
      if (key === tabName) {
        tabPanes[key].style.display = "block";
      } else {
        tabPanes[key].style.display = "none";
      }
    });
  }

  navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-tab");
      switchTab(tab);
    });
  });

  // Quick Action Cards
  document.getElementById("quickWishlistCard")?.addEventListener("click", () => switchTab("wishlist"));
  document.getElementById("quickSettingsCard")?.addEventListener("click", () => switchTab("settings"));
  document.getElementById("editAvatarBtn")?.addEventListener("click", () => switchTab("settings"));
  document.getElementById("viewAllOrdersLink")?.addEventListener("click", () => switchTab("orders"));

  // Logout button
  document.getElementById("logoutBtn")?.addEventListener("click", async () => {
    await doSignOut();
    showToast("Logged out successfully", "info");
    setTimeout(() => { window.location.href = "/login.html"; }, 500);
  });

  // Profile Information Form Submit
  const profileForm = document.getElementById("profileInfoForm");
  if (profileForm) {
    profileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const newName = document.getElementById("profileFullName").value.trim();
      const newPhone = document.getElementById("profilePhone").value.trim();

      if (newName) {
        localStorage.setItem("user_profile_name", newName);
        document.getElementById("sidebarName").textContent = newName;
        document.getElementById("sidebarAvatar").textContent = newName.slice(0, 2).toUpperCase();
      }
      if (newPhone) {
        localStorage.setItem("user_profile_phone", newPhone);
      }

      showToast("Profile information saved successfully!", "success");
    });
  }

  // Change Password Form Submit
  const passwordForm = document.getElementById("changePasswordForm");
  if (passwordForm) {
    passwordForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const currPass = document.getElementById("currentPassword").value;
      const newPass = document.getElementById("newPassword").value;
      const confirmPass = document.getElementById("confirmNewPassword").value;

      if (newPass !== confirmPass) {
        showToast("New passwords do not match!", "error");
        return;
      }

      if (newPass.length < 8) {
        showToast("Password must be at least 8 characters long.", "error");
        return;
      }

      const updateBtn = document.getElementById("updatePasswordBtn");
      updateBtn.disabled = true;
      updateBtn.innerHTML = `<span>Updating...</span>`;

      const res = await doChangePassword(currPass, newPass);

      updateBtn.disabled = false;
      updateBtn.innerHTML = `
        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
        <span>Update Password</span>
      `;

      if (res.success) {
        showToast("Password changed successfully!", "success");
        passwordForm.reset();
      } else {
        showToast(res.error || "Failed to change password.", "error");
      }
    });
  }
}

init();
renderFooter();
