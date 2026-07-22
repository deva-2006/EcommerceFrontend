import{a as k}from"./theme-Bc7WlIsj.js";/* empty css              */import"./bg-effects-CAZEL-uF.js";import{r as q}from"./navbar-CUOhotpl.js";import{a as l,g as $}from"./api-Blkh-E6M.js";import"./reveal-B9sycOXA.js";const i=document.getElementById("productContent"),g=document.getElementById("msg"),w=new URLSearchParams(window.location.search),c=w.get("id"),C=`
  <div class="skeleton-detail-layout">
    <div class="skeleton skeleton-detail-img"></div>
    <div class="skeleton-detail-info">
      <div class="skeleton"></div>
      <div class="skeleton"></div>
      <div class="skeleton"></div>
      <div class="skeleton"></div>
    </div>
  </div>
`;function I(u,n){const a=n.filter(e=>e.productId!==c);if(a.length===0)return;const r=a.filter(e=>e.category&&e.category===u.category),t=a.filter(e=>!e.category||e.category!==u.category);for(let e=t.length-1;e>0;e--){const p=Math.floor(Math.random()*(e+1));[t[e],t[p]]=[t[p],t[e]]}const o=[...r,...t].slice(0,8);if(o.length===0)return;const d=o.map(e=>`
      <div class="product-card">
        <a href="/product.html?id=${e.productId}" class="product-card-img-link">
          <img src="${e.imageUrl||"/placeholder.svg"}" alt="${e.name}" class="product-card-img" onerror="this.src='/placeholder.svg'" />
        </a>
        <div class="product-card-body">
          ${e.category?`<span class="product-card-category">${e.category}</span>`:""}
          <h3 class="product-card-title">${e.name}</h3>
          <p class="product-card-desc">${e.description}</p>
          <div class="product-card-footer">
            <span class="product-card-price">₹${e.price}</span>
            <a href="/product.html?id=${e.productId}" class="btn btn-primary btn-sm product-card-action">View Details</a>
          </div>
        </div>
      </div>`).join("");i.insertAdjacentHTML("beforeend",`
    <section class="mt-3">
      <div class="section-header">
        <h3 class="section-title">You may also like</h3>
      </div>
      <div class="product-grid">${d}</div>
    </section>
  `)}function h(u){const n=u.querySelector(".product-qty-controls");if(!n)return;const a=n.querySelector(".qtyInput"),r=document.getElementById("addToCartMsg");n.querySelector(".qtyMinus").addEventListener("click",async()=>{const t=parseInt(a.value);if(!(t<=1)){a.value=t-1;try{await l.put(`/cart/${c}?quantity=${a.value}`)}catch(o){a.value=t,r.textContent=o.response?.data?.message||"Update failed.",r.className="error"}}}),n.querySelector(".qtyPlus").addEventListener("click",async()=>{const t=parseInt(a.value);a.value=t+1;try{await l.put(`/cart/${c}?quantity=${a.value}`)}catch(o){a.value=t,r.textContent=o.response?.data?.message||"Update failed.",r.className="error"}}),a.addEventListener("change",async()=>{const t=a.value;try{await l.put(`/cart/${c}?quantity=${t}`)}catch(o){r.textContent=o.response?.data?.message||"Update failed.",r.className="error"}})}if(!c)i.style.display="none",g.textContent="No product ID provided.";else{i.innerHTML=C,i.style.display="";async function u(n=3){for(let a=0;a<n;a++)try{return await l.get("/cart")}catch{if(a===n-1)return{data:[]};await new Promise(t=>setTimeout(t,600*(a+1)))}}try{const[,,n,a]=await Promise.all([k(),q("navbar"),l.get(`/products/${c}`).catch(t=>({failed:!0,err:t})),l.get(`/inventory/${c}`).catch(t=>({failed:!0,err:t}))]),r=await u();if(n.failed)i.style.display="none",g.textContent="Product not found.";else{const t=n.data;let o=null,d=!1;a.failed||(o=a.data.quantity,d=o>0);const p=(r.data||[]).find(s=>s.productId===c),m=!!p,b=p?p.quantity:0,f=d?m?`<div class="cart-qty-controls product-qty-controls">
              <button class="cart-qty-btn qtyMinus" type="button">&minus;</button>
              <input type="number" min="1" value="${b}" class="cart-qty-input qtyInput" />
              <button class="cart-qty-btn qtyPlus" type="button">&plus;</button>
            </div>
            <span class="in-cart-label">In cart</span>`:'<button id="addToCartBtn" class="btn btn-primary btn-sm">Add to Cart</button>':'<button id="addToCartBtn" class="btn btn-primary btn-sm" disabled>Out of Stock</button>';if(i.innerHTML=`
        <div class="product-detail">
          <div>
            <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.name}" class="product-detail-img" onerror="this.src='/placeholder.svg'" />
          </div>
          <div class="product-detail-info">
            ${t.category?`<span class="product-detail-category">${t.category}</span>`:""}
            <h1 class="product-detail-title">${t.name}</h1>
            <p class="product-detail-desc">${t.description}</p>
            <p class="product-detail-price">₹${t.price}</p>
            <div class="product-detail-stock ${d?"in-stock":"out-of-stock"}">
              <span class="stock-dot"></span>
              ${o!==null?d?`${o} in stock`:"Out of stock":"Stock info unavailable"}
            </div>
            <div class="product-detail-actions">
              ${f}
            </div>
            <p id="addToCartMsg"></p>
          </div>
        </div>
        <div class="mt-3" style="display:flex; gap:12px; align-items:center;">
          <a href="/home.html" class="btn btn-ghost">&larr; Back to products</a>
          <button id="shareBtn" class="btn btn-outline" aria-label="Share product link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px;"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
            Share
          </button>
        </div>`,document.getElementById("shareBtn")?.addEventListener("click",async()=>{const s={title:t.name,text:t.description,url:window.location.href};if(navigator.share)try{await navigator.share(s)}catch{}else await navigator.clipboard.writeText(window.location.href),showToast("Product link copied to clipboard!","success")}),d&&!m){const s=document.getElementById("addToCartBtn");s.addEventListener("click",async()=>{const v=document.getElementById("addToCartMsg");s.disabled=!0,s.classList.add("btn-loading"),s.innerHTML='<span class="btn-spinner"></span> Adding...';try{await l.post("/cart",{productId:c,quantity:1}),s.classList.remove("btn-loading"),s.classList.add("btn-added"),s.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Added to Cart',v.textContent="",setTimeout(()=>{const y=document.querySelector(".product-detail-actions");y&&(y.innerHTML=`
                  <div class="cart-qty-controls product-qty-controls">
                    <button class="cart-qty-btn qtyMinus" type="button">&minus;</button>
                    <input type="number" min="1" value="1" class="cart-qty-input qtyInput" />
                    <button class="cart-qty-btn qtyPlus" type="button">&plus;</button>
                  </div>
                  <span class="in-cart-label">In cart</span>`,h(y))},1e3)}catch(y){s.disabled=!1,s.classList.remove("btn-loading"),s.innerHTML="Add to Cart",v.textContent=y.response?.data?.message||"Failed to add to cart.",v.className="error"}})}m&&h(i),$().then(s=>I(t,s.data||[])).catch(()=>{})}}catch{i.style.display="none",g.textContent="Failed to load product — check console."}}
