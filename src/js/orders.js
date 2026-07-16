import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showLoader, hideLoader } from "../components/loader.js";
import api from "./api.js";

showLoader("loader");

const listEl = document.getElementById("ordersList");
const msg = document.getElementById("msg");

const [, , ordersRes] = await Promise.all([
  requireAuth(),
  renderNavbar("navbar"),
  api.get("/orders").catch((err) => err)
]);

hideLoader("loader");

if (ordersRes instanceof Error || ordersRes?.isAxiosError) {
  if (ordersRes.response?.status === 404) {
    msg.textContent = "You have no orders yet.";
  } else {
    msg.textContent = "Failed to load orders — check console.";
  }
} else {
  listEl.innerHTML = ordersRes.data
    .map(
      (o) => `
      <div class="product-card">
        <p><strong>Order ${o.orderId}</strong></p>
        <p>Status: ${o.status}</p>
        <p>Total: ₹${o.totalAmount}</p>
        <p>Placed: ${new Date(o.createdAt).toLocaleString()}</p>
        <details>
          <summary>Items (${o.items.length})</summary>
          ${o.items
            .map((i) => `<p>${i.productName} × ${i.quantity} — ₹${i.price}</p>`)
            .join("")}
        </details>
      </div>`
    )
    .join("");
}
