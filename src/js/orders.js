import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showToast } from "../components/toast.js";
import { renderFooter } from "../components/footer.js";
import api, { getProductsCached } from "./api.js";
import { PDFDocument, rgb, StandardFonts, degrees } from "pdf-lib";

const contentEl = document.getElementById("ordersContent");
const msg = document.getElementById("msg");

const skOrder = `
  <div class="sk-order-card">
    <div class="sk-order-header">
      <div class="sk-row"><div class="skeleton" style="width:120px;height:16px;border-radius:6px;"></div><div class="skeleton" style="width:64px;height:20px;border-radius:99px;"></div></div>
    </div>
    <div class="sk-order-body">
      <div class="sk-timeline"><div class="skeleton" style="width:12px;height:12px;border-radius:50%;"></div><div class="skeleton" style="flex:1;height:3px;border-radius:99px;"></div><div class="skeleton" style="width:12px;height:12px;border-radius:50%;"></div><div class="skeleton" style="flex:1;height:3px;border-radius:99px;"></div><div class="skeleton" style="width:12px;height:12px;border-radius:50%;"></div><div class="skeleton" style="flex:1;height:3px;border-radius:99px;"></div><div class="skeleton" style="width:12px;height:12px;border-radius:50%;"></div></div>
      <div class="sk-row" style="margin-top:16px;"><div class="skeleton" style="width:80px;height:14px;border-radius:4px;"></div><div class="skeleton" style="width:50px;height:14px;border-radius:4px;"></div></div>
      <div class="sk-row" style="margin-top:16px;gap:8px;"><div class="skeleton" style="flex:1;height:36px;border-radius:8px;"></div><div class="skeleton" style="flex:1;height:36px;border-radius:8px;"></div><div class="skeleton" style="flex:1;height:36px;border-radius:8px;"></div></div>
    </div>
  </div>`;

contentEl.innerHTML = `
  <div class="orders-page-header" data-reveal>
    <h1 class="orders-page-title">My Orders</h1>
    <p class="orders-page-sub">Track and manage your orders</p>
  </div>
  <div class="skeleton" style="height:44px;border-radius:var(--radius);margin-bottom:20px;"></div>
  <div class="orders-list">${skOrder.repeat(3)}</div>
`;
contentEl.style.display = "";

let allOrders = [];
let productMap = {};

await requireAuth();
await renderNavbar("navbar");

try {
  const prodRes = await getProductsCached().catch(() => ({ data: [] }));
  (prodRes.data || []).forEach((p) => { productMap[p.productId] = p; });
} catch {}

try {
  const res = await api.get("/orders");
  allOrders = (res.data || []).filter(Boolean);
  allOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  renderOrders(allOrders);
} catch {
  contentEl.innerHTML = `<div class="empty-state"><p class="error">Failed to load orders.</p></div>`;
}

function fmt(amount) {
  return `\u20B9${Number(amount || 0).toLocaleString("en-IN")}`;
}

function shortId(orderId) {
  if (!orderId) return "ORD-0000";
  return `ORD-${orderId.replace(/-/g, "").slice(-6).toUpperCase()}`;
}

function relativeDate(d) {
  const diff = Date.now() - new Date(d).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function renderTimeline(status) {
  const steps = ["Placed", "Confirmed", "Shipped", "Delivered"];
  const activeMap = {
    PENDING: 0,
    CONFIRMED: 1,
    SHIPPED: 2,
    DELIVERED: 3,
  };
  const active = activeMap[status] ?? 0;

  return `
    <div class="od-timeline" role="list" aria-label="Order progress">
      ${steps.map((label, i) => `
        <div class="od-tl-step${i <= active ? " active" : ""}" role="listitem">
          <div class="od-tl-dot"></div>
          <span class="od-tl-label">${label}</span>
        </div>
        ${i < steps.length - 1 ? `<div class="od-tl-line${i < active ? " active" : ""}"></div>` : ""}
      `).join("")}
    </div>`;
}

function renderItem(item) {
  const prod = productMap[item.productId] || {};
  const itemImgs = item.imageUrls?.length ? item.imageUrls : item.imageUrl ? [item.imageUrl] : [];
  const prodImgs = prod.imageUrls?.length ? prod.imageUrls : prod.imageUrl ? [prod.imageUrl] : [];
  const img = itemImgs[0] || prodImgs[0] || "/placeholder.svg";
  const href = `/product.html?id=${item.productId}`;

  return `
    <a href="${href}" class="od-item" onclick="event.stopPropagation();">
      <img src="${img}" alt="${item.productName || "Product"}" class="od-item-img" loading="lazy" onerror="this.src='/placeholder.svg'" />
      <div class="od-item-info">
        <span class="od-item-name">${item.productName || item.productId}</span>
        <span class="od-item-meta">Qty: ${item.quantity}</span>
      </div>
      <span class="od-item-price">${fmt(item.subtotal || item.quantity * item.price)}</span>
    </a>`;
}

function renderCard(o) {
  const st = (o.status || "PENDING").toUpperCase();
  const items = o.items || [];
  const count = items.reduce((s, i) => s + (i.quantity || 1), 0);
  const isDelivered = st === "DELIVERED";
  const isSingle = items.length <= 1;

  return `
    <article class="od-card">
      <header class="od-card-head">
        <div class="od-card-head-left">
          <span class="od-card-id">#${shortId(o.orderId || o.id)}</span>
          <time class="od-card-date">${relativeDate(o.createdAt)}</time>
        </div>
        <span class="od-badge od-badge--${st.toLowerCase()}">${st}</span>
      </header>

      <div class="od-card-body">
        ${renderTimeline(st)}

        <div class="od-card-meta">
          <span class="od-meta-total">${fmt(o.totalAmount)}</span>
          <span class="od-meta-sep">&middot;</span>
          <span class="od-meta-count">${count} item${count !== 1 ? "s" : ""}</span>
        </div>

        <div class="od-card-actions">
          ${!isSingle ? `<button class="od-btn od-btn--ghost od-items-toggle" aria-expanded="false" onclick="
            const list=this.closest('.od-card-body').querySelector('.od-items');
            const open=list.style.display==='block';
            list.style.display=open?'none':'block';
            this.setAttribute('aria-expanded',!open);
            this.querySelector('.od-btn-label').textContent=open?'View Items':'Hide Items';
          "><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg><span class="od-btn-label">View Items</span></button>` : ""}
          <button class="od-link-btn od-dl-invoice" data-oid="${o.orderId || o.id}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>Invoice</button>
          ${isDelivered
            ? `<button class="od-btn od-btn--primary od-reorder" data-oid="${o.orderId || o.id}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>Buy Again</button>`
            : ""
          }
        </div>

        <div class="od-items" ${isSingle ? "" : 'style="display:none"'}>
          ${items.map(renderItem).join("")}
        </div>
      </div>
    </article>`;
}

function renderOrders(orders) {
  if (!orders.length) {
    contentEl.innerHTML = `
      <div class="orders-page-header" data-reveal>
        <h1 class="orders-page-title">My Orders</h1>
        <p class="orders-page-sub">Track and manage your orders</p>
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

  contentEl.classList.add("content-loaded");
  contentEl.innerHTML = `
    <div class="orders-page-header" data-reveal>
      <h1 class="orders-page-title">My Orders</h1>
      <p class="orders-page-sub">Track and manage your orders</p>
    </div>
    <div class="od-search">
      <input id="searchInput" class="od-search-input" type="search" placeholder="Search orders..." aria-label="Search orders" />
    </div>
    <div class="orders-list">${orders.map(renderCard).join("")}</div>`;

  wireSearch();
  wireReorder();
  wireInvoice();
}

function wireSearch() {
  const el = document.getElementById("searchInput");
  if (!el) return;
  el.addEventListener("input", () => {
    const q = el.value.toLowerCase().trim();
    const filtered = q ? allOrders.filter((o) => {
      const id = shortId(o.orderId || o.id).toLowerCase();
      const raw = (o.orderId || "").toLowerCase();
      const st = (o.status || "").toLowerCase();
      const names = (o.items || []).map((i) => (i.productName || "").toLowerCase()).join(" ");
      return id.includes(q) || raw.includes(q) || st.includes(q) || names.includes(q);
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) : allOrders;

    const list = contentEl.querySelector(".orders-list");
    if (!list) return;
    list.innerHTML = filtered.length
      ? filtered.map(renderCard).join("")
      : `<div class="empty-state"><p style="color:var(--text-muted);padding:32px 0;">No matching orders found.</p></div>`;
    wireReorder();
    wireInvoice();
  });
}

function wireInvoice() {
  contentEl.querySelectorAll(".od-dl-invoice").forEach((btn) => {
    btn.addEventListener("click", () => {
      const order = allOrders.find((o) => (o.orderId || o.id) === btn.dataset.oid);
      if (!order) return;
      showToast(`Generating Tax Invoice for #${shortId(btn.dataset.oid)}...`, "info");
      downloadReceipt(order);
    });
  });
}

function wireReorder() {
  contentEl.querySelectorAll(".od-reorder").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const order = allOrders.find((o) => (o.orderId || o.id) === btn.dataset.oid);
      if (!order) return;
      btn.disabled = true;
      btn.innerHTML = `<span class="od-spinner"></span>Adding...`;
      try {
        for (const item of order.items) {
          await api.post("/cart", { productId: item.productId, quantity: item.quantity });
        }
        showToast("Items added to cart!", "success");
        setTimeout(() => { window.location.href = "/cart.html"; }, 500);
      } catch {
        showToast("Failed to reorder items", "error");
        btn.disabled = false;
        btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>Buy Again`;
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
  const orderId = order.orderId || order.id || "N/A";
  const short = orderId.length > 8 ? orderId.slice(-8).toUpperCase() : orderId.toUpperCase();
  const orderDate = new Date(order.createdAt || Date.now()).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const fullDate = new Date(order.createdAt || Date.now()).toLocaleDateString("en-IN", { day: "2-digit", month: "2-digit", year: "numeric" });
  const total = Number(order.totalAmount || 0);
  const subtotal = Math.round(total / 1.18);
  const gst = total - subtotal;
  const items = order.items || [];
  const itemCount = items.length;

  const c = document.createElement("div");
  c.style.cssText = "position:fixed;left:-9999px;top:0;width:794px;background:#ffffff;z-index:-9999;";
  c.innerHTML = `
    <div style="width:794px;box-sizing:border-box;background:#ffffff;font-family:'Plus Jakarta Sans','Inter',-apple-system,BlinkMacSystemFont,sans-serif;color:#0f172a;padding:0;margin:0;">
      
      <!-- Top Brand Accent Bar -->
      <div style="height:6px;background:linear-gradient(90deg, #4f46e5 0%, #6366f1 50%, #4338ca 100%);"></div>
      
      <div style="padding:40px 48px;">
        <!-- Header: Logo & Invoice Meta -->
        <div style="display:flex;justify-content:space-between;align-items:flex-start;padding-bottom:28px;border-bottom:2px solid #f1f5f9;">
          <div>
            <div style="font-size:32px;font-weight:800;color:#4f46e5;letter-spacing:-0.04em;line-height:1;">ShopVibe</div>
            <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;color:#64748b;margin-top:6px;">Official Tax Invoice</div>
            <div style="font-size:12px;color:#64748b;margin-top:12px;line-height:1.5;">
              ShopVibe E-Commerce Private Limited<br/>
              Email: deva.s.professional@gmail.com &nbsp;|&nbsp; Support: +91 93630 90510
            </div>
          </div>
          <div style="text-align:right;">
            <div style="display:inline-block;padding:6px 14px;background:#e0e7ff;color:#4338ca;font-size:12px;font-weight:800;border-radius:6px;letter-spacing:0.05em;margin-bottom:8px;">
              TAX INVOICE
            </div>
            <div style="font-size:14px;font-weight:800;color:#0f172a;">INV-${short}</div>
            <div style="font-size:12px;color:#64748b;margin-top:2px;">Date: ${orderDate}</div>
            <div style="font-size:11px;color:#94a3b8;margin-top:2px;">Items: ${itemCount}</div>
          </div>
        </div>

        <!-- 3 Key Metadata Columns -->
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;margin-top:28px;margin-bottom:32px;">
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:16px;">
            <div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;margin-bottom:8px;">Billed To</div>
            <div style="font-size:13px;font-weight:700;color:#0f172a;margin-bottom:4px;">Customer Order</div>
            <div style="font-size:12px;color:#475569;line-height:1.5;word-break:break-word;">${order.shippingAddress || "Standard Delivery Address"}</div>
          </div>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:16px;">
            <div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;margin-bottom:8px;">Order Details</div>
            <div style="font-size:11px;color:#64748b;margin-bottom:4px;">Order ID: <span style="font-family:monospace;font-weight:700;color:#0f172a;word-break:break-all;">${orderId}</span></div>
            <div style="font-size:11px;color:#64748b;margin-bottom:4px;">Order Date: <strong style="color:#0f172a;">${fullDate}</strong></div>
            <div style="font-size:11px;color:#64748b;">Status: <span style="display:inline-block;padding:1px 6px;border-radius:4px;font-size:10px;font-weight:700;background:#dcfce7;color:#15803d;">${(order.status || "CONFIRMED").toUpperCase()}</span></div>
          </div>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:16px;">
            <div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;margin-bottom:8px;">Payment Summary</div>
            <div style="font-size:11px;color:#64748b;margin-bottom:4px;">Method: <strong style="color:#0f172a;">${order.paymentMethod || "Online"}</strong></div>
            <div style="font-size:11px;color:#64748b;margin-bottom:4px;">Payment Status: <strong style="color:#15803d;">PAID</strong></div>
            <div style="font-size:11px;color:#64748b;">Total Amount: <strong style="color:#4f46e5;font-size:12px;">${fmt(total)}</strong></div>
          </div>
        </div>

        <!-- Table of Products -->
        <div style="border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;margin-bottom:28px;">
          <table style="width:100%;border-collapse:collapse;text-align:left;">
            <thead>
              <tr style="background:#f1f5f9;border-bottom:1px solid #e2e8f0;">
                <th style="padding:12px 16px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.05em;width:50%;">Item Description</th>
                <th style="padding:12px 16px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.05em;text-align:right;width:20%;">Unit Price</th>
                <th style="padding:12px 16px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.05em;text-align:center;width:12%;">Qty</th>
                <th style="padding:12px 16px;font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;letter-spacing:0.05em;text-align:right;width:18%;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${items.map((i) => `
                <tr style="border-bottom:1px solid #f1f5f9;">
                  <td style="padding:14px 16px;font-size:13px;color:#0f172a;">
                    <div style="font-weight:700;">${i.productName || i.productId || "Product Item"}</div>
                    <div style="font-size:11px;color:#94a3b8;margin-top:2px;">Product ID: ${i.productId || "-"}</div>
                  </td>
                  <td style="padding:14px 16px;font-size:13px;color:#334155;text-align:right;">${fmt(i.price)}</td>
                  <td style="padding:14px 16px;font-size:13px;color:#0f172a;text-align:center;font-weight:700;">${i.quantity}</td>
                  <td style="padding:14px 16px;font-size:13px;color:#0f172a;text-align:right;font-weight:700;">${fmt(i.subtotal || i.quantity * i.price)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <!-- Grand Total Breakdown -->
        <div style="display:flex;justify-content:flex-end;margin-bottom:32px;">
          <div style="width:320px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:18px;">
            <div style="display:flex;justify-content:space-between;font-size:13px;color:#475569;margin-bottom:8px;">
              <span>Subtotal</span>
              <span>${fmt(subtotal)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:13px;color:#475569;margin-bottom:8px;">
              <span>GST (18% Included)</span>
              <span>${fmt(gst)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:13px;color:#475569;margin-bottom:8px;">
              <span>Shipping Fee</span>
              <span style="color:#15803d;font-weight:700;">FREE</span>
            </div>
            <div style="height:1px;background:#e2e8f0;margin:12px 0;"></div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:16px;font-weight:800;color:#0f172a;">
              <span>Grand Total</span>
              <span style="font-size:20px;color:#4f46e5;">${fmt(total)}</span>
            </div>
          </div>
        </div>

        <!-- Footer / Terms & Conditions -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;padding-top:24px;border-top:1px solid #e2e8f0;margin-bottom:24px;">
          <div>
            <div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;margin-bottom:6px;">Terms & Conditions</div>
            <ul style="font-size:11px;color:#64748b;line-height:1.6;margin:0;padding-left:14px;">
              <li>This is a computer-generated tax invoice requiring no signature.</li>
              <li>All prices are inclusive of applicable GST taxes.</li>
              <li>Easy returns and replacements applicable within 7 days.</li>
            </ul>
          </div>
          <div>
            <div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:#64748b;margin-bottom:6px;">Customer Support</div>
            <div style="font-size:11px;color:#64748b;line-height:1.6;">
              Email: deva.s.professional@gmail.com<br/>
              Phone: +91 93630 90510<br/>
              Website: ShopVibe Online Store
            </div>
          </div>
        </div>

        <div style="text-align:center;padding-top:16px;border-top:1px dashed #cbd5e1;font-size:11px;color:#94a3b8;">
          Thank you for shopping with ShopVibe! &nbsp;|&nbsp; Designed & Developed by Deva S
        </div>
      </div>
    </div>`;

  document.body.appendChild(c);
  showToast("Downloading Tax Invoice PDF...", "info");
  try {
    const html2pdf = await loadHtml2Pdf();
    await html2pdf().set({
      margin: [10, 10, 10, 10],
      filename: `ShopVibe-Invoice-${shortId(orderId)}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false, width: 794, windowWidth: 794 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
    }).from(c.firstElementChild).save();
    showToast("Tax Invoice downloaded!", "success");
  } catch (err) {
    console.error("PDF download failed:", err);
    showToast("Failed to generate PDF.", "error");
  } finally {
    c.parentNode?.removeChild(c);
  }
}

renderFooter();
