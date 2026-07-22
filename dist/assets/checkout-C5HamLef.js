import{a as h}from"./theme-fXopvvLg.js";import"./bg-effects-CAZEL-uF.js";import{r as b}from"./navbar-CPq4eDNt.js";import{s as l}from"./toast-BW1tHAZE.js";import{a as u}from"./api-BrmJk7Kx.js";import"./reveal-B9sycOXA.js";const r=document.getElementById("checkoutContent"),e=document.getElementById("msg"),f=`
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
`;r.innerHTML=f;r.style.display="";await h();await b("navbar");r.innerHTML=`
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
`;const g=document.getElementById("orderForm"),k=document.getElementById("paymentSection"),x=document.getElementById("orderSummary"),i=document.getElementById("placeOrderBtn"),n=document.getElementById("simulatePaymentBtn"),y=document.getElementById("step1"),v=document.getElementById("step2"),m=document.getElementById("nextStep2Btn"),p=document.getElementById("backStep1Btn");m&&m.addEventListener("click",()=>{if(!document.getElementById("shippingAddress").value.trim()){e.textContent="Please enter a shipping address.",e.className="error mt-2";return}e.textContent="",y.classList.add("hidden"),v.classList.remove("hidden")});p&&p.addEventListener("click",()=>{v.classList.add("hidden"),y.classList.remove("hidden")});let s=null;document.querySelectorAll(".payment-option").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll(".payment-option").forEach(a=>a.classList.remove("selected")),t.classList.add("selected"),t.querySelector("input").checked=!0})});i.addEventListener("click",async()=>{const t=document.getElementById("shippingAddress").value.trim(),a=document.querySelector('input[name="paymentMethod"]:checked')?.value;if(!t){e.textContent="Please enter a shipping address.",e.className="error mt-2";return}i.disabled=!0,i.textContent="Placing order...";try{s=(await u.post("/orders",{shippingAddress:t,paymentMethod:a})).data,g.classList.add("hidden"),k.classList.remove("hidden"),e.textContent="",x.innerHTML=`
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
      </div>`,l("Order placed successfully!","success");for(let d=0;d<100;d++){const o=document.createElement("div");o.className="confetti",o.style.left=Math.random()*100+"vw",o.style.animationDelay=Math.random()*2+"s",document.body.appendChild(o),setTimeout(()=>o.remove(),4e3)}}catch(c){const d=c.response?.data?.message||c.message||"Failed to place order.";e.textContent=d,e.className="error mt-2",l(d,"error"),i.disabled=!1,i.textContent="Place Order"}});n.addEventListener("click",async()=>{if(!(!s||n.disabled)){n.disabled=!0,n.textContent="Processing payment...";try{await u.put(`/payments/${s.paymentId}/status?status=SUCCESS`),e.textContent="Payment successful! Redirecting to your orders...",e.className="success mt-2",l("Payment successful!","success"),setTimeout(()=>window.location.href="/orders.html",1200)}catch(t){const a=t.response?.data?.message||t.message||"Payment failed.";e.textContent=a,e.className="error mt-2",l(a,"error"),n.disabled=!1,n.textContent="Simulate Payment"}}});
