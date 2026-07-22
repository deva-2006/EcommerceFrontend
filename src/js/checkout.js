import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showToast } from "../components/toast.js";
import api from "./api.js";

const contentEl = document.getElementById("checkoutContent");
const msg = document.getElementById("msg");

const skCheckout = `
  <div class="section-header mt-3" data-reveal>
    <div>
      <h2 class="section-title">Checkout</h2>
      <p class="section-subtitle">Complete your order</p>
    </div>
  </div>
  <div class="checkout-layout">
    <div>
      <div class="skeleton-form-fields">
        <div class="skeleton-form-field">
          <div class="skeleton skeleton-label"></div>
          <div class="skeleton skeleton-textarea"></div>
        </div>
        <div class="skeleton-form-field">
          <div class="skeleton skeleton-label"></div>
          <div class="skeleton skeleton-input"></div>
        </div>
        <div class="skeleton skeleton-btn"></div>
      </div>
    </div>
    <div>
      <div class="skeleton skeleton-cart-summary"></div>
    </div>
  </div>
`;

contentEl.innerHTML = skCheckout;
contentEl.style.display = "";

await requireAuth();
await renderNavbar("navbar");

contentEl.innerHTML = `
  <div class="section-header mt-3" data-reveal>
    <div>
      <h2 class="section-title">Checkout</h2>
      <p class="section-subtitle">Complete your order</p>
    </div>
  </div>

  <div class="checkout-layout">
    <div>
      <div id="orderForm">
        <div class="checkout-section" id="step1">
          <h3 class="checkout-section-title">
            <span class="checkout-section-number">1</span>
            Shipping Address
          </h3>
          <div class="form-group">
            <label class="form-label" for="shippingAddress">Delivery address</label>
            <textarea id="shippingAddress" class="form-textarea" rows="3" placeholder="Street, City, State, ZIP code"></textarea>
          </div>
          <button id="nextStep2Btn" class="btn btn-primary btn-lg btn-block mt-3">Continue to Payment</button>
        </div>

        <div class="checkout-section hidden" id="step2">
          <h3 class="checkout-section-title">
            <span class="checkout-section-number">2</span>
            Payment Method
          </h3>
          <div class="form-group">
            <label class="form-label">Select payment</label>
            <div class="payment-options">
              <label class="payment-option selected" data-method="CREDIT_CARD">
                <input type="radio" name="paymentMethod" value="CREDIT_CARD" checked />
                <div class="payment-option-label">Credit Card</div>
              </label>
              <label class="payment-option" data-method="DEBIT_CARD">
                <input type="radio" name="paymentMethod" value="DEBIT_CARD" />
                <div class="payment-option-label">Debit Card</div>
              </label>
              <label class="payment-option" data-method="UPI">
                <input type="radio" name="paymentMethod" value="UPI" />
                <div class="payment-option-label">UPI</div>
              </label>
            </div>
          </div>
          <div style="display: flex; gap: 8px; margin-top: 16px;">
            <button id="backStep1Btn" class="btn btn-outline" style="flex: 1;">Back</button>
            <button id="placeOrderBtn" class="btn btn-primary" style="flex: 2;">Place Order</button>
          </div>
        </div>
      </div>

      <div id="paymentSection" class="hidden mt-3">
        <div class="checkout-section">
          <h3 class="checkout-section-title">
            <span class="checkout-section-number">3</span>
            Payment
          </h3>
          <div id="orderSummary" class="mb-3"></div>
          <button id="simulatePaymentBtn" class="btn btn-success btn-lg btn-block">Simulate Payment</button>
        </div>
      </div>
    </div>

    <div class="order-summary-card">
      <h3 class="cart-summary-title">Order Summary</h3>
      <p class="text-center" style="color:var(--text-muted);font-size:14px;">Review items in your cart before placing the order.</p>
    </div>
  </div>
`;

const orderFormEl = document.getElementById("orderForm");
const paymentSectionEl = document.getElementById("paymentSection");
const orderSummaryEl = document.getElementById("orderSummary");
const placeOrderBtn = document.getElementById("placeOrderBtn");
const simulatePaymentBtn = document.getElementById("simulatePaymentBtn");

const step1El = document.getElementById("step1");
const step2El = document.getElementById("step2");
const nextStep2Btn = document.getElementById("nextStep2Btn");
const backStep1Btn = document.getElementById("backStep1Btn");

if (nextStep2Btn) {
  nextStep2Btn.addEventListener("click", () => {
    if (!document.getElementById("shippingAddress").value.trim()) {
      msg.textContent = "Please enter a shipping address.";
      msg.className = "error mt-2";
      return;
    }
    msg.textContent = "";
    step1El.classList.add("hidden");
    step2El.classList.remove("hidden");
  });
}
if (backStep1Btn) {
  backStep1Btn.addEventListener("click", () => {
    step2El.classList.add("hidden");
    step1El.classList.remove("hidden");
  });
}

let currentOrder = null;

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
    for (let i = 0; i < 100; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.animationDelay = Math.random() * 2 + "s";
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 4000);
    }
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
