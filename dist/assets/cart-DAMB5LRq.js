import{a as v}from"./theme-DtpThC1i.js";import{r as h}from"./navbar-CtEbt6ao.js";import{s as g,h as p}from"./loader-CCdczoS0.js";import{a as l}from"./api-D-JHtg8r.js";import"./reveal-B9sycOXA.js";g("loader");const s=document.getElementById("cartItems"),d=document.getElementById("cartSummary"),q=document.getElementById("cartSummaryRows"),a=document.getElementById("msg"),f=document.getElementById("checkoutBtn");async function u(){try{const c=await l.get("/cart");p("loader"),w(c.data)}catch(c){p("loader"),c.response?.status===404?(s.innerHTML="",d.classList.add("hidden"),a.textContent="Your cart is empty.",a.className="text-center mt-3"):a.textContent="Failed to load cart — check console."}}function w(c){if(!c.length){s.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        </div>
        <h3 class="empty-state-title">Your cart is empty</h3>
        <p class="empty-state-desc">Looks like you haven't added anything yet.</p>
        <a href="/home.html" class="btn btn-primary">Browse Products</a>
      </div>`,d.classList.add("hidden");return}a.textContent="",d.classList.remove("hidden");let o=0,m=0;s.innerHTML=c.map(t=>(o+=t.totalPrice,m+=t.quantity,`
        <div class="cart-item" data-product-id="${t.productId}">
          <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.productName}" class="cart-item-img" onerror="this.src='/placeholder.svg'" />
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
        </div>`)).join(""),q.innerHTML=`
    <div class="cart-summary-row">
      <span>Items (${m})</span>
      <span>₹${o.toFixed(2)}</span>
    </div>
    <div class="cart-summary-row">
      <span>Shipping</span>
      <span style="color:var(--success);font-weight:600;">Free</span>
    </div>
    <div class="cart-summary-row total">
      <span>Total</span>
      <span>₹${o.toFixed(2)}</span>
    </div>`,s.querySelectorAll(".qtyMinus").forEach(t=>{t.addEventListener("click",e=>{const r=e.target.closest(".cart-item").querySelector(".qtyInput"),n=parseInt(r.value);n>1&&(r.value=n-1)})}),s.querySelectorAll(".qtyPlus").forEach(t=>{t.addEventListener("click",e=>{const r=e.target.closest(".cart-item").querySelector(".qtyInput");r.value=parseInt(r.value)+1})}),s.querySelectorAll(".qtyInput").forEach(t=>{t.addEventListener("change",async e=>{const n=e.target.closest(".cart-item").dataset.productId,i=e.target.value;try{await l.put(`/cart/${n}?quantity=${i}`),await u()}catch(y){a.textContent=y.response?.data?.message||"Update failed.",a.className="error mt-2"}})}),s.querySelectorAll(".removeBtn").forEach(t=>{t.addEventListener("click",async e=>{const n=e.target.closest(".cart-item").dataset.productId;try{await l.delete(`/cart/${n}`),await u()}catch(i){a.textContent=i.response?.data?.message||"Remove failed.",a.className="error mt-2"}})})}f.addEventListener("click",()=>{window.location.href="/checkout.html"});await Promise.all([v(),h("navbar"),u()]);
