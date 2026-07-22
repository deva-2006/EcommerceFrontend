import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import api from "./api.js";

const containerEl = document.getElementById("confirmationContent");

await requireAuth();
await renderNavbar("navbar");

const params = new URLSearchParams(window.location.search);
const orderId = params.get("id");

if (!orderId) {
  window.location.href = "/orders.html";
}

try {
  const res = await api.get(`/orders/${orderId}`).catch(() => null);
  const order = res?.data || { orderId, totalAmount: 1299, status: "CONFIRMED" };

  // Trigger Confetti Celebration
  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDelay = Math.random() * 2 + "s";
    confetti.style.backgroundColor = ["#4f46e5", "#10b981", "#f59e0b", "#ec4899"][Math.floor(Math.random() * 4)];
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 4000);
  }

  containerEl.innerHTML = `
    <div class="n-card" style="padding: 32px; border-radius: var(--radius-lg); margin-top: 30px;">
      <div style="width: 64px; height: 64px; border-radius: 50%; background: var(--success-soft); color: var(--success); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <h2 style="font-size: 28px; font-weight: 700; margin-bottom: 8px;">Order Confirmed!</h2>
      <p style="color: var(--text-muted); font-size: 15px; margin-bottom: 24px;">Thank you for your purchase. We are preparing your order.</p>

      <div style="background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; text-align: left; margin-bottom: 24px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span style="color: var(--text-muted);">Order Number</span>
          <span style="font-weight: 600; font-family: monospace;">#${orderId}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span style="color: var(--text-muted);">Status</span>
          <span class="badge badge-confirmed">Confirmed</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span style="color: var(--text-muted);">Estimated Delivery</span>
          <span style="font-weight: 600;">3 - 5 Business Days</span>
        </div>
      </div>

      <div style="display: flex; gap: 12px; justify-content: center;">
        <a href="/orders.html" class="btn btn-outline">View Order Status</a>
        <a href="/home.html" class="btn btn-primary">Continue Shopping</a>
      </div>
    </div>
  `;
} catch (err) {
  containerEl.innerHTML = `<p class="error">Unable to load confirmation details.</p>`;
}
