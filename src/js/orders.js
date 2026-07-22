import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showToast } from "../components/toast.js";
import api from "./api.js";

const contentEl = document.getElementById("ordersContent");
const msg = document.getElementById("msg");

const skOrder = `
  <div class="skeleton-order-card">
    <div class="skeleton-order-card-header">
      <div class="skeleton skeleton-title" style="width:40%;"></div>
      <div class="skeleton skeleton-badge"></div>
    </div>
    <div class="skeleton-order-card-body">
      <div class="skeleton skeleton-row"></div>
      <div class="skeleton skeleton-row"></div>
      <div class="skeleton skeleton-btn"></div>
    </div>
  </div>`;
const skOrders = `
  <div class="section-header mt-3" data-reveal>
    <div>
      <h2 class="section-title">My Orders</h2>
      <p class="section-subtitle">Track and manage your orders</p>
    </div>
  </div>
  <div class="orders-list">${skOrder.repeat(3)}</div>
`;

contentEl.innerHTML = skOrders;
contentEl.style.display = "";

let allOrders = [];
let searchInput = null;

await requireAuth();
await renderNavbar("navbar");

try {
  const res = await api.get("/orders");
  allOrders = (res.data || []).filter(Boolean);
  renderOrders(allOrders);
} catch (err) {
  contentEl.innerHTML = `<div class="empty-state"><p class="error">Failed to load orders.</p></div>`;
}

function renderOrderItem(item) {
  return `
    <div class="order-item-row" style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border-light);">
      <div>
        <div style="font-weight:600; font-size: 14px;">${item.productName || item.productId}</div>
        <div style="font-size:12px; color:var(--text-muted)">Qty: ${item.quantity} &times; ₹${item.price}</div>
      </div>
      <div style="font-weight:600;">₹${item.subtotal || (item.quantity * item.price)}</div>
    </div>
  `;
}

function renderOrderCard(o) {
  return `
    <div class="order-card">
      <div class="order-card-header">
        <div>
          <span class="order-id">Order #${o.orderId || ""}</span>
          <span class="order-date" style="margin-left:12px;">${new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
        </div>
        <span class="badge badge-${(o.status || 'PENDING').toLowerCase()}">${o.status}</span>
      </div>
      <div class="order-card-body">
        <div class="order-detail-row">
          <span style="color:var(--text-muted)">Total Amount</span>
          <strong>₹${o.totalAmount}</strong>
        </div>
        <div class="order-detail-row">
          <span style="color:var(--text-muted)">Items</span>
          <span>${(o.items || []).length} item${(o.items || []).length !== 1 ? "s" : ""}</span>
        </div>
        
        <!-- Order Tracking Timeline -->
        <div class="order-timeline" style="display: flex; justify-content: space-between; align-items: center; margin: 16px 0; font-size: 12px; color: var(--text-muted);">
          <div style="text-align: center; color: var(--accent);">
            <div style="width: 12px; height: 12px; border-radius: 50%; background: var(--accent); margin: 0 auto 4px;"></div>
            Placed
          </div>
          <div style="flex: 1; height: 2px; background: ${o.status === 'CONFIRMED' || o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--accent)' : 'var(--border)'}; margin: 0 8px 16px;"></div>
          <div style="text-align: center; color: ${o.status === 'CONFIRMED' || o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--accent)' : 'var(--text-muted)'};">
            <div style="width: 12px; height: 12px; border-radius: 50%; background: ${o.status === 'CONFIRMED' || o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--accent)' : 'var(--border)'}; margin: 0 auto 4px;"></div>
            Confirmed
          </div>
          <div style="flex: 1; height: 2px; background: ${o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--accent)' : 'var(--border)'}; margin: 0 8px 16px;"></div>
          <div style="text-align: center; color: ${o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--accent)' : 'var(--text-muted)'};">
            <div style="width: 12px; height: 12px; border-radius: 50%; background: ${o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--accent)' : 'var(--border)'}; margin: 0 auto 4px;"></div>
            Shipped
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 8px; width: 100%;">
          <div style="display: flex; gap: 8px; width: 100%;">
            <button class="order-items-toggle btn btn-outline" style="flex: 1;" onclick="const el = this.closest('.order-card-body').querySelector('.order-items-list'); el.style.display = el.style.display === 'none' ? 'flex' : 'none';" aria-label="View order items">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              View items
            </button>
            <button class="btn btn-primary reorder-btn" style="flex: 1;" data-order-id="${o.orderId}" aria-label="Reorder these items">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px;"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              Reorder
            </button>
          </div>
          <div class="order-items-list" style="display:none; width: 100%; margin-top: 4px;">
            ${(o.items || []).map((i) => renderOrderItem(i)).join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderOrders(orders) {
  if (!orders.length) {
    contentEl.innerHTML = `
      <div class="section-header" data-reveal>
        <div>
          <h2 class="section-title">My Orders</h2>
          <p class="section-subtitle">Track and manage your orders</p>
        </div>
      </div>
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        </div>
        <h3 class="empty-state-title">No orders yet</h3>
        <p class="empty-state-desc">You haven't placed any orders. Start shopping today!</p>
        <a href="/home.html" class="btn btn-primary" style="margin-top:8px;">Browse Products</a>
      </div>`;
    return;
  }

  const listHtml = orders.map((o) => renderOrderCard(o)).join("");

  contentEl.innerHTML = `
    <div class="section-header" data-reveal>
      <div>
        <h2 class="section-title">My Orders</h2>
        <p class="section-subtitle">Track and manage your orders</p>
      </div>
    </div>
    <input id="searchInput" class="form-input" placeholder="Search by order ID or status..." style="margin-bottom:16px;" aria-label="Search orders" />
    <div class="orders-list">${listHtml}</div>
  `;
  wireSearch();
  attachReorderListeners();
}

function wireSearch() {
  searchInput = document.getElementById("searchInput");
  if (!searchInput) return;
  searchInput.addEventListener("input", () => {
    const filtered = filterOrders(searchInput.value);
    const listEl = contentEl.querySelector(".orders-list");
    if (!listEl) return;
    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <p style="color:var(--text-muted);padding:20px 0;">No matching orders found.</p>
        </div>`;
    } else {
      listEl.innerHTML = filtered.map((o) => renderOrderCard(o)).join("");
      attachReorderListeners();
    }
  });
}

function attachReorderListeners() {
  document.querySelectorAll('.reorder-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const orderId = e.currentTarget.dataset.orderId;
      const order = allOrders.find(o => o.orderId === orderId);
      if (!order) return;
      e.currentTarget.disabled = true;
      e.currentTarget.textContent = "Adding...";
      try {
        for (const item of order.items) {
          await api.post('/cart', { productId: item.productId, quantity: item.quantity });
        }
        showToast("Items added to cart!", "success");
        setTimeout(() => { window.location.href = '/cart.html'; }, 500);
      } catch (err) {
        showToast("Failed to reorder items", "error");
        e.currentTarget.disabled = false;
        e.currentTarget.textContent = "Reorder";
      }
    });
  });
}

function filterOrders(query) {
  const q = query.toLowerCase().trim();
  if (!q) return allOrders;
  return allOrders.filter(
    (o) =>
      (o.orderId || "").toLowerCase().includes(q) ||
      (o.status || "").toLowerCase().includes(q)
  );
}
