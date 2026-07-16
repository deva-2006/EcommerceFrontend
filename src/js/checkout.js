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

placeOrderBtn.addEventListener("click", async () => {
  const shippingAddress = document.getElementById("shippingAddress").value.trim();
  const paymentMethod = document.getElementById("paymentMethod").value;

  if (!shippingAddress) {
    msg.textContent = "Shipping address is required.";
    msg.className = "error";
    return;
  }

  placeOrderBtn.disabled = true;
  placeOrderBtn.textContent = "Placing order...";

  try {
    const res = await api.post("/orders", { shippingAddress, paymentMethod });
    currentOrder = res.data;

    orderFormEl.style.display = "none";
    paymentSectionEl.style.display = "block";
    msg.textContent = "";

    orderSummaryEl.innerHTML = `
      Order placed! Total: ₹${currentOrder.totalAmount}<br>
      Status: ${currentOrder.status}<br>
      Payment ID: ${currentOrder.paymentId}
    `;
    showToast("Order placed successfully.", "success");
  } catch (err) {
    const text = err.response?.data?.message || err.message || "Failed to place order.";
    msg.textContent = text;
    msg.className = "error";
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
    msg.className = "success";
    showToast("Payment successful!", "success");
    setTimeout(() => (window.location.href = "/orders.html"), 1200);
  } catch (err) {
    const text = err.response?.data?.message || err.message || "Payment failed.";
    msg.textContent = text;
    msg.className = "error";
    showToast(text, "error");
    simulatePaymentBtn.disabled = false;
    simulatePaymentBtn.textContent = "Simulate Payment";
  }
});