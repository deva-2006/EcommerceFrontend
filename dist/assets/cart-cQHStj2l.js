import{a as x}from"./theme-ChtXooD_.js";import{r as h}from"./navbar-Sj1wPsMs.js";import{s as y,h as v}from"./loader-CCdczoS0.js";import{a as l}from"./api-C_GceKnI.js";import"./reveal-B9sycOXA.js";y("loader");const s=document.getElementById("cartItems"),i=document.getElementById("cartSummary"),b=document.getElementById("cartSummaryRows"),r=document.getElementById("msg"),f=document.getElementById("checkoutBtn");async function u(){try{const o=await l.get("/cart");v("loader"),g(o.data)}catch(o){v("loader"),o.response?.status===404?(s.innerHTML="",i.classList.add("hidden"),r.textContent="Your cart is empty.",r.className="text-center mt-3"):r.textContent="Failed to load cart — check console."}}function g(o){if(!o.length){s.innerHTML=`
      <div class="text-center py-16 px-5 text-[var(--text-muted)]">
        <div class="w-16 h-16 rounded-full bg-[var(--surface-2)] flex items-center justify-center mx-auto mb-4 text-[28px]">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        </div>
        <h3 class="text-lg font-bold text-[var(--text)] mb-1.5">Your cart is empty</h3>
        <p class="text-sm mb-5">Looks like you haven't added anything yet.</p>
        <a href="/home.html" class="btn btn-primary">Browse Products</a>
      </div>`,i.classList.add("hidden");return}r.textContent="",i.classList.remove("hidden");let c=0,m=0;s.innerHTML=o.map(t=>(c+=t.totalPrice,m+=t.quantity,`
        <div class="flex gap-4 py-4 border-b border-[var(--border-light)] last:border-b-0" data-product-id="${t.productId}">
          <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.productName}" class="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover bg-[var(--surface-2)] shrink-0" onerror="this.src='/placeholder.svg'" />
          <div class="flex-1 min-w-0">
            <div class="font-semibold text-[15px] text-[var(--text)] mb-1 truncate">${t.productName}</div>
            <div class="text-sm text-[var(--text-muted)] mb-3">₹${t.price} each</div>
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center border-[1.5px] border-[var(--border)] rounded-lg overflow-hidden">
                <button class="cart-qty-btn qtyMinus w-10 h-10 border-none bg-[var(--surface)] text-[var(--text)] text-base cursor-pointer flex items-center justify-center hover:bg-[var(--surface-hover)]" type="button">&minus;</button>
                <input type="number" min="1" value="${t.quantity}" class="cart-qty-input qtyInput w-12 h-10 border-none border-x border-x-[var(--border)] text-center text-sm font-semibold bg-[var(--surface)] text-[var(--text)] outline-none" />
                <button class="cart-qty-btn qtyPlus w-10 h-10 border-none bg-[var(--surface)] text-[var(--text)] text-base cursor-pointer flex items-center justify-center hover:bg-[var(--surface-hover)]" type="button">&plus;</button>
              </div>
              <div class="flex items-center gap-3">
                <span class="font-bold text-base text-[var(--text)] whitespace-nowrap">₹${t.totalPrice.toFixed(2)}</span>
                <button class="removeBtn text-xs text-[var(--text-muted)] bg-none border-none cursor-pointer px-2 py-1 rounded hover:text-[var(--danger)] hover:bg-[var(--danger-soft)]">Remove</button>
              </div>
            </div>
          </div>
        </div>`)).join(""),b.innerHTML=`
    <div class="cart-summary-row">
      <span>Items (${m})</span>
      <span>₹${c.toFixed(2)}</span>
    </div>
    <div class="cart-summary-row">
      <span>Shipping</span>
      <span style="color:var(--success);font-weight:600;">Free</span>
    </div>
    <div class="cart-summary-row total">
      <span>Total</span>
      <span>₹${c.toFixed(2)}</span>
    </div>`,s.querySelectorAll(".qtyMinus").forEach(t=>{t.addEventListener("click",e=>{const a=e.target.closest(".cart-item").querySelector(".qtyInput"),n=parseInt(a.value);n>1&&(a.value=n-1)})}),s.querySelectorAll(".qtyPlus").forEach(t=>{t.addEventListener("click",e=>{const a=e.target.closest(".cart-item").querySelector(".qtyInput");a.value=parseInt(a.value)+1})}),s.querySelectorAll(".qtyInput").forEach(t=>{t.addEventListener("change",async e=>{const n=e.target.closest(".cart-item").dataset.productId,d=e.target.value;try{await l.put(`/cart/${n}?quantity=${d}`),await u()}catch(p){r.textContent=p.response?.data?.message||"Update failed.",r.className="error mt-2"}})}),s.querySelectorAll(".removeBtn").forEach(t=>{t.addEventListener("click",async e=>{const n=e.target.closest(".cart-item").dataset.productId;try{await l.delete(`/cart/${n}`),await u()}catch(d){r.textContent=d.response?.data?.message||"Remove failed.",r.className="error mt-2"}})})}f.addEventListener("click",()=>{window.location.href="/checkout.html"});await Promise.all([x(),h("navbar"),u()]);
