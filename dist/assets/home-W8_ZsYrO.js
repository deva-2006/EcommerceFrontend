import{a as b}from"./theme-CUIVG31D.js";import"./bg-effects-CAZEL-uF.js";import{r as q}from"./navbar-CdjFGaDm.js";import{g as L,a as v}from"./api-N1SJr4cC.js";import"./reveal-B9sycOXA.js";const i=document.getElementById("homeContent"),p=document.getElementById("msg");let l=[],n=new Map,u=null;const I='<div class="skeleton-product-card"><div class="skeleton skeleton-img"></div><div class="skeleton-body"><div class="skeleton" style="height:14px;width:80%"></div><div class="skeleton" style="height:12px;width:60%"></div><div class="skeleton" style="height:12px;width:30%"></div></div></div>';i.innerHTML=`
  <div class="skeleton skeleton-hero"></div>
  <div class="skeleton-product-grid">${I.repeat(6)}</div>
`;i.style.display="";async function $(e=3){for(let a=0;a<e;a++)try{return await v.get("/cart")}catch{if(a===e-1)return{data:[]};await new Promise(t=>setTimeout(t,600*(a+1)))}}async function k(){const a=(await $()).data||[];n=new Map;for(const t of a)n.set(t.productId,t)}function g(e){const a=e.querySelector(".card-qty-controls");if(!a)return;const t=a.querySelector(".card-qty-input"),r=e.dataset.productId;a.querySelector(".card-qty-minus").addEventListener("click",async()=>{const s=parseInt(t.value);if(!(s<=1)){t.value=s-1;try{await v.put(`/cart/${r}?quantity=${t.value}`),n.set(r,{...n.get(r),quantity:parseInt(t.value)})}catch{t.value=s}}}),a.querySelector(".card-qty-plus").addEventListener("click",async()=>{const s=parseInt(t.value);t.value=s+1;try{await v.put(`/cart/${r}?quantity=${t.value}`),n.set(r,{...n.get(r),quantity:parseInt(t.value)})}catch{t.value=s}})}function C(e){const a=n.get(e.productId);return a?`
      <div class="card-qty-controls">
        <button class="card-qty-btn card-qty-minus" type="button">&minus;</button>
        <input type="number" min="1" value="${a.quantity}" class="card-qty-input" />
        <button class="card-qty-btn card-qty-plus" type="button">&plus;</button>
      </div>
      <span class="card-in-cart-label">In cart</span>`:`<button class="btn btn-primary btn-sm product-card-action add-to-cart-btn" data-product-id="${e.productId}">Add to Cart</button>`}function E(e){return e.length===0?'<p style="color:var(--text-muted);text-align:center;padding:40px 0;">No products match your search.</p>':e.map(t=>`
      <div class="product-card" data-product-id="${t.productId}">
        <a href="/product.html?id=${t.productId}" class="product-card-img-link">
          <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.name}" class="product-card-img" onerror="this.src='/placeholder.svg'" />
        </a>
        <div class="product-card-body">
          ${t.category?`<span class="product-card-category">${t.category}</span>`:""}
          <h3 class="product-card-title">${t.name}</h3>
          <p class="product-card-desc">${t.description}</p>
          <div class="product-card-footer">
            <span class="product-card-price">₹${t.price}</span>
            <div class="product-card-action-wrap">${C(t)}</div>
          </div>
        </div>
      </div>`).join("")}function S(){i.querySelectorAll(".add-to-cart-btn").forEach(e=>{e.addEventListener("click",async a=>{a.preventDefault();const t=e.dataset.productId;e.disabled=!0,e.innerHTML='<span class="btn-spinner"></span> Adding...',e.classList.add("btn-loading");try{await v.post("/cart",{productId:t,quantity:1}),n.set(t,{productId:t,quantity:1}),e.classList.remove("btn-loading"),e.classList.add("btn-added"),e.innerHTML='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Added',setTimeout(()=>{const r=e.closest(".product-card-action-wrap");r&&(r.innerHTML=`
              <div class="card-qty-controls">
                <button class="card-qty-btn card-qty-minus" type="button">&minus;</button>
                <input type="number" min="1" value="1" class="card-qty-input" />
                <button class="card-qty-btn card-qty-plus" type="button">&plus;</button>
              </div>
              <span class="card-in-cart-label">In cart</span>`,g(r.closest(".product-card")))},1e3)}catch(r){e.disabled=!1,e.classList.remove("btn-loading"),e.innerHTML="Add to Cart",p.textContent=r.response?.data?.message||"Failed to add to cart.",p.className="error",setTimeout(()=>{p.textContent="",p.className=""},3e3)}})}),i.querySelectorAll(".product-card").forEach(e=>{e.querySelector(".card-qty-controls")&&g(e)})}function m(e){const a=E(e);i.innerHTML=`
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

    <div id="productList" class="product-grid">${a}</div>
  `,S(),x(e)}function w(e){const a=e.toLowerCase().trim();return a?l.filter(t=>(t.name||"").toLowerCase().includes(a)||(t.category||"").toLowerCase().includes(a)||(t.description||"").toLowerCase().includes(a)):l}function x(e){const a=document.getElementById("heroSlideshow");if(!a)return;const t=e.slice(0,5);if(t.length===0)return;a.innerHTML=t.map((c,d)=>`
      <a href="/product.html?id=${c.productId}" class="hero-slide ${d===0?"active":""}" data-index="${d}">
        <img src="${c.imageUrl||"/placeholder.svg"}" alt="${c.name}" onerror="this.src='/placeholder.svg'" />
        <div class="hero-slide-info">
          <span class="hero-slide-name">${c.name}</span>
          <span class="hero-slide-price">₹${c.price}</span>
        </div>
      </a>`).join("")+`<div class="hero-dots">
      ${t.map((c,d)=>`<button class="hero-dot ${d===0?"active":""}" data-index="${d}"></button>`).join("")}
    </div>`;const r=a.querySelectorAll(".hero-slide"),s=a.querySelectorAll(".hero-dot");if(r.length<=1)return;let o=0;function y(c){r[o].classList.remove("active"),s[o].classList.remove("active"),o=c,r[o].classList.add("active"),s[o].classList.add("active")}function h(){y((o+1)%r.length)}u=setInterval(h,4e3),s.forEach(c=>{c.addEventListener("click",d=>{d.preventDefault(),clearInterval(u),y(Number(c.dataset.index)),u=setInterval(h,4e3)})}),a.addEventListener("mouseenter",()=>clearInterval(u)),a.addEventListener("mouseleave",()=>{u=setInterval(h,4e3)})}function A(){const e=new URLSearchParams(window.location.search),a=e.get("q")||"",t=e.get("category")||"",r=document.getElementById("navSearchInput");r&&(r.value=a);let s=l;a&&(s=w(a)),t&&(s=s.filter(o=>(o.category||"").toLowerCase()===t.toLowerCase())),(a||t)&&l.length&&m(s)}const[,,f]=await Promise.all([b(),q("navbar"),L().catch(e=>e)]);f instanceof Error?(i.style.display="none",p.textContent="Failed to load products — check console."):(l=f.data||[],await k(),m(l),A());window.addEventListener("search",e=>{m(w(e.detail))});
