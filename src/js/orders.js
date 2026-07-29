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

  // Create isolated offscreen iframe to force desktop width (800px) regardless of device
  const iframe = document.createElement("iframe");
  iframe.id = "invoicePrintFrame";
  iframe.style.cssText = "position:fixed;left:-9999px;top:-9999px;width:800px;height:1150px;border:none;visibility:hidden;z-index:-9999;";
  document.body.appendChild(iframe);

  const iframeDoc = iframe.contentWindow.document;
  iframeDoc.open();
  iframeDoc.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Invoice</title>
      <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { width: 800px; background: #fff; font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif; color: #0f172a; }
        .invoice-card { width: 800px; background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; }
        .header { background: linear-gradient(135deg, #4f46e5 0%, #4338ca 100%); color: #fff; padding: 32px; display: flex; justify-content: space-between; align-items: flex-start; }
        .title { font-size: 28px; font-weight: 800; letter-spacing: -0.03em; line-height: 1.1; }
        .subtitle { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #c7d2fe; margin-top: 6px; }
        .contact { font-size: 12px; color: #e0e7ff; margin-top: 10px; line-height: 1.4; }
        .tax-inv { font-size: 22px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; }
        .inv-num { font-size: 13px; font-weight: 600; color: #c7d2fe; margin-top: 4px; }
        .meta { font-size: 12px; color: #e0e7ff; margin-top: 2px; }
        .content { padding: 32px; }
        .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 32px; }
        .card-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; }
        .box-title { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #64748b; margin-bottom: 8px; }
        .box-body { font-size: 12px; color: #1e293b; line-height: 1.6; }
        .table-wrap { border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; margin-bottom: 24px; }
        table { width: 100%; border-collapse: collapse; }
        th { text-align: left; padding: 12px 16px; font-size: 11px; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.05em; border-bottom: 1px solid #e2e8f0; background: #f1f5f9; }
        td { padding: 16px; font-size: 13px; color: #334155; border-bottom: 1px solid #f1f5f9; }
        .summary-wrap { display: flex; justify-content: flex-end; margin-bottom: 32px; }
        .summary-box { width: 320px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; }
        .sum-row { display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: #475569; margin-bottom: 10px; }
        .divider { height: 1px; background: #cbd5e1; margin: 12px 0; }
        .total-row { display: flex; justify-content: space-between; align-items: center; font-size: 16px; font-weight: 800; color: #0f172a; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; padding-top: 24px; border-top: 1px solid #e2e8f0; margin-bottom: 24px; }
        .footer-note { text-align: center; padding-top: 20px; border-top: 1px dashed #cbd5e1; font-size: 12px; color: #94a3b8; }
      </style>
    </head>
    <body>
      <div id="invoiceContent" class="invoice-card">
        <div class="header">
          <div>
            <div class="title">ShopVibe</div>
            <div class="subtitle">PREMIUM SHOPPING EXPERIENCE</div>
            <div class="contact">deva.s.professional@gmail.com<br/>+91 93630 90510</div>
          </div>
          <div style="text-align:right">
            <div class="tax-inv">TAX INVOICE</div>
            <div class="inv-num">INV-${short}</div>
            <div class="meta">Date: ${orderDate}</div>
            <div class="meta">${itemCount} item${itemCount !== 1 ? "s" : ""}</div>
          </div>
        </div>
        <div class="content">
          <div class="grid-3">
            <div class="card-box">
              <div class="box-title">Billed To</div>
              <div class="box-body">
                <strong style="font-size:13px;color:#0f172a;display:block;margin-bottom:4px">Customer Order</strong>
                <span style="color:#475569;word-break:break-word">${order.shippingAddress || "Standard Shipping Address"}</span>
              </div>
            </div>
            <div class="card-box">
              <div class="box-title">Order Details</div>
              <div class="box-body">
                <div style="margin-bottom:6px"><span style="color:#64748b;font-size:11px">Order ID:</span><span style="font-family:monospace;font-size:11px;font-weight:700;color:#0f172a;word-break:break-all;display:block;margin-top:2px">${orderId}</span></div>
                <div style="margin-bottom:4px"><span style="color:#64748b;font-size:11px">Date:</span> <strong>${fullDate}</strong></div>
                <div><span style="color:#64748b;font-size:11px">Status:</span> <span style="display:inline-block;padding:2px 8px;border-radius:6px;font-size:10px;font-weight:700;background:#dcfce7;color:#15803d;text-transform:uppercase">${order.status || "CONFIRMED"}</span></div>
              </div>
            </div>
            <div class="card-box">
              <div class="box-title">Payment Information</div>
              <div class="box-body">
                <div style="margin-bottom:4px"><span style="color:#64748b;font-size:11px">Method:</span> <strong>${order.paymentMethod || "Online"}</strong></div>
                <div style="margin-bottom:4px"><span style="color:#64748b;font-size:11px">Status:</span> <strong style="color:#15803d">PAID</strong></div>
                <div><span style="color:#64748b;font-size:11px">Amount:</span> <strong style="color:#4f46e5;font-size:13px">${fmt(total)}</strong></div>
              </div>
            </div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th style="text-align:left">Product Details</th>
                  <th style="text-align:right">Price</th>
                  <th style="text-align:center">Qty</th>
                  <th style="text-align:right">Amount</th>
                </tr>
              </thead>
              <tbody>
                ${items.map((i) => `
                  <tr>
                    <td>
                      <div style="font-size:14px;font-weight:700;color:#0f172a">${i.productName || i.productId || "Product"}</div>
                      <div style="font-size:11px;color:#94a3b8;margin-top:2px">SKU: ${i.productId || "-"}</div>
                    </td>
                    <td style="text-align:right">${fmt(i.price)}</td>
                    <td style="text-align:center"><strong>${i.quantity}</strong></td>
                    <td style="text-align:right"><strong>${fmt(i.subtotal || i.quantity * i.price)}</strong></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <div class="summary-wrap">
            <div class="summary-box">
              <div class="sum-row"><span>Subtotal (${itemCount} item${itemCount !== 1 ? "s" : ""})</span><span>${fmt(subtotal)}</span></div>
              <div class="sum-row"><span>GST (18% Included)</span><span>${fmt(gst)}</span></div>
              <div class="divider"></div>
              <div class="total-row"><span>GRAND TOTAL</span><span style="font-size:20px;font-weight:800;color:#4f46e5">${fmt(total)}</span></div>
            </div>
          </div>
          <div class="grid-2">
            <div>
              <div class="box-title">Terms & Conditions</div>
              <ul style="font-size:12px;color:#64748b;list-style:none;padding:0">
                <li style="margin-bottom:4px">1. This is a computer-generated invoice requiring no signature.</li>
                <li style="margin-bottom:4px">2. Prices are inclusive of all applicable taxes.</li>
                <li style="margin-bottom:4px">3. Returns accepted within 7 days of delivery.</li>
                <li style="margin-bottom:4px">4. Subject to ShopVibe jurisdiction.</li>
              </ul>
            </div>
            <div>
              <div class="box-title">Need Assistance?</div>
              <ul style="font-size:12px;color:#64748b;list-style:none;padding:0">
                <li style="margin-bottom:4px">Email: deva.s.professional@gmail.com</li>
                <li style="margin-bottom:4px">Phone: +91 93630 90510</li>
                <li style="margin-bottom:4px">Instagram: @devzz_21</li>
                <li style="margin-bottom:4px">LinkedIn: linkedin.com/in/deva21</li>
              </ul>
            </div>
          </div>
          <div class="footer-note">ShopVibe &nbsp;|&nbsp; Designed & Developed by Deva S &nbsp;|&nbsp; ${new Date().getFullYear()} All rights reserved.</div>
        </div>
      </div>
    </body>
    </html>
  `);
  iframeDoc.close();

  showToast("Downloading Tax Invoice PDF...", "info");
  try {
    const html2pdf = await loadHtml2Pdf();
    const targetElement = iframeDoc.getElementById("invoiceContent");
    await html2pdf().set({
      margin: 0,
      filename: `ShopVibe-Invoice-${shortId(orderId)}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false, width: 800, windowWidth: 800 },
      jsPDF: { unit: "pt", format: [600, 850], orientation: "portrait" }
    }).from(targetElement).save();
    showToast("Tax Invoice downloaded!", "success");
  } catch (err) {
    console.error("PDF download failed:", err);
    showToast("Failed to generate PDF.", "error");
  } finally {
    if (iframe.parentNode) {
      document.body.removeChild(iframe);
    }
  }
}

renderFooter();
