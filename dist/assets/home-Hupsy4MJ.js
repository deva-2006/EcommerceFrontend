import{a as L}from"./theme-fXopvvLg.js";import"./bg-effects-CAZEL-uF.js";import{r as I,u as $}from"./navbar-CPq4eDNt.js";import{p as k,g as C,w as S,a as v}from"./api-BrmJk7Kx.js";import"./reveal-B9sycOXA.js";function E(){document.addEventListener("mouseover",t=>{const r=t.target.closest(".product-card");if(!r||r.dataset.prefetched)return;r.dataset.prefetched="true";const e=r.dataset.productId;e&&k(e)})}function x(t){t.forEach(r=>{const e=document.createElement("link");e.rel="prefetch",e.href=r,document.head.appendChild(e)})}function A(t){let r=b();return r.includes(t)?r=r.filter(e=>e!==t):r.push(t),localStorage.setItem("shopvibe_wishlist",JSON.stringify(r)),r.includes(t)}function b(){try{return JSON.parse(localStorage.getItem("shopvibe_wishlist"))||[]}catch{return[]}}function f(t){return b().includes(t)}const d=document.getElementById("homeContent"),p=document.getElementById("msg");let l=[],i=new Map,u=null;const H='<div class="skeleton-product-card"><div class="skeleton skeleton-img"></div><div class="skeleton-body"><div class="skeleton" style="height:14px;width:80%"></div><div class="skeleton" style="height:12px;width:60%"></div><div class="skeleton" style="height:12px;width:30%"></div></div></div>';d.innerHTML=`
  <div class="skeleton skeleton-hero"></div>
  <div class="skeleton-product-grid">${H.repeat(6)}</div>
`;d.style.display="";async function M(t=3){for(let r=0;r<t;r++)try{return await v.get("/cart")}catch{if(r===t-1)return{data:[]};await new Promise(e=>setTimeout(e,600*(r+1)))}}async function P(){const r=(await M()).data||[];i=new Map;for(const e of r)i.set(e.productId,e);$(r.length)}function g(t){const r=t.querySelector(".card-qty-controls");if(!r)return;const e=r.querySelector(".card-qty-input"),s=t.dataset.productId;r.querySelector(".card-qty-minus").addEventListener("click",async()=>{const a=parseInt(e.value);if(!(a<=1)){e.value=a-1;try{await v.put(`/cart/${s}?quantity=${e.value}`),i.set(s,{...i.get(s),quantity:parseInt(e.value)})}catch{e.value=a}}}),r.querySelector(".card-qty-plus").addEventListener("click",async()=>{const a=parseInt(e.value);e.value=a+1;try{await v.put(`/cart/${s}?quantity=${e.value}`),i.set(s,{...i.get(s),quantity:parseInt(e.value)})}catch{e.value=a}})}function T(t){const r=i.get(t.productId);return r?`
      <div class="card-qty-controls">
        <button class="card-qty-btn card-qty-minus" type="button">&minus;</button>
        <input type="number" min="1" value="${r.quantity}" class="card-qty-input" />
        <button class="card-qty-btn card-qty-plus" type="button">&plus;</button>
      </div>
      <span class="card-in-cart-label">In cart</span>`:`<button class="btn btn-primary btn-sm product-card-action add-to-cart-btn" data-product-id="${t.productId}">Add to Cart</button>`}function N(t){return t.length===0?'<p style="color:var(--text-muted);text-align:center;padding:40px 0;">No products match your search.</p>':t.map(e=>`
      <div class="product-card" data-product-id="${e.productId}">
        <a href="/product.html?id=${e.productId}" class="product-card-img-link">
          <img src="${e.imageUrl||"/placeholder.svg"}" alt="${e.name}" class="product-card-img" loading="lazy" onerror="this.src='/placeholder.svg'" />
        </a>
        <button class="product-card-wishlist ${f(e.productId)?"active":""}" data-product-id="${e.productId}" aria-label="Wishlist">
          <svg viewBox="0 0 24 24" fill="${f(e.productId)?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <div class="product-card-body">
          ${e.category?`<span class="product-card-category">${e.category}</span>`:""}
          <h3 class="product-card-title">${e.name}</h3>
          <p class="product-card-desc">${e.description}</p>
          <div class="product-card-footer">
            <span class="product-card-price">₹${e.price}</span>
            <div class="product-card-action-wrap">${T(e)}</div>
          </div>
        </div>
      </div>`).join("")}function B(){d.querySelectorAll(".product-card-wishlist").forEach(t=>{t.addEventListener("click",r=>{r.preventDefault();const e=t.dataset.productId,s=A(e);t.classList.toggle("active",s);const a=t.querySelector("svg");s?a.setAttribute("fill","currentColor"):a.setAttribute("fill","none")})}),E(),d.querySelectorAll(".add-to-cart-btn").forEach(t=>{t.addEventListener("click",async r=>{r.preventDefault();const e=t.dataset.productId;t.disabled=!0,t.innerHTML='<span class="btn-spinner"></span> Adding...',t.classList.add("btn-loading");try{await v.post("/cart",{productId:e,quantity:1}),i.set(e,{productId:e,quantity:1}),t.classList.remove("btn-loading"),t.classList.add("btn-added"),t.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Added',setTimeout(()=>{const s=t.closest(".product-card-action-wrap");s&&(s.innerHTML=`
              <div class="card-qty-controls">
                <button class="card-qty-btn card-qty-minus" type="button">&minus;</button>
                <input type="number" min="1" value="1" class="card-qty-input" />
                <button class="card-qty-btn card-qty-plus" type="button">&plus;</button>
              </div>
              <span class="card-in-cart-label">In cart</span>`,g(s.closest(".product-card")))},1e3)}catch(s){t.disabled=!1,t.classList.remove("btn-loading"),t.innerHTML="Add to Cart",p.textContent=s.response?.data?.message||"Failed to add to cart.",p.className="error",setTimeout(()=>{p.textContent="",p.className=""},3e3)}})}),d.querySelectorAll(".product-card").forEach(t=>{t.querySelector(".card-qty-controls")&&g(t)})}function m(t){const r=N(t);d.innerHTML=`
    <div class="hero">
      <div class="hero-orbs">
        <div class="hero-orb"></div>
        <div class="hero-orb"></div>
        <div class="hero-orb"></div>
      </div>
      <div class="hero-inner">
        <div class="hero-text">
          <h1 class="hero-title">Discover amazing products</h1>
          <p class="hero-subtitle">Browse our curated collection of trending items. Fresh picks, updated in real time.</p>
          <div class="hero-actions">
            <a href="#products" class="btn btn-primary btn-lg">Shop Now</a>
          </div>
        </div>
        <div class="hero-slideshow" id="heroSlideshow"></div>
      </div>
    </div>

    <div class="section-header" id="products" data-reveal>
      <div>
        <h2 class="section-title">Featured Products</h2>
        <p class="section-subtitle">Handpicked just for you</p>
      </div>
    </div>

    <div id="productList" class="product-grid">${r}</div>
  `,B(),j(t)}function q(t){const r=t.toLowerCase().trim();return r?l.filter(e=>(e.name||"").toLowerCase().includes(r)||(e.category||"").toLowerCase().includes(r)||(e.description||"").toLowerCase().includes(r)):l}function j(t){const r=document.getElementById("heroSlideshow");if(!r)return;const e=t.slice(0,5);if(e.length===0)return;r.innerHTML=e.map((o,n)=>`
      <a href="/product.html?id=${o.productId}" class="hero-slide ${n===0?"active":""}" data-index="${n}">
        <img src="${o.imageUrl||"/placeholder.svg"}" alt="${o.name}" onerror="this.src='/placeholder.svg'" />
        <div class="hero-slide-info">
          <span class="hero-slide-name">${o.name}</span>
          <span class="hero-slide-price">₹${o.price}</span>
        </div>
      </a>`).join("")+`<div class="hero-dots">
      ${e.map((o,n)=>`<button class="hero-dot ${n===0?"active":""}" data-index="${n}"></button>`).join("")}
    </div>`;const s=r.querySelectorAll(".hero-slide"),a=r.querySelectorAll(".hero-dot");if(s.length<=1)return;let c=0;function y(o){s[c].classList.remove("active"),a[c].classList.remove("active"),c=o,s[c].classList.add("active"),a[c].classList.add("active")}function h(){y((c+1)%s.length)}u=setInterval(h,4e3),a.forEach(o=>{o.addEventListener("click",n=>{n.preventDefault(),clearInterval(u),y(Number(o.dataset.index)),u=setInterval(h,4e3)})}),r.addEventListener("mouseenter",()=>clearInterval(u)),r.addEventListener("mouseleave",()=>{u=setInterval(h,4e3)})}function W(){const t=new URLSearchParams(window.location.search),r=t.get("q")||"",e=t.get("category")||"",s=document.getElementById("navSearchInput");s&&(s.value=r);let a=l;r&&(a=q(r)),e&&(a=a.filter(c=>(c.category||"").toLowerCase()===e.toLowerCase())),(r||e)&&l.length&&m(a)}const[,,w]=await Promise.all([L(),I("navbar"),C().catch(t=>t)]);w instanceof Error?(d.style.display="none",p.textContent="Failed to load products — check console."):(l=w.data||[],S(),x(["/cart.html","/product.html","/profile.html","/orders.html"]),await P(),m(l),W());window.addEventListener("search",t=>{m(q(t.detail))});
