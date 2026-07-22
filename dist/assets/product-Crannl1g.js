import{a as q}from"./theme-CUIVG31D.js";import"./bg-effects-CAZEL-uF.js";import{r as k}from"./navbar-CdjFGaDm.js";import{a as l,g as $}from"./api-N1SJr4cC.js";import"./reveal-B9sycOXA.js";const d=document.getElementById("productContent"),g=document.getElementById("msg"),C=new URLSearchParams(window.location.search),o=C.get("id"),I=`
  <div class="skeleton-detail-layout">
    <div class="skeleton skeleton-detail-img"></div>
    <div class="skeleton-detail-info">
      <div class="skeleton"></div>
      <div class="skeleton"></div>
      <div class="skeleton"></div>
      <div class="skeleton"></div>
    </div>
  </div>
`;function w(u,n){const e=n.filter(a=>a.productId!==o);if(e.length===0)return;const r=e.filter(a=>a.category&&a.category===u.category),t=e.filter(a=>!a.category||a.category!==u.category);for(let a=t.length-1;a>0;a--){const p=Math.floor(Math.random()*(a+1));[t[a],t[p]]=[t[p],t[a]]}const c=[...r,...t].slice(0,8);if(c.length===0)return;const i=c.map(a=>`
      <div class="product-card">
        <a href="/product.html?id=${a.productId}" class="product-card-img-link">
          <img src="${a.imageUrl||"/placeholder.svg"}" alt="${a.name}" class="product-card-img" onerror="this.src='/placeholder.svg'" />
        </a>
        <div class="product-card-body">
          ${a.category?`<span class="product-card-category">${a.category}</span>`:""}
          <h3 class="product-card-title">${a.name}</h3>
          <p class="product-card-desc">${a.description}</p>
          <div class="product-card-footer">
            <span class="product-card-price">₹${a.price}</span>
            <a href="/product.html?id=${a.productId}" class="btn btn-primary btn-sm product-card-action">View Details</a>
          </div>
        </div>
      </div>`).join("");d.insertAdjacentHTML("beforeend",`
    <div class="mt-3">
      <a href="/home.html" class="btn btn-ghost">&larr; Back to products</a>
    </div>
    <section class="mt-3">
      <div class="section-header">
        <h3 class="section-title">You may also like</h3>
      </div>
      <div class="product-grid">${i}</div>
    </section>
  `)}function h(u){const n=u.querySelector(".product-qty-controls");if(!n)return;const e=n.querySelector(".qtyInput"),r=document.getElementById("addToCartMsg");n.querySelector(".qtyMinus").addEventListener("click",async()=>{const t=parseInt(e.value);if(!(t<=1)){e.value=t-1;try{await l.put(`/cart/${o}?quantity=${e.value}`)}catch(c){e.value=t,r.textContent=c.response?.data?.message||"Update failed.",r.className="error"}}}),n.querySelector(".qtyPlus").addEventListener("click",async()=>{const t=parseInt(e.value);e.value=t+1;try{await l.put(`/cart/${o}?quantity=${e.value}`)}catch(c){e.value=t,r.textContent=c.response?.data?.message||"Update failed.",r.className="error"}}),e.addEventListener("change",async()=>{const t=e.value;try{await l.put(`/cart/${o}?quantity=${t}`)}catch(c){r.textContent=c.response?.data?.message||"Update failed.",r.className="error"}})}if(!o)d.style.display="none",g.textContent="No product ID provided.";else{d.innerHTML=I,d.style.display="";async function u(n=3){for(let e=0;e<n;e++)try{return await l.get("/cart")}catch{if(e===n-1)return{data:[]};await new Promise(t=>setTimeout(t,600*(e+1)))}}try{const[,,n,e]=await Promise.all([q(),k("navbar"),l.get(`/products/${o}`).catch(t=>({failed:!0,err:t})),l.get(`/inventory/${o}`).catch(t=>({failed:!0,err:t}))]),r=await u();if(n.failed)d.style.display="none",g.textContent="Product not found.";else{const t=n.data;let c=null,i=!1;e.failed||(c=e.data.quantity,i=c>0);const p=(r.data||[]).find(s=>s.productId===o),m=!!p,b=p?p.quantity:0,f=i?m?`<div class="cart-qty-controls product-qty-controls">
              <button class="cart-qty-btn qtyMinus" type="button">&minus;</button>
              <input type="number" min="1" value="${b}" class="cart-qty-input qtyInput" />
              <button class="cart-qty-btn qtyPlus" type="button">&plus;</button>
            </div>
            <span class="in-cart-label">In cart</span>`:'<button id="addToCartBtn" class="btn btn-primary btn-sm">Add to Cart</button>':'<button id="addToCartBtn" class="btn btn-primary btn-sm" disabled>Out of Stock</button>';if(d.innerHTML=`
        <div class="product-detail">
          <div>
            <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.name}" class="product-detail-img" onerror="this.src='/placeholder.svg'" />
          </div>
          <div class="product-detail-info">
            ${t.category?`<span class="product-detail-category">${t.category}</span>`:""}
            <h1 class="product-detail-title">${t.name}</h1>
            <p class="product-detail-desc">${t.description}</p>
            <p class="product-detail-price">₹${t.price}</p>
            <div class="product-detail-stock ${i?"in-stock":"out-of-stock"}">
              <span class="stock-dot"></span>
              ${c!==null?i?`${c} in stock`:"Out of stock":"Stock info unavailable"}
            </div>
            <div class="product-detail-actions">
              ${f}
            </div>
            <p id="addToCartMsg"></p>
          </div>
        </div>
        <div class="mt-3">
          <a href="/home.html" class="btn btn-ghost">&larr; Back to products</a>
        </div>`,i&&!m){const s=document.getElementById("addToCartBtn");s.addEventListener("click",async()=>{const v=document.getElementById("addToCartMsg");s.disabled=!0,s.classList.add("btn-loading"),s.innerHTML='<span class="btn-spinner"></span> Adding...';try{await l.post("/cart",{productId:o,quantity:1}),s.classList.remove("btn-loading"),s.classList.add("btn-added"),s.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Added to Cart',v.textContent="",setTimeout(()=>{const y=document.querySelector(".product-detail-actions");y&&(y.innerHTML=`
                  <div class="cart-qty-controls product-qty-controls">
                    <button class="cart-qty-btn qtyMinus" type="button">&minus;</button>
                    <input type="number" min="1" value="1" class="cart-qty-input qtyInput" />
                    <button class="cart-qty-btn qtyPlus" type="button">&plus;</button>
                  </div>
                  <span class="in-cart-label">In cart</span>`,h(y))},1e3)}catch(y){s.disabled=!1,s.classList.remove("btn-loading"),s.innerHTML="Add to Cart",v.textContent=y.response?.data?.message||"Failed to add to cart.",v.className="error"}})}m&&h(d),$().then(s=>w(t,s.data||[])).catch(()=>{})}}catch{d.style.display="none",g.textContent="Failed to load product — check console."}}
