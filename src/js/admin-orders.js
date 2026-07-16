import "./admin-common.js";
import api from "./api.js";

const listEl = document.getElementById("ordersList");
const msg = document.getElementById("msg");

const STATUSES = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED"];

async function loadOrders() {
  try {
    const res = await api.get("/orders"); // admin sees all orders
    listEl.innerHTML = res.data
      .map(
        (o) => `
        <div class="product-card" data-order-id="${o.orderId}" data-payment-id="${o.paymentId}">
          <p><strong>Order ${o.orderId}</strong></p>
          <p>User: ${o.userId}</p>
          <p>Total: ₹${o.totalAmount}</p>
          <p>Placed: ${new Date(o.createdAt).toLocaleString()}</p>
          <select class="statusSelect">
            ${STATUSES.map(
              (s) => `<option value="${s}" ${s === o.status ? "selected" : ""}>${s}</option>`
            ).join("")}
          </select>
          <button class="updateStatusBtn">Update Status</button>
          <button class="viewPaymentBtn">View Payment</button>
          <div class="paymentInfo"></div>
        </div>`
      )
      .join("");

    listEl.querySelectorAll(".updateStatusBtn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const card = e.target.closest(".product-card");
        const orderId = card.dataset.orderId;
        const status = card.querySelector(".statusSelect").value;
        try {
          await api.put(`/orders/${orderId}/status?status=${status}`);
          msg.textContent = "Order status updated.";
          msg.className = "success";
        } catch (err) {
          msg.textContent = err.response?.data?.message || "Update failed.";
          msg.className = "error";
        }
      });
    });

    listEl.querySelectorAll(".viewPaymentBtn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const card = e.target.closest(".product-card");
        const orderId = card.dataset.orderId;
        const infoEl = card.querySelector(".paymentInfo");
        try {
          const res = await api.get(`/payments/order/${orderId}`);
          infoEl.innerHTML = res.data
            .map(
              (p) => `<p>Payment ${p.paymentId} — ${p.paymentMethod} — ₹${p.amount} — <strong>${p.status}</strong></p>`
            )
            .join("");
        } catch (err) {
          infoEl.textContent = "No payment found for this order.";
        }
      });
    });
  } catch (err) {
    if (err.response?.status === 404) {
      msg.textContent = "No orders found.";
    } else {
      msg.textContent = "Failed to load orders.";
    }
  }
}

loadOrders();
