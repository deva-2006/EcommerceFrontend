import{a as h}from"./theme-B0SAcDWM.js";import{r as g}from"./navbar-CzCjlX-f.js";import{a as p,g as b}from"./api-BPw-NO7D.js";import"./reveal-B9sycOXA.js";const a=document.getElementById("cartContent"),n=document.getElementById("msg");let d=null;const f='<div class="skeleton skeleton-cart-item"></div>',k=`
  <div class="section-header mt-3" data-reveal>
    <div>
      <h2 class="section-title">Shopping Cart</h2>
      <p class="section-subtitle">Review your items before checkout</p>
    </div>
  </div>
  <div class="skeleton-cart-layout">
    <div class="skeleton-cart-items">${f.repeat(3)}</div>
    <div class="skeleton skeleton-cart-summary"></div>
  </div>
`;a.innerHTML=k;a.style.display="";async function w(){if(d)return d;const l=((await b()).data||[]).filter(Boolean),c=new Map;for(const i of l)i.productId&&i.imageUrl&&c.set(i.productId,i.imageUrl);return d=c,c}function I(e){return e.imageUrl?e.imageUrl:d&&e.productId&&d.get(e.productId)||"/placeholder.svg"}function q(e){if(!e.length){a.innerHTML=`
      <div class="section-header mt-3" data-reveal>
        <div>
          <h2 class="section-title">Shopping Cart</h2>
          <p class="section-subtitle">Review your items before checkout</p>
        </div>
      </div>
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        </div>
        <h3 class="empty-state-title">Your cart is empty</h3>
        <p class="empty-state-desc">Looks like you haven't added anything yet.</p>
        <a href="/home.html" class="btn btn-primary">Browse Products</a>
      </div>`;return}let l=0,c=0;const i=e.map(t=>(l+=t.totalPrice,c+=t.quantity,`
        <div class="cart-item" data-product-id="${t.productId}">
          <img src="${I(t)}" alt="${t.productName}" class="cart-item-img" onerror="this.src='/placeholder.svg'" />
          <div class="cart-item-info">
            <div class="cart-item-name">${t.productName}</div>
            <div class="cart-item-price">₹${t.price} each</div>
          </div>
          <div class="cart-item-actions">
            <div class="cart-qty-controls">
              <button class="cart-qty-btn qtyMinus" type="button">&minus;</button>
              <input type="number" min="1" value="${t.quantity}" class="cart-qty-input qtyInput" />
              <button class="cart-qty-btn qtyPlus" type="button">&plus;</button>
            </div>
            <div class="cart-item-subtotal">₹${t.totalPrice.toFixed(2)}</div>
            <button class="cart-item-remove removeBtn">Remove</button>
          </div>
        </div>`)).join(""),m=`
    <div class="cart-summary-row">
      <span>Items (${c})</span>
      <span>₹${l.toFixed(2)}</span>
    </div>
    <div class="cart-summary-row">
      <span>Shipping</span>
      <span style="color:var(--success);font-weight:600;">Free</span>
    </div>
    <div class="cart-summary-row total">
      <span>Total</span>
      <span>₹${l.toFixed(2)}</span>
    </div>`;a.innerHTML=`
    <div class="section-header mt-3" data-reveal>
      <div>
        <h2 class="section-title">Shopping Cart</h2>
        <p class="section-subtitle">Review your items before checkout</p>
      </div>
    </div>
    <div class="cart-layout">
      <div id="cartItems">${i}</div>
      <div id="cartSummary" class="cart-summary">
        <h3 class="cart-summary-title">Order Summary</h3>
        <div id="cartSummaryRows">${m}</div>
        <div class="mt-3">
          <button id="checkoutBtn" class="btn btn-primary btn-block btn-lg">Proceed to Checkout</button>
        </div>
      </div>
    </div>`,document.getElementById("checkoutBtn").addEventListener("click",()=>{window.location.href="/checkout.html"}),a.querySelectorAll(".qtyMinus").forEach(t=>{t.addEventListener("click",s=>{const r=s.target.closest(".cart-item").querySelector(".qtyInput"),o=parseInt(r.value);o>1&&(r.value=o-1)})}),a.querySelectorAll(".qtyPlus").forEach(t=>{t.addEventListener("click",s=>{const r=s.target.closest(".cart-item").querySelector(".qtyInput");r.value=parseInt(r.value)+1})}),a.querySelectorAll(".qtyInput").forEach(t=>{t.addEventListener("change",async s=>{const o=s.target.closest(".cart-item").dataset.productId,u=s.target.value;try{await p.put(`/cart/${o}?quantity=${u}`),await v()}catch(y){n.textContent=y.response?.data?.message||"Update failed.",n.className="error mt-2"}})}),a.querySelectorAll(".removeBtn").forEach(t=>{t.addEventListener("click",async s=>{const o=s.target.closest(".cart-item").dataset.productId;try{await p.delete(`/cart/${o}`),await v()}catch(u){n.textContent=u.response?.data?.message||"Remove failed.",n.className="error mt-2"}})})}async function v(){try{const e=await p.get("/cart");await w(),q(e.data)}catch(e){e.response?.status===404?(a.innerHTML=`
        <div class="section-header mt-3" data-reveal>
          <div>
            <h2 class="section-title">Shopping Cart</h2>
            <p class="section-subtitle">Review your items before checkout</p>
          </div>
        </div>
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </div>
          <h3 class="empty-state-title">Your cart is empty</h3>
          <p class="empty-state-desc">Looks like you haven't added anything yet.</p>
          <a href="/home.html" class="btn btn-primary">Browse Products</a>
        </div>`,n.textContent=""):(a.style.display="none",n.textContent="Failed to load cart — check console.")}}await Promise.all([h(),g("navbar"),v()]);
