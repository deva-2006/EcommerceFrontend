import "./admin-common.js";
import api from "./api.js";
import { showToast } from "../components/toast.js";
import { renderFooter } from "../components/footer.js";

const listEl = document.getElementById("ordersList");
const msg = document.getElementById("msg");
const searchInput = document.getElementById("searchInput");

const STATUSES = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED"];
let allOrders = [];

function renderOrders(orders) {
  if (orders.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <h3 class="empty-state-title">No orders found</h3>
        <p class="empty-state-desc">Orders from customers will appear here.</p>
      </div>`;
    return;
  }

  listEl.innerHTML = orders
    .map(
      (o) => {
        const payment = o._payment;
        const items = o.items || [];
        const addr = o.shippingAddress || o.address || null;

        return `
        <div class="admin-item-card" data-order-id="${o.orderId}" style="grid-template-columns: 1fr;">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:12px;">
            <div style="flex:1;min-width:200px;">
              <div style="font-weight:700;font-size:15px;">Order <span style="font-family:monospace;word-break:break-all;">${o.orderId || ""}</span></div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
                User: <span style="font-family:monospace;word-break:break-all;">${o.userId || ""}</span>
              </div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
                Placed: ${new Date(o.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="text-align:right;">
                <div style="font-size:12px;color:var(--text-muted);">Total</div>
                <div style="font-weight:700;font-size:16px;">₹${o.totalAmount}</div>
              </div>
              <span class="badge badge-${o.status.toLowerCase()}">${o.status}</span>
            </div>
          </div>

          ${items.length > 0 ? `
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);">
            <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);margin-bottom:8px;">Items Ordered</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${items.map((item) => `
                <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:var(--surface-2);border-radius:var(--radius-sm);font-size:13px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span style="font-weight:600;">${item.productName || item.name || "Unknown Product"}</span>
                    <span style="color:var(--text-muted);">× ${item.quantity}</span>
                  </div>
                  <span style="font-weight:600;">₹${item.price}</span>
                </div>`).join("")}
            </div>
          </div>` : ""}

          ${payment ? `
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);">
            <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);margin-bottom:8px;">Payment</div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <span style="font-family:monospace;font-size:12px;">${payment.paymentId || ""}</span>
              <span class="badge badge-${payment.status === "SUCCESS" ? "delivered" : payment.status === "FAILED" ? "cancelled" : "pending"}">${payment.status || "UNKNOWN"}</span>
              <span style="color:var(--text-muted);font-size:13px;">${payment.paymentMethod || ""} — ₹${payment.amount || o.totalAmount}</span>
              ${payment.transactionId ? `<span style="font-family:monospace;font-size:11px;color:var(--text-muted);">TXN: ${payment.transactionId}</span>` : ""}
            </div>
          </div>` : `
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);">
            <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);margin-bottom:8px;">Payment</div>
            <span style="font-size:13px;color:var(--text-muted);">No payment record found</span>
          </div>`}

          ${addr ? `
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);">
            <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);margin-bottom:8px;">Shipping Address</div>
            <div style="font-size:13px;line-height:1.6;color:var(--text-secondary);">
              ${typeof addr === "string" ? addr : `
                ${addr.name ? `<div style="font-weight:600;">${addr.name}</div>` : ""}
                ${addr.line1 || addr.street ? `<div>${addr.line1 || addr.street}</div>` : ""}
                ${addr.line2 ? `<div>${addr.line2}</div>` : ""}
                ${[addr.city, addr.state, addr.pincode || addr.zip || addr.postalCode].filter(Boolean).join(", ") ? `<div>${[addr.city, addr.state, addr.pincode || addr.zip || addr.postalCode].filter(Boolean).join(", ")}</div>` : ""}
                ${addr.country ? `<div>${addr.country}</div>` : ""}
                ${addr.phone ? `<div style="color:var(--text-muted);">Phone: ${addr.phone}</div>` : ""}
              `}
            </div>
          </div>` : ""}

          <div style="display:flex;align-items:center;gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);flex-wrap:wrap;">
            <select class="form-select statusSelect" style="width:auto;padding:6px 12px;font-size:13px;">
              ${STATUSES.map(
                (s) => `<option value="${s}" ${s === o.status ? "selected" : ""}>${s}</option>`
              ).join("")}
            </select>
            <button class="btn btn-primary btn-sm updateStatusBtn">Update Status</button>
            <button class="btn btn-outline btn-sm viewPaymentBtn">Refresh Payment</button>
            <div class="paymentInfo" style="width:100%;margin-top:8px;"></div>
          </div>
        </div>`;
      }
    )
    .join("");

  listEl.querySelectorAll(".updateStatusBtn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const card = e.target.closest(".admin-item-card");
      const orderId = card.dataset.orderId;
      const status = card.querySelector(".statusSelect").value;
      try {
        await api.put(`/orders/${orderId}/status?status=${status}`);
        showToast("Order status updated.", "success");
        await loadOrders();
      } catch (err) {
        showToast(err.response?.data?.message || "Update failed.", "error");
      }
    });
  });

  listEl.querySelectorAll(".viewPaymentBtn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const card = e.target.closest(".admin-item-card");
      const orderId = card.dataset.orderId;
      const infoEl = card.querySelector(".paymentInfo");
      try {
        const res = await api.get(`/payments/order/${orderId}`);
        const payments = res.data || [];
        if (payments.length === 0) {
          infoEl.innerHTML = `<span style="font-size:13px;color:var(--text-muted);">No payment found.</span>`;
          return;
        }
        infoEl.innerHTML = payments
          .map(
            (p) => `
            <div style="padding:10px 12px;background:var(--surface-2);border-radius:var(--radius-sm);font-size:13px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-family:monospace;">${p.paymentId}</span>
              <span class="badge badge-${p.status === "SUCCESS" ? "delivered" : "pending"}">${p.status}</span>
              <span style="color:var(--text-muted);">${p.paymentMethod} — ₹${p.amount}</span>
              ${p.transactionId ? `<span style="font-family:monospace;font-size:11px;color:var(--text-muted);">TXN: ${p.transactionId}</span>` : ""}
            </div>`
          )
          .join("");
      } catch (err) {
        infoEl.innerHTML = `<span style="font-size:13px;color:var(--text-muted);">Failed to fetch payment info.</span>`;
      }
    });
  });
}

function filterOrders(query) {
  const q = query.toLowerCase().trim();
  if (!q) return allOrders;
  return allOrders
    .filter(
      (o) =>
        (o.orderId || "").toLowerCase().includes(q) ||
        (o.userId || "").toLowerCase().includes(q) ||
        (o.status || "").toLowerCase().includes(q) ||
        (o.items || []).some(
          (item) => (item.productName || item.name || "").toLowerCase().includes(q)
        )
    )
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

searchInput?.addEventListener("input", () => {
  renderOrders(filterOrders(searchInput.value));
});

async function loadOrders() {
  listEl.innerHTML = `
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;

  try {
    const res = await api.get("/orders");
    const orders = res.data || [];

    const ordersWithPayments = await Promise.all(
      orders.map(async (o) => {
        try {
          const payRes = await api.get(`/payments/order/${o.orderId}`);
          return { ...o, _payment: (payRes.data || [])[0] || null };
        } catch {
          return { ...o, _payment: null };
        }
      })
    );

    allOrders = ordersWithPayments;
    allOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    if (allOrders.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <h3 class="empty-state-title">No orders found</h3>
          <p class="empty-state-desc">Orders from customers will appear here.</p>
        </div>`;
      return;
    }

    renderOrders(allOrders);
  } catch (err) {
    if (err.response?.status === 404) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
          </div>
          <h3 class="empty-state-title">No orders found</h3>
          <p class="empty-state-desc">Orders from customers will appear here.</p>
        </div>`;
    } else {
      showToast("Failed to load orders.", "error");
    }
  }
}

loadOrders();

document.getElementById("exportCsvBtn")?.addEventListener("click", () => {
  if (!allOrders.length) {
    showToast("No orders available to export.", "error");
    return;
  }
  const headers = ["Order ID", "User ID", "Total Amount", "Status", "Created At"];
  const rows = allOrders.map(o => [
    `"${o.orderId || ''}"`,
    `"${o.userId || ''}"`,
    o.totalAmount || 0,
    `"${o.status || ''}"`,
    `"${new Date(o.createdAt).toISOString()}"`
  ]);

  const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `shopvibe_orders_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  showToast("Orders exported to CSV!", "success");
});

renderFooter();
