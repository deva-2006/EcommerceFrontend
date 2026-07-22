import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import api, { getProductsCached } from "./api.js";

const contentEl = document.getElementById("ordersContent");
const msg = document.getElementById("msg");

let allOrders = [];
let searchInput = null;
let productImageMap = null;

const skStat = `<div class="skeleton skeleton-order-stat"></div>`;
const skOrder = `<div class="skeleton skeleton-order-card"></div>`;
const skOrders = `
  <div class="skeleton-order-stats">${skStat.repeat(3)}</div>
  <div class="skeleton-order-list">${skOrder.repeat(3)}</div>
`;

contentEl.innerHTML = skOrders;
contentEl.style.display = "";

async function buildProductImageMap() {
  if (productImageMap) return productImageMap;
  try {
    const res = await getProductsCached();
    const products = (res.data || []).filter(Boolean);
    const map = new Map();
    for (const p of products) {
      if (p.productId && p.imageUrl) map.set(p.productId, p.imageUrl);
    }
    productImageMap = map;
  } catch (e) {
    productImageMap = new Map();
  }
  return productImageMap;
}

function resolveImageUrl(productId) {
  if (productImageMap && productId) return productImageMap.get(productId) || "/placeholder.svg";
  return "/placeholder.svg";
}

function renderOrderItem(i) {
  const img = resolveImageUrl(i.productId);
  return `
    <div class="order-item-row">
      <div class="order-item-left">
        <a href="/product.html?id=${i.productId}" class="order-item-img-link">
          <img src="${img}" alt="${i.productName}" class="order-item-img" onerror="this.src='/placeholder.svg'" />
        </a>
        <div class="order-item-details">
          <a href="/product.html?id=${i.productId}" class="order-item-name">${i.productName}</a>
          <span class="order-item-qty">× ${i.quantity}</span>
        </div>
      </div>
      <span class="order-item-price">₹${i.price}</span>
    </div>`;
}

function renderOrders(orders) {
  if (orders.length === 0) {
    contentEl.innerHTML = `
      <div class="section-header" data-reveal>
        <div>
          <h2 class="section-title">My Orders</h2>
          <p class="section-subtitle">Track and manage your orders</p>
        </div>
      </div>
      <input id="searchInput" class="form-input" placeholder="Search by order ID or status..." style="margin-bottom:16px;" />
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <h3 class="empty-state-title">No orders yet</h3>
        <p class="empty-state-desc">When you place an order, it will appear here.</p>
        <a href="/home.html" class="btn btn-primary">Start Shopping</a>
      </div>`;
    wireSearch();
    return;
  }

  const listHtml = orders
    .map(
      (o) => `
      <div class="order-card">
        <div class="order-card-header">
          <div>
            <span class="order-id">Order #${o.orderId || ""}</span>
            <span class="order-date" style="margin-left:12px;">${new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
          </div>
          <span class="badge badge-${o.status.toLowerCase()}">${o.status}</span>
        </div>
        <div class="order-card-body">
          <div class="order-detail-row">
            <span style="color:var(--text-muted)">Total Amount</span>
            <strong>₹${o.totalAmount}</strong>
          </div>
          <div class="order-detail-row">
            <span style="color:var(--text-muted)">Items</span>
            <span>${o.items.length} item${o.items.length !== 1 ? "s" : ""}</span>
          </div>
          <div class="order-timeline" style="display: flex; justify-content: space-between; align-items: center; margin: 16px 0; font-size: 12px; color: var(--text-muted);">
            <div style="text-align: center; color: var(--primary-color);">
              <div style="width: 12px; height: 12px; border-radius: 50%; background: var(--primary-color); margin: 0 auto 4px;"></div>
              Placed
            </div>
            <div style="flex: 1; height: 2px; background: ${o.status === 'CONFIRMED' || o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--primary-color)' : '#e2e8f0'}; margin: 0 8px 16px;"></div>
            <div style="text-align: center; color: ${o.status === 'CONFIRMED' || o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--primary-color)' : 'var(--text-muted)'};">
              <div style="width: 12px; height: 12px; border-radius: 50%; background: ${o.status === 'CONFIRMED' || o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--primary-color)' : '#e2e8f0'}; margin: 0 auto 4px;"></div>
              Confirmed
            </div>
            <div style="flex: 1; height: 2px; background: ${o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--primary-color)' : '#e2e8f0'}; margin: 0 8px 16px;"></div>
            <div style="text-align: center; color: ${o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--primary-color)' : 'var(--text-muted)'};">
              <div style="width: 12px; height: 12px; border-radius: 50%; background: ${o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--primary-color)' : '#e2e8f0'}; margin: 0 auto 4px;"></div>
              Shipped
            </div>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="order-items-toggle btn btn-outline" style="flex: 1;" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              View items
            </button>
            <div class="order-items-list" style="display:none; flex-basis: 100%;">
              ${o.items.map((i) => renderOrderItem(i)).join("")}
            </div>
            <button class="btn btn-primary reorder-btn" style="flex: 1;" data-order-id="${o.orderId}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px;"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              Reorder
            </button>
          </div>
        </div>
      </div>`
    )
    .join("");

  contentEl.innerHTML = `
    <div class="section-header" data-reveal>
      <div>
        <h2 class="section-title">My Orders</h2>
        <p class="section-subtitle">Track and manage your orders</p>
      </div>
    </div>
    <input id="searchInput" class="form-input" placeholder="Search by order ID or status..." style="margin-bottom:16px;" />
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
      listEl.innerHTML = filtered
        .map(
          (o) => `
          <div class="order-card">
            <div class="order-card-header">
              <div>
                <span class="order-id">Order #${o.orderId || ""}</span>
                <span class="order-date" style="margin-left:12px;">${new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
              </div>
              <span class="badge badge-${o.status.toLowerCase()}">${o.status}</span>
            </div>
            <div class="order-card-body">
              <div class="order-detail-row">
                <span style="color:var(--text-muted)">Total Amount</span>
                <strong>₹${o.totalAmount}</strong>
              </div>
              <div class="order-detail-row">
                <span style="color:var(--text-muted)">Items</span>
                <span>${o.items.length} item${o.items.length !== 1 ? "s" : ""}</span>
              </div>
              <div class="order-timeline" style="display: flex; justify-content: space-between; align-items: center; margin: 16px 0; font-size: 12px; color: var(--text-muted);">
                <div style="text-align: center; color: var(--primary-color);">
                  <div style="width: 12px; height: 12px; border-radius: 50%; background: var(--primary-color); margin: 0 auto 4px;"></div>
                  Placed
                </div>
                <div style="flex: 1; height: 2px; background: ${o.status === 'CONFIRMED' || o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--primary-color)' : '#e2e8f0'}; margin: 0 8px 16px;"></div>
                <div style="text-align: center; color: ${o.status === 'CONFIRMED' || o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--primary-color)' : 'var(--text-muted)'};">
                  <div style="width: 12px; height: 12px; border-radius: 50%; background: ${o.status === 'CONFIRMED' || o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--primary-color)' : '#e2e8f0'}; margin: 0 auto 4px;"></div>
                  Confirmed
                </div>
                <div style="flex: 1; height: 2px; background: ${o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--primary-color)' : '#e2e8f0'}; margin: 0 8px 16px;"></div>
                <div style="text-align: center; color: ${o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--primary-color)' : 'var(--text-muted)'};">
                  <div style="width: 12px; height: 12px; border-radius: 50%; background: ${o.status === 'SHIPPED' || o.status === 'DELIVERED' ? 'var(--primary-color)' : '#e2e8f0'}; margin: 0 auto 4px;"></div>
                  Shipped
                </div>
              </div>
              <div style="display: flex; gap: 8px;">
                <button class="order-items-toggle btn btn-outline" style="flex: 1;" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                  View items
                </button>
                <div class="order-items-list" style="display:none; flex-basis: 100%;">
                  ${o.items.map((i) => renderOrderItem(i)).join("")}
                </div>
                <button class="btn btn-primary reorder-btn" style="flex: 1;" data-order-id="${o.orderId}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px;"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                  Reorder
                </button>
              </div>
            </div>
          </div>`
        )
        .join("");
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
        window.location.href = '/cart.html';
      } catch (err) {
        alert("Failed to reorder items");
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

const [, , ordersRes] = await Promise.all([
  requireAuth(),
  renderNavbar("navbar"),
  api.get("/orders").catch((err) => err)
]);

await buildProductImageMap();

if (ordersRes instanceof Error || ordersRes?.isAxiosError) {
  if (ordersRes.response?.status === 404) {
    allOrders = [];
    renderOrders([]);
  } else {
    contentEl.style.display = "none";
    msg.textContent = "Failed to load orders — check console.";
  }
} else {
  allOrders = (ordersRes.data || []).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  renderOrders(allOrders);
}
