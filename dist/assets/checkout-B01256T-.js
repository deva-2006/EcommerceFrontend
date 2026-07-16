import{a as l}from"./theme-B-c66SD7.js";import{r as i}from"./navbar-CF7fnJ1i.js";import{s as p,h as u}from"./loader-CCdczoS0.js";import{s as o}from"./toast-BW1tHAZE.js";import{a as m}from"./api-BpjG3M43.js";import"./reveal-B9sycOXA.js";p("loader");await l();await i("navbar");u("loader");const y=document.getElementById("orderForm"),f=document.getElementById("paymentSection"),g=document.getElementById("orderSummary"),t=document.getElementById("msg"),r=document.getElementById("placeOrderBtn"),n=document.getElementById("simulatePaymentBtn");let s=null;document.querySelectorAll(".payment-option").forEach(e=>{e.addEventListener("click",()=>{document.querySelectorAll(".payment-option").forEach(a=>a.classList.remove("selected")),e.classList.add("selected"),e.querySelector("input").checked=!0})});r.addEventListener("click",async()=>{const e=document.getElementById("shippingAddress").value.trim(),a=document.querySelector('input[name="paymentMethod"]:checked')?.value;if(!e){t.textContent="Please enter a shipping address.",t.className="error mt-2";return}r.disabled=!0,r.textContent="Placing order...";try{s=(await m.post("/orders",{shippingAddress:e,paymentMethod:a})).data,y.classList.add("hidden"),f.classList.remove("hidden"),t.textContent="",g.innerHTML=`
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
      </div>`,o("Order placed successfully!","success")}catch(d){const c=d.response?.data?.message||d.message||"Failed to place order.";t.textContent=c,t.className="error mt-2",o(c,"error"),r.disabled=!1,r.textContent="Place Order"}});n.addEventListener("click",async()=>{if(!(!s||n.disabled)){n.disabled=!0,n.textContent="Processing payment...";try{await m.put(`/payments/${s.paymentId}/status?status=SUCCESS`),t.textContent="Payment successful! Redirecting to your orders...",t.className="success mt-2",o("Payment successful!","success"),setTimeout(()=>window.location.href="/orders.html",1200)}catch(e){const a=e.response?.data?.message||e.message||"Payment failed.";t.textContent=a,t.className="error mt-2",o(a,"error"),n.disabled=!1,n.textContent="Simulate Payment"}}});
