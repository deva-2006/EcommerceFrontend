import{a as m}from"./theme-CUIVG31D.js";import"./bg-effects-CAZEL-uF.js";import{r as p}from"./navbar-CdjFGaDm.js";import{s as d}from"./toast-BW1tHAZE.js";import{a as c}from"./api-N1SJr4cC.js";import"./reveal-B9sycOXA.js";const i=document.getElementById("checkoutContent"),t=document.getElementById("msg"),u=`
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
`;i.innerHTML=u;i.style.display="";await m();await p("navbar");i.innerHTML=`
  <div class="section-header mt-3" data-reveal>
    <div>
      <h2 class="section-title">Checkout</h2>
      <p class="section-subtitle">Complete your order</p>
    </div>
  </div>

  <div class="checkout-layout">
    <div>
      <div id="orderForm">
        <div class="checkout-section">
          <h3 class="checkout-section-title">
            <span class="checkout-section-number">1</span>
            Shipping Address
          </h3>
          <div class="form-group">
            <label class="form-label" for="shippingAddress">Delivery address</label>
            <textarea id="shippingAddress" class="form-textarea" rows="3" placeholder="Street, City, State, ZIP code"></textarea>
          </div>
        </div>

        <div class="checkout-section">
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
        </div>

        <button id="placeOrderBtn" class="btn btn-primary btn-lg btn-block">Place Order</button>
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
`;const v=document.getElementById("orderForm"),y=document.getElementById("paymentSection"),h=document.getElementById("orderSummary"),o=document.getElementById("placeOrderBtn"),n=document.getElementById("simulatePaymentBtn");let s=null;document.querySelectorAll(".payment-option").forEach(e=>{e.addEventListener("click",()=>{document.querySelectorAll(".payment-option").forEach(a=>a.classList.remove("selected")),e.classList.add("selected"),e.querySelector("input").checked=!0})});o.addEventListener("click",async()=>{const e=document.getElementById("shippingAddress").value.trim(),a=document.querySelector('input[name="paymentMethod"]:checked')?.value;if(!e){t.textContent="Please enter a shipping address.",t.className="error mt-2";return}o.disabled=!0,o.textContent="Placing order...";try{s=(await c.post("/orders",{shippingAddress:e,paymentMethod:a})).data,v.classList.add("hidden"),y.classList.remove("hidden"),t.textContent="",h.innerHTML=`
      <div style="padding:16px;background:var(--accent-soft);border-radius:var(--radius-sm);margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
          <span style="color:var(--text-muted);font-size:14px;">Order Total</span>
          <strong style="font-size:18px;">₹${s.totalAmount}</strong>
        </div>
        <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
          <span style="color:var(--text-muted);font-size:14px;">Status</span>
          <span class="badge badge-${s.status.toLowerCase()}">${s.status}</span>
        </div>
        <div style="display:flex;justify-content:space-between;">
          <span style="color:var(--text-muted);font-size:14px;">Payment ID</span>
          <span style="font-family:monospace;font-size:13px;">${s.paymentId}</span>
        </div>
      </div>`,d("Order placed successfully!","success")}catch(l){const r=l.response?.data?.message||l.message||"Failed to place order.";t.textContent=r,t.className="error mt-2",d(r,"error"),o.disabled=!1,o.textContent="Place Order"}});n.addEventListener("click",async()=>{if(!(!s||n.disabled)){n.disabled=!0,n.textContent="Processing payment...";try{await c.put(`/payments/${s.paymentId}/status?status=SUCCESS`),t.textContent="Payment successful! Redirecting to your orders...",t.className="success mt-2",d("Payment successful!","success"),setTimeout(()=>window.location.href="/orders.html",1200)}catch(e){const a=e.response?.data?.message||e.message||"Payment failed.";t.textContent=a,t.className="error mt-2",d(a,"error"),n.disabled=!1,n.textContent="Simulate Payment"}}});
