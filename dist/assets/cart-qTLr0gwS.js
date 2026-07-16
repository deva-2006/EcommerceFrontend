import{a as h}from"./theme-oY-VIKWx.js";import{r as g}from"./navbar-BBhQwBCl.js";import{s as f,h as y}from"./loader-CCdczoS0.js";import{a as u,g as I}from"./api-Bv0y8CcI.js";import"./reveal-B9sycOXA.js";f("loader");const c=document.getElementById("cartItems"),m=document.getElementById("cartSummary"),q=document.getElementById("cartSummaryRows"),r=document.getElementById("msg"),w=document.getElementById("checkoutBtn");let d=null;async function b(){if(d)return d;const i=((await I()).data||[]).filter(Boolean),o=new Map;for(const t of i)t.productId&&t.imageUrl&&o.set(t.productId,t.imageUrl);return d=o,o}function E(e){return e.imageUrl?e.imageUrl:d&&e.productId&&d.get(e.productId)||"/placeholder.svg"}async function p(){try{const e=await u.get("/cart");await b(),y("loader"),L(e.data)}catch(e){y("loader"),e.response?.status===404?(c.innerHTML="",m.classList.add("hidden"),r.textContent="Your cart is empty.",r.className="text-center mt-3"):r.textContent="Failed to load cart — check console."}}function L(e){if(!e.length){c.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        </div>
        <h3 class="empty-state-title">Your cart is empty</h3>
        <p class="empty-state-desc">Looks like you haven't added anything yet.</p>
        <a href="/home.html" class="btn btn-primary">Browse Products</a>
      </div>`,m.classList.add("hidden");return}r.textContent="",m.classList.remove("hidden");let i=0,o=0;c.innerHTML=e.map(t=>(i+=t.totalPrice,o+=t.quantity,`
        <div class="cart-item" data-product-id="${t.productId}">
          <img src="${E(t)}" alt="${t.productName}" class="cart-item-img" onerror="this.src='/placeholder.svg'" />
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
      <span>Items (${o})</span>
      <span>₹${i.toFixed(2)}</span>
    </div>
    <div class="cart-summary-row">
      <span>Shipping</span>
      <span style="color:var(--success);font-weight:600;">Free</span>
    </div>
    <div class="cart-summary-row total">
      <span>Total</span>
      <span>₹${i.toFixed(2)}</span>
    </div>`,c.querySelectorAll(".qtyMinus").forEach(t=>{t.addEventListener("click",a=>{const s=a.target.closest(".cart-item").querySelector(".qtyInput"),n=parseInt(s.value);n>1&&(s.value=n-1)})}),c.querySelectorAll(".qtyPlus").forEach(t=>{t.addEventListener("click",a=>{const s=a.target.closest(".cart-item").querySelector(".qtyInput");s.value=parseInt(s.value)+1})}),c.querySelectorAll(".qtyInput").forEach(t=>{t.addEventListener("change",async a=>{const n=a.target.closest(".cart-item").dataset.productId,l=a.target.value;try{await u.put(`/cart/${n}?quantity=${l}`),await p()}catch(v){r.textContent=v.response?.data?.message||"Update failed.",r.className="error mt-2"}})}),c.querySelectorAll(".removeBtn").forEach(t=>{t.addEventListener("click",async a=>{const n=a.target.closest(".cart-item").dataset.productId;try{await u.delete(`/cart/${n}`),await p()}catch(l){r.textContent=l.response?.data?.message||"Remove failed.",r.className="error mt-2"}})})}w.addEventListener("click",()=>{window.location.href="/checkout.html"});await Promise.all([h(),g("navbar"),p()]);
