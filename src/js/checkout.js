import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showLoader, hideLoader } from "../components/loader.js";
import { showToast } from "../components/toast.js";
import api from "./api.js";

showLoader("loader");
await requireAuth();
await renderNavbar("navbar");
hideLoader("loader");

const orderFormEl = document.getElementById("orderForm");
const paymentSectionEl = document.getElementById("paymentSection");
const orderSummaryEl = document.getElementById("orderSummary");
const msg = document.getElementById("msg");
const placeOrderBtn = document.getElementById("placeOrderBtn");
const simulatePaymentBtn = document.getElementById("simulatePaymentBtn");

let currentOrder = null;

// Payment option selection
document.querySelectorAll(".payment-option").forEach((opt) => {
  opt.addEventListener("click", () => {
    document.querySelectorAll(".payment-option").forEach((o) => o.classList.remove("selected"));
    opt.classList.add("selected");
    opt.querySelector("input").checked = true;
  });
});

placeOrderBtn.addEventListener("click", async () => {
  const shippingAddress = document.getElementById("shippingAddress").value.trim();
  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value;

  if (!shippingAddress) {
    msg.textContent = "Please enter a shipping address.";
    msg.className = "error mt-2";
    return;
  }

  placeOrderBtn.disabled = true;
  placeOrderBtn.textContent = "Placing order...";

  try {
    const res = await api.post("/orders", { shippingAddress, paymentMethod });
    currentOrder = res.data;

    orderFormEl.classList.add("hidden");
    paymentSectionEl.classList.remove("hidden");
    msg.textContent = "";

    orderSummaryEl.innerHTML = `
      <div style="padding:16px;background:var(--accent-soft);border-radius:var(--radius-sm);margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
          <span style="color:var(--text-muted);font-size:14px;">Order Total</span>
          <strong style="font-size:18px;">₹${currentOrder.totalAmount}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
          <span style="color:var(--text-muted);font-size:14px;">Status</span>
          <span class="badge badge-${currentOrder.status.toLowerCase()}">${currentOrder.status}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span style="color:var(--text-muted);font-size:14px;">Payment ID</span>
          <span style="font-family:monospace;font-size:13px;">${currentOrder.paymentId}</span>
        </div>
      </div>`;
    showToast("Order placed successfully!", "success");
  } catch (err) {
    const text = err.response?.data?.message || err.message || "Failed to place order.";
    msg.textContent = text;
    msg.className = "error mt-2";
    showToast(text, "error");
    placeOrderBtn.disabled = false;
    placeOrderBtn.textContent = "Place Order";
  }
});

simulatePaymentBtn.addEventListener("click", async () => {
  if (!currentOrder || simulatePaymentBtn.disabled) return;

  simulatePaymentBtn.disabled = true;
  simulatePaymentBtn.textContent = "Processing payment...";

  try {
    await api.put(`/payments/${currentOrder.paymentId}/status?status=SUCCESS`);
    msg.textContent = "Payment successful! Redirecting to your orders...";
    msg.className = "success mt-2";
    showToast("Payment successful!", "success");
    setTimeout(() => (window.location.href = "/orders.html"), 1200);
  } catch (err) {
    const text = err.response?.data?.message || err.message || "Payment failed.";
    msg.textContent = text;
    msg.className = "error mt-2";
    showToast(text, "error");
    simulatePaymentBtn.disabled = false;
    simulatePaymentBtn.textContent = "Simulate Payment";
  }
});
