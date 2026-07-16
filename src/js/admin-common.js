import { requireAdmin, doSignOut } from "./auth.js";
import { hideLoader } from "../components/loader.js";

// Render nav immediately — it's static, no need to wait on the admin check
const navEl = document.getElementById("navbar");
if (navEl) {
  navEl.innerHTML = `
    <nav>
      <a href="/admin/dashboard.html">Dashboard</a> |
      <a href="/admin/products.html">Products</a> |
      <a href="/admin/inventory.html">Inventory</a> |
      <a href="/admin/orders.html">Orders</a> |
      <button id="adminLogoutBtn">Log Out</button>
    </nav>`;
  document.getElementById("adminLogoutBtn").addEventListener("click", async () => {
    await doSignOut();
    window.location.href = "/login.html";
  });
}

// Guard runs in the background — redirects away if not an admin.
// Page-specific data fetches (in admin-products.js etc.) run concurrently
// with this rather than waiting for it, since API calls carry their own
// auth token via the interceptor regardless.
requireAdmin().then((ok) => {
  if (ok) hideLoader("loader");
});
