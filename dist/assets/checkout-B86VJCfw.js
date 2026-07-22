import{a as y}from"./theme-Bc7WlIsj.js";/* empty css              */import"./bg-effects-CAZEL-uF.js";import{r as h}from"./navbar-Bk8juZ2L.js";import{s as i}from"./toast-gioryfAq.js";import{a as l}from"./api-Blkh-E6M.js";import"./reveal-B9sycOXA.js";const c=document.getElementById("checkoutContent"),t=document.getElementById("msg"),b=`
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
`;c.innerHTML=b;c.style.display="";await y();await h("navbar");c.innerHTML=`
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
`;const g=document.getElementById("orderForm"),k=document.getElementById("paymentSection");document.getElementById("orderSummary");const n=document.getElementById("placeOrderBtn"),a=document.getElementById("simulatePaymentBtn"),u=document.getElementById("step1"),v=document.getElementById("step2"),m=document.getElementById("nextStep2Btn"),p=document.getElementById("backStep1Btn"),f=n.innerHTML;try{const e=await l.get("/cart");(!e.data||e.data.length===0)&&(i("Your cart is empty!","error"),setTimeout(()=>{window.location.href="/cart.html"},1e3))}catch{}m&&m.addEventListener("click",()=>{const e=document.getElementById("shippingAddress").value.trim();if(!e||e.length<10){t.textContent="Please enter a detailed shipping address (at least 10 characters).",t.className="error mt-2",document.getElementById("shippingAddress").focus();return}t.textContent="",u.classList.add("hidden"),v.classList.remove("hidden")});p&&p.addEventListener("click",()=>{v.classList.add("hidden"),u.classList.remove("hidden")});let d=null;document.querySelectorAll(".payment-option").forEach(e=>{e.addEventListener("click",()=>{document.querySelectorAll(".payment-option").forEach(s=>s.classList.remove("selected")),e.classList.add("selected"),e.querySelector("input").checked=!0})});n.addEventListener("click",async()=>{const e=document.getElementById("shippingAddress").value.trim(),s=document.querySelector('input[name="paymentMethod"]:checked')?.value;if(!e||e.length<10){t.textContent="Please enter a valid, detailed shipping address (at least 10 characters).",t.className="error mt-2";return}n.disabled=!0,n.textContent="Placing order...";try{d=(await l.post("/orders",{shippingAddress:e,paymentMethod:s})).data,g.classList.add("hidden"),k.classList.remove("hidden"),i("Order placed successfully! Redirecting...","success"),setTimeout(()=>{window.location.href=`/order-confirmation.html?id=${d.orderId||d.id||"1001"}`},600)}catch(o){const r=o.response?.data?.message||o.message||"Failed to place order.";t.textContent=r,t.className="error mt-2",i(r,"error"),n.disabled=!1,n.innerHTML=f}});a.addEventListener("click",async()=>{if(!(!d||a.disabled)){a.disabled=!0,a.textContent="Processing payment...";try{await l.put(`/payments/${d.paymentId}/status?status=SUCCESS`),t.textContent="Payment successful! Redirecting to your orders...",t.className="success mt-2",i("Payment successful!","success"),setTimeout(()=>window.location.href="/orders.html",1200)}catch(e){const s=e.response?.data?.message||e.message||"Payment failed.";t.textContent=s,t.className="error mt-2",i(s,"error"),a.disabled=!1,a.textContent="Simulate Payment"}}});
