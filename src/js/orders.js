import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showToast } from "../components/toast.js";
import { renderFooter } from "../components/footer.js";
import api from "./api.js";
import { PDFDocument, rgb, StandardFonts, degrees } from "pdf-lib";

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
  allOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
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
          <div style="display: flex; gap: 8px; width: 100%; flex-wrap: wrap;">
            <button class="order-items-toggle btn btn-outline" style="flex: 1; min-width: 110px;" onclick="const el = this.closest('.order-card-body').querySelector('.order-items-list'); el.style.display = el.style.display === 'none' ? 'flex' : 'none';" aria-label="View order items">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              View items
            </button>
            <button class="btn btn-outline download-receipt-btn" style="flex: 1; min-width: 110px;" data-order-id="${o.orderId || o.id}" aria-label="Download Tax Invoice">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Invoice
            </button>
            <button class="btn btn-primary reorder-btn" style="flex: 1; min-width: 110px;" data-order-id="${o.orderId || o.id}" aria-label="Reorder these items">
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
  attachReceiptListeners();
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
      attachReceiptListeners();
    }
  });
}

function attachReceiptListeners() {
  document.querySelectorAll('.download-receipt-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const orderId = e.currentTarget.dataset.orderId;
      const order = allOrders.find(o => (o.orderId || o.id) === orderId);
      if (!order) return;
      showToast(`Generating Tax Invoice for Order #${orderId}...`, "info");
      downloadReceipt(order);
    });
  });
}

function attachReorderListeners() {
  document.querySelectorAll('.reorder-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const orderId = e.currentTarget.dataset.orderId;
      const order = allOrders.find(o => (o.orderId || o.id) === orderId);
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

async function loadHtml2Pdf() {
  if (window.html2pdf) return window.html2pdf;
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
    s.onload = () => resolve(window.html2pdf);
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

async function downloadReceipt(order) {
  const orderId = order.orderId || order.id || 'N/A';
  const shortId = orderId.length > 8 ? orderId.slice(-8).toUpperCase() : orderId.toUpperCase();
  const orderDate = new Date(order.createdAt || Date.now()).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const fullDate = new Date(order.createdAt || Date.now()).toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" });
  const total = Number(order.totalAmount || 0);
  const subtotal = Math.round(total / 1.18);
  const gst = total - subtotal;
  const items = order.items || [];
  const itemCount = items.length;

  const invoiceContainer = document.createElement("div");
  invoiceContainer.style.position = "fixed";
  invoiceContainer.style.left = "-9999px";
  invoiceContainer.style.top = "-9999px";
  invoiceContainer.style.width = "800px";
  invoiceContainer.style.background = "#ffffff";

  invoiceContainer.innerHTML = `
    <div style="width: 800px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif; color: #0f172a; overflow: hidden; box-sizing: border-box;">
      <div style="background: linear-gradient(135deg, #4f46e5 0%, #4338ca 100%); color: #ffffff; padding: 32px; display: flex; justify-content: space-between; align-items: flex-start;">
        <div>
          <div style="font-size: 28px; font-weight: 800; letter-spacing: -0.03em; color: #ffffff; line-height: 1.1;">ShopVibe</div>
          <div style="font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #c7d2fe; margin-top: 6px;">PREMIUM SHOPPING EXPERIENCE</div>
          <div style="font-size: 12px; color: #e0e7ff; margin-top: 10px; line-height: 1.4;">
            deva.s.professional@gmail.com<br/>
            +91 93630 90510
          </div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 22px; font-weight: 800; letter-spacing: 0.04em; color: #ffffff; text-transform: uppercase;">TAX INVOICE</div>
          <div style="font-size: 13px; font-weight: 600; color: #c7d2fe; margin-top: 4px;">INV-${shortId}</div>
          <div style="font-size: 12px; color: #e0e7ff; margin-top: 2px;">Date: ${orderDate}</div>
          <div style="font-size: 12px; color: #e0e7ff;">${itemCount} item${itemCount !== 1 ? "s" : ""}</div>
        </div>
      </div>

      <div style="padding: 32px;">
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 32px;">
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px;">
            <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #64748b; margin-bottom: 8px;">Billed To</div>
            <div style="font-size: 13px; color: #1e293b; line-height: 1.5;">
              <strong>Customer Order</strong><br/>
              ${order.shippingAddress || "Standard Shipping Address"}
            </div>
          </div>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px;">
            <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #64748b; margin-bottom: 8px;">Order Details</div>
            <div style="font-size: 13px; color: #1e293b; line-height: 1.5;">
              Order ID: <strong>${orderId}</strong><br/>
              Date: <strong>${fullDate}</strong><br/>
              Status: <span style="display: inline-block; padding: 2px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; background: #dcfce7; color: #15803d; text-transform: uppercase;">${order.status || "CONFIRMED"}</span>
            </div>
          </div>
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px;">
            <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #64748b; margin-bottom: 8px;">Payment Information</div>
            <div style="font-size: 13px; color: #1e293b; line-height: 1.5;">
              Method: <strong>${order.paymentMethod || "Online"}</strong><br/>
              Status: <strong style="color: #15803d;">PAID</strong><br/>
              Amount: <strong style="color: #4f46e5;">₹${total.toLocaleString("en-IN")}</strong>
            </div>
          </div>
        </div>

        <div style="border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; margin-bottom: 24px;">
          <table style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr style="background: #f1f5f9;">
                <th style="text-align: left; padding: 12px 16px; font-size: 11px; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #e2e8f0;">Product Details</th>
                <th style="text-align: right; padding: 12px 16px; font-size: 11px; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #e2e8f0;">Price</th>
                <th style="text-align: center; padding: 12px 16px; font-size: 11px; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #e2e8f0;">Qty</th>
                <th style="text-align: right; padding: 12px 16px; font-size: 11px; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #e2e8f0;">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(item => `
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 16px; font-size: 13px; color: #334155;">
                    <div style="font-size: 14px; font-weight: 700; color: #0f172a;">${item.productName || item.productId || "Product"}</div>
                    <div style="font-size: 11px; color: #94a3b8; margin-top: 2px;">SKU: ${item.productId || "-"}</div>
                  </td>
                  <td style="text-align: right; padding: 16px; font-size: 13px; color: #334155;">₹${Number(item.price).toLocaleString("en-IN")}</td>
                  <td style="text-align: center; padding: 16px; font-size: 13px; color: #334155;"><strong>${item.quantity}</strong></td>
                  <td style="text-align: right; padding: 16px; font-size: 13px; color: #334155;"><strong>₹${Number(item.subtotal || (item.quantity * item.price)).toLocaleString("en-IN")}</strong></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div style="display: flex; justify-content: flex-end; margin-bottom: 32px;">
          <div style="width: 320px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: #475569; margin-bottom: 10px;">
              <span>Subtotal (${itemCount} item${itemCount !== 1 ? "s" : ""})</span>
              <span>₹${subtotal.toLocaleString("en-IN")}</span>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: #475569; margin-bottom: 10px;">
              <span>GST (18% Included)</span>
              <span>₹${gst.toLocaleString("en-IN")}</span>
            </div>
            <div style="height: 1px; background: #cbd5e1; margin: 12px 0;"></div>
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 16px; font-weight: 800; color: #0f172a;">
              <span>GRAND TOTAL</span>
              <span style="font-size: 20px; font-weight: 800; color: #4f46e5;">₹${total.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; padding-top: 24px; border-top: 1px solid #e2e8f0; margin-bottom: 24px;">
          <div>
            <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #64748b; margin-bottom: 8px;">Terms & Conditions</div>
            <ul style="font-size: 12px; color: #64748b; list-style: none; padding: 0;">
              <li style="margin-bottom: 4px;">1. This is a computer-generated invoice requiring no signature.</li>
              <li style="margin-bottom: 4px;">2. Prices are inclusive of all applicable taxes.</li>
              <li style="margin-bottom: 4px;">3. Returns accepted within 7 days of delivery.</li>
              <li style="margin-bottom: 4px;">4. Subject to ShopVibe jurisdiction.</li>
            </ul>
          </div>
          <div>
            <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #64748b; margin-bottom: 8px;">Need Assistance?</div>
            <ul style="font-size: 12px; color: #64748b; list-style: none; padding: 0;">
              <li style="margin-bottom: 4px;">Email: deva.s.professional@gmail.com</li>
              <li style="margin-bottom: 4px;">Phone: +91 93630 90510</li>
              <li style="margin-bottom: 4px;">Instagram: @devzz_21</li>
              <li style="margin-bottom: 4px;">LinkedIn: linkedin.com/in/deva21</li>
            </ul>
          </div>
        </div>

        <div style="text-align: center; padding-top: 20px; border-top: 1px dashed #cbd5e1; font-size: 12px; color: #94a3b8;">
          ShopVibe &nbsp;|&nbsp; Designed & Developed by Deva S &nbsp;|&nbsp; ${new Date().getFullYear()} All rights reserved.
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(invoiceContainer);
  showToast("Downloading Tax Invoice PDF...", "info");

  try {
    const html2pdf = await loadHtml2Pdf();
    const opt = {
      margin: [10, 10, 10, 10],
      filename: `ShopVibe-Invoice-INV-${shortId}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false, width: 800 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    await html2pdf().set(opt).from(invoiceContainer.firstElementChild).save();
    showToast("Tax Invoice downloaded successfully!", "success");
  } catch (err) {
    console.error("Direct PDF download failed:", err);
    showToast("Failed to generate PDF download.", "error");
  } finally {
    if (invoiceContainer.parentNode) {
      document.body.removeChild(invoiceContainer);
    }
  }
}

function filterOrders(query) {
  const q = query.toLowerCase().trim();
  if (!q) return allOrders;
  return allOrders
    .filter(
      (o) =>
        (o.orderId || "").toLowerCase().includes(q) ||
        (o.status || "").toLowerCase().includes(q)
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

renderFooter();
