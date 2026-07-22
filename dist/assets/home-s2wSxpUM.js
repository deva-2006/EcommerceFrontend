import{a as I}from"./theme-Bc7WlIsj.js";/* empty css              */import"./bg-effects-CAZEL-uF.js";import{r as $,u as C}from"./navbar-Bk8juZ2L.js";import{p as E,g as S,w as x,a as h}from"./api-Blkh-E6M.js";import"./reveal-B9sycOXA.js";function T(){document.addEventListener("mouseover",t=>{const r=t.target.closest(".product-card");if(!r||r.dataset.prefetched)return;r.dataset.prefetched="true";const e=r.dataset.productId;e&&E(e)})}function A(t){t.forEach(r=>{const e=document.createElement("link");e.rel="prefetch",e.href=r,document.head.appendChild(e)})}function H(t){let r=q();return r.includes(t)?r=r.filter(e=>e!==t):r.push(t),localStorage.setItem("shopvibe_wishlist",JSON.stringify(r)),r.includes(t)}function q(){try{return JSON.parse(localStorage.getItem("shopvibe_wishlist"))||[]}catch{return[]}}function g(t){return q().includes(t)}const d=document.getElementById("homeContent"),v=document.getElementById("msg");let u=[],c=new Map,p=null;const M='<div class="skeleton-product-card"><div class="skeleton skeleton-img"></div><div class="skeleton-body"><div class="skeleton" style="height:14px;width:80%"></div><div class="skeleton" style="height:12px;width:60%"></div><div class="skeleton" style="height:12px;width:30%"></div></div></div>';d.innerHTML=`
  <div class="skeleton skeleton-hero"></div>
  <div class="skeleton-product-grid">${M.repeat(6)}</div>
`;d.style.display="";async function P(t=3){for(let r=0;r<t;r++)try{return await h.get("/cart")}catch{if(r===t-1)return{data:[]};await new Promise(e=>setTimeout(e,600*(r+1)))}}async function B(){const r=(await P()).data||[];c=new Map;for(const e of r)c.set(e.productId,e);C(r.length)}function w(t){const r=t.querySelector(".card-qty-controls");if(!r)return;const e=r.querySelector(".card-qty-input"),s=t.dataset.productId;r.querySelector(".card-qty-minus").addEventListener("click",async()=>{const a=parseInt(e.value);if(!(a<=1)){e.value=a-1;try{await h.put(`/cart/${s}?quantity=${e.value}`),c.set(s,{...c.get(s),quantity:parseInt(e.value)})}catch{e.value=a}}}),r.querySelector(".card-qty-plus").addEventListener("click",async()=>{const a=parseInt(e.value);e.value=a+1;try{await h.put(`/cart/${s}?quantity=${e.value}`),c.set(s,{...c.get(s),quantity:parseInt(e.value)})}catch{e.value=a}})}function N(t){const r=c.get(t.productId);return r?`
      <div class="card-qty-controls">
        <button class="card-qty-btn card-qty-minus" type="button">&minus;</button>
        <input type="number" min="1" value="${r.quantity}" class="card-qty-input" />
        <button class="card-qty-btn card-qty-plus" type="button">&plus;</button>
      </div>
      <span class="card-in-cart-label">In cart</span>`:`<button class="btn btn-primary btn-sm product-card-action add-to-cart-btn" data-product-id="${t.productId}">Add to Cart</button>`}function j(t){return t.length===0?'<p style="color:var(--text-muted);text-align:center;padding:40px 0;">No products match your search.</p>':t.map(e=>`
      <div class="product-card" data-product-id="${e.productId}">
        <a href="/product.html?id=${e.productId}" class="product-card-img-link">
          <img src="${e.imageUrl||"/placeholder.svg"}" alt="${e.name}" class="product-card-img" loading="lazy" onerror="this.src='/placeholder.svg'" />
        </a>
        <button class="product-card-wishlist ${g(e.productId)?"active":""}" data-product-id="${e.productId}" aria-label="Wishlist">
          <svg viewBox="0 0 24 24" fill="${g(e.productId)?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <div class="product-card-body">
          ${e.category?`<span class="product-card-category">${e.category}</span>`:""}
          <h3 class="product-card-title">${e.name}</h3>
          <p class="product-card-desc">${e.description}</p>
          <div class="product-card-footer">
            <span class="product-card-price">₹${e.price}</span>
            <div class="product-card-action-wrap">${N(e)}</div>
          </div>
        </div>
      </div>`).join("")}function W(){d.querySelectorAll(".product-card-wishlist").forEach(t=>{t.addEventListener("click",r=>{r.preventDefault();const e=t.dataset.productId,s=H(e);t.classList.toggle("active",s);const a=t.querySelector("svg");s?a.setAttribute("fill","currentColor"):a.setAttribute("fill","none")})}),T(),d.querySelectorAll(".add-to-cart-btn").forEach(t=>{t.addEventListener("click",async r=>{r.preventDefault();const e=t.dataset.productId;t.disabled=!0,t.innerHTML='<span class="btn-spinner"></span> Adding...',t.classList.add("btn-loading");try{await h.post("/cart",{productId:e,quantity:1}),c.set(e,{productId:e,quantity:1}),t.classList.remove("btn-loading"),t.classList.add("btn-added"),t.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Added',setTimeout(()=>{const s=t.closest(".product-card-action-wrap");s&&(s.innerHTML=`
              <div class="card-qty-controls">
                <button class="card-qty-btn card-qty-minus" type="button">&minus;</button>
                <input type="number" min="1" value="1" class="card-qty-input" />
                <button class="card-qty-btn card-qty-plus" type="button">&plus;</button>
              </div>
              <span class="card-in-cart-label">In cart</span>`,w(s.closest(".product-card")))},1e3)}catch(s){t.disabled=!1,t.classList.remove("btn-loading"),t.innerHTML="Add to Cart",v.textContent=s.response?.data?.message||"Failed to add to cart.",v.className="error",setTimeout(()=>{v.textContent="",v.className=""},3e3)}})}),d.querySelectorAll(".product-card").forEach(t=>{t.querySelector(".card-qty-controls")&&w(t)})}function y(t){const r=j(t);d.innerHTML=`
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
  `,W(),D(t)}function k(t){const r=t.toLowerCase().trim();return r?u.filter(e=>(e.name||"").toLowerCase().includes(r)||(e.category||"").toLowerCase().includes(r)||(e.description||"").toLowerCase().includes(r)):u}function D(t){const r=document.getElementById("heroSlideshow");if(!r)return;const e=t.slice(0,5);if(e.length===0)return;r.innerHTML=e.map((o,n)=>`
      <a href="/product.html?id=${o.productId}" class="hero-slide ${n===0?"active":""}" data-index="${n}">
        <img src="${o.imageUrl||"/placeholder.svg"}" alt="${o.name}" onerror="this.src='/placeholder.svg'" />
        <div class="hero-slide-info">
          <span class="hero-slide-name">${o.name}</span>
          <span class="hero-slide-price">₹${o.price}</span>
        </div>
      </a>`).join("")+`<div class="hero-dots">
      ${e.map((o,n)=>`<button class="hero-dot ${n===0?"active":""}" data-index="${n}"></button>`).join("")}
    </div>`;const s=r.querySelectorAll(".hero-slide"),a=r.querySelectorAll(".hero-dot");if(s.length<=1)return;let i=0;function f(o){s[i].classList.remove("active"),a[i].classList.remove("active"),i=o,s[i].classList.add("active"),a[i].classList.add("active")}function m(){f((i+1)%s.length)}p=setInterval(m,4e3),a.forEach(o=>{o.addEventListener("click",n=>{n.preventDefault(),clearInterval(p),f(Number(o.dataset.index)),p=setInterval(m,4e3)})}),r.addEventListener("mouseenter",()=>clearInterval(p)),r.addEventListener("mouseleave",()=>{p=setInterval(m,4e3)})}function F(){const t=new URLSearchParams(window.location.search),r=t.get("q")||"",e=t.get("category")||"",s=document.getElementById("navSearchInput");s&&(s.value=r);let a=u;r&&(a=k(r)),e&&(a=a.filter(i=>(i.category||"").toLowerCase()===e.toLowerCase())),(r||e)&&u.length&&y(a)}const[,,b]=await Promise.all([I(),$("navbar"),S().catch(t=>t)]);b instanceof Error?(d.style.display="none",v.textContent="Failed to load products — check console."):(u=b.data||[],x(),A(["/cart.html","/product.html","/profile.html","/orders.html"]),await B(),y(u),F());let L=null;window.addEventListener("search",t=>{clearTimeout(L),L=setTimeout(()=>{y(k(t.detail))},250)});const l=document.createElement("button");l.className="back-to-top";l.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>';l.setAttribute("aria-label","Back to top");document.body.appendChild(l);window.addEventListener("scroll",()=>{window.scrollY>400?l.classList.add("visible"):l.classList.remove("visible")});l.addEventListener("click",()=>{window.scrollTo({top:0,behavior:"smooth"})});
