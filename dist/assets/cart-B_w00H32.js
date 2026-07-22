import{a as k}from"./theme-CTJ2Kx7C.js";import"./bg-effects-CAZEL-uF.js";import{r as w}from"./navbar-rX0dbEJI.js";import{a as m,g as f}from"./api-0-2fa9mm.js";import"./reveal-B9sycOXA.js";const r=document.getElementById("cartContent"),l=document.getElementById("msg");let p=null;const b=`
  <div class="skeleton-cart-item">
    <div class="skeleton skeleton-cart-item-img"></div>
    <div class="skeleton-cart-item-info">
      <div class="skeleton"></div>
      <div class="skeleton"></div>
    </div>
    <div class="skeleton-cart-item-actions">
      <div class="skeleton skeleton-qty"></div>
      <div class="skeleton skeleton-subtotal"></div>
      <div class="skeleton skeleton-remove"></div>
    </div>
  </div>`,S=`
  <div class="cart-page-header">
    <div class="skeleton skeleton-back-link"></div>
    <div class="skeleton skeleton-title-row">
      <div class="skeleton skeleton-heading"></div>
      <div class="skeleton skeleton-badge"></div>
    </div>
  </div>
  <div class="skeleton-cart-layout">
    <div class="skeleton-cart-items">${b.repeat(3)}</div>
    <div class="skeleton-cart-summary-card">
      <div class="skeleton skeleton-title"></div>
      <div class="skeleton skeleton-row"></div>
      <div class="skeleton skeleton-row"></div>
      <div class="skeleton skeleton-row-total"></div>
      <div class="skeleton skeleton-btn"></div>
    </div>
  </div>
`;r.innerHTML=S;r.style.display="";async function I(){if(p)return p;const d=((await f()).data||[]).filter(Boolean),o=new Map;for(const c of d)c.productId&&c.imageUrl&&o.set(c.productId,c.imageUrl);return p=o,o}function x(e){return e.imageUrl?e.imageUrl:p&&e.productId&&p.get(e.productId)||"/placeholder.svg"}function q(e){if(!e.length){r.innerHTML=`
      <div class="cart-page-header" data-reveal>
        <a href="/home.html" class="cart-back-link">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/></svg>
          Continue Shopping
        </a>
        <h2 class="section-title">Shopping Cart</h2>
      </div>
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        </div>
        <h3 class="empty-state-title">Your cart is empty</h3>
        <p class="empty-state-desc">Looks like you haven't added anything yet. Start exploring our collection!</p>
        <a href="/home.html" class="btn btn-primary" style="margin-top:8px;">Browse Products</a>
      </div>`;return}let d=0,o=0;const c=e.map(t=>(d+=t.totalPrice,o+=t.quantity,`
        <div class="cart-item" data-product-id="${t.productId}" data-unit-price="${t.price}">
          <a href="/product.html?id=${t.productId}" class="cart-item-img-link">
            <img src="${x(t)}" alt="${t.productName}" class="cart-item-img" onerror="this.src='/placeholder.svg'" />
          </a>
          <div class="cart-item-info">
            <a href="/product.html?id=${t.productId}" class="cart-item-name">${t.productName}</a>
            <div class="cart-item-unit-price">₹${t.price.toLocaleString()} each</div>
          </div>
          <div class="cart-item-actions">
            <div class="cart-qty-controls">
              <button class="cart-qty-btn qtyMinus" type="button">&minus;</button>
              <input type="number" min="1" value="${t.quantity}" class="cart-qty-input qtyInput" />
              <button class="cart-qty-btn qtyPlus" type="button">&plus;</button>
            </div>
            <div class="cart-item-subtotal">₹${t.totalPrice.toLocaleString("en-IN",{minimumFractionDigits:2})}</div>
            <button class="cart-item-remove removeBtn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
              Remove
            </button>
          </div>
        </div>`)).join(""),g=`
    <div class="cart-summary-row">
      <span>Subtotal (${o} item${o>1?"s":""})</span>
      <span>₹${d.toLocaleString("en-IN",{minimumFractionDigits:2})}</span>
    </div>
    <div class="cart-summary-row">
      <span>Shipping</span>
      <span class="cart-summary-free">Free</span>
    </div>
    <div class="cart-summary-row" style="color: #10b981; font-weight: 500;">
      <span>Savings</span>
      <span>You're saving ₹500</span>
    </div>
    <div class="cart-summary-divider"></div>
    <div class="cart-summary-row total">
      <span>Total</span>
      <span>₹${d.toLocaleString("en-IN",{minimumFractionDigits:2})}</span>
    </div>
    <div style="font-size: 13px; color: var(--text-muted); text-align: center; margin-top: 12px;">
      Estimated delivery: 3-5 days
    </div>`;r.innerHTML=`
    <div class="cart-page-header" data-reveal>
      <a href="/home.html" class="cart-back-link">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/></svg>
        Continue Shopping
      </a>
      <div class="cart-page-title-row">
        <h2 class="section-title">Shopping Cart</h2>
        <span class="cart-item-count-badge">${o} item${o>1?"s":""}</span>
      </div>
    </div>
    <div class="cart-layout">
      <div class="cart-items-card" id="cartItems">${c}</div>
      <div id="cartSummary" class="cart-summary">
        <h3 class="cart-summary-title">Order Summary</h3>
        <div id="cartSummaryRows">${g}</div>
        <div class="mt-3">
          <button id="checkoutBtn" class="btn btn-primary btn-block btn-lg">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            Proceed to Checkout
          </button>
        </div>
        <div class="cart-summary-secure">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          Secure checkout powered by ShopVibe
        </div>
      </div>
    </div>`,document.getElementById("checkoutBtn").addEventListener("click",()=>{window.location.href="/checkout.html"});function u(){let t=0,a=0;r.querySelectorAll(".cart-item").forEach(i=>{const n=parseFloat(i.dataset.unitPrice)||0,v=parseInt(i.querySelector(".qtyInput").value)||0,y=n*v;i.querySelector(".cart-item-subtotal").textContent=`₹${y.toLocaleString("en-IN",{minimumFractionDigits:2})}`,t+=v,a+=y});const s=document.getElementById("cartSummaryRows");s&&(s.innerHTML=`
        <div class="cart-summary-row">
          <span>Subtotal (${t} item${t>1?"s":""})</span>
          <span>₹${a.toLocaleString("en-IN",{minimumFractionDigits:2})}</span>
        </div>
        <div class="cart-summary-row">
          <span>Shipping</span>
          <span class="cart-summary-free">Free</span>
        </div>
        <div class="cart-summary-row" style="color: #10b981; font-weight: 500;">
          <span>Savings</span>
          <span>You're saving ₹500</span>
        </div>
        <div class="cart-summary-divider"></div>
        <div class="cart-summary-row total">
          <span>Total</span>
          <span>₹${a.toLocaleString("en-IN",{minimumFractionDigits:2})}</span>
        </div>
        <div style="font-size: 13px; color: var(--text-muted); text-align: center; margin-top: 12px;">
          Estimated delivery: 3-5 days
        </div>`)}r.querySelectorAll(".qtyMinus").forEach(t=>{t.addEventListener("click",a=>{const s=a.target.closest(".cart-item").querySelector(".qtyInput"),i=parseInt(s.value);i>1&&(s.value=i-1,u())})}),r.querySelectorAll(".qtyPlus").forEach(t=>{t.addEventListener("click",a=>{const s=a.target.closest(".cart-item").querySelector(".qtyInput");s.value=parseInt(s.value)+1,u()})}),r.querySelectorAll(".qtyInput").forEach(t=>{t.addEventListener("change",async a=>{u();const i=a.target.closest(".cart-item").dataset.productId,n=a.target.value;try{await m.put(`/cart/${i}?quantity=${n}`),await h()}catch(v){l.textContent=v.response?.data?.message||"Update failed.",l.className="error mt-2"}})}),r.querySelectorAll(".removeBtn").forEach(t=>{t.addEventListener("click",async a=>{const s=a.target.closest(".cart-item"),i=s.dataset.productId;try{s.classList.add("swipe-delete"),await new Promise(n=>setTimeout(n,300)),await m.delete(`/cart/${i}`),await h()}catch(n){l.textContent=n.response?.data?.message||"Remove failed.",l.className="error mt-2"}})})}async function h(){try{const e=await m.get("/cart");await I(),q(e.data)}catch(e){e.response?.status===404?(r.innerHTML=`
        <div class="cart-page-header" data-reveal>
          <a href="/home.html" class="cart-back-link">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/></svg>
            Continue Shopping
          </a>
          <div class="cart-page-title-row">
            <h2 class="section-title">Shopping Cart</h2>
            <span class="cart-item-count-badge">0 items</span>
          </div>
        </div>
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </div>
          <h3 class="empty-state-title">Your cart is empty</h3>
          <p class="empty-state-desc">Looks like you haven't added anything yet. Start exploring our collection!</p>
          <a href="/home.html" class="btn btn-primary" style="margin-top:8px;">Browse Products</a>
        </div>`,l.textContent=""):(r.style.display="none",l.textContent="Failed to load cart — check console.")}}await Promise.all([k(),w("navbar"),h()]);
