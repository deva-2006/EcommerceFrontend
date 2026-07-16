import{a as f}from"./theme-B0SAcDWM.js";import{r as y}from"./navbar-CzCjlX-f.js";import{g as L,a as w}from"./api-BPw-NO7D.js";import"./reveal-B9sycOXA.js";const u=document.getElementById("homeContent"),l=document.getElementById("msg");let c=[],n=null;const $='<div class="skeleton-product-card"><div class="skeleton skeleton-img"></div><div class="skeleton-body"><div class="skeleton" style="height:14px;width:80%"></div><div class="skeleton" style="height:12px;width:60%"></div><div class="skeleton" style="height:12px;width:30%"></div></div></div>';u.innerHTML=`
  <div class="skeleton skeleton-hero"></div>
  <div class="skeleton-product-grid">${$.repeat(6)}</div>
`;u.style.display="";function b(s){return s.length===0?'<p style="color:var(--text-muted);text-align:center;padding:40px 0;">No products match your search.</p>':s.map(e=>`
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
            <button class="btn btn-primary btn-sm product-card-action add-to-cart-btn" data-product-id="${e.productId}">
              Add to Cart
            </button>
          </div>
        </div>
      </div>`).join("")}function p(s){const t=b(s);u.innerHTML=`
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

    <div id="productList" class="product-grid">${t}</div>
  `,u.querySelectorAll(".add-to-cart-btn").forEach(e=>{e.addEventListener("click",async o=>{o.preventDefault();const d=e.dataset.productId,r=e.textContent;e.disabled=!0,e.innerHTML='<span class="btn-spinner"></span> Adding...',e.classList.add("btn-loading");try{await w.post("/cart",{productId:d,quantity:1}),e.innerHTML="Added ✓",setTimeout(()=>{e.disabled=!1,e.innerHTML=r,e.classList.remove("btn-loading")},1500)}catch(v){e.disabled=!1,e.innerHTML=r,e.classList.remove("btn-loading"),l.textContent=v.response?.data?.message||"Failed to add to cart.",l.className="error",setTimeout(()=>{l.textContent="",l.className=""},3e3)}})}),k(s)}function g(s){const t=s.toLowerCase().trim();return t?c.filter(e=>(e.name||"").toLowerCase().includes(t)||(e.category||"").toLowerCase().includes(t)||(e.description||"").toLowerCase().includes(t)):c}function k(s){const t=document.getElementById("heroSlideshow");if(!t)return;const e=s.slice(0,5);if(e.length===0)return;t.innerHTML=e.map((a,i)=>`
      <a href="/product.html?id=${a.productId}" class="hero-slide ${i===0?"active":""}" data-index="${i}">
        <img src="${a.imageUrl||"/placeholder.svg"}" alt="${a.name}" onerror="this.src='/placeholder.svg'" />
        <div class="hero-slide-info">
          <span class="hero-slide-name">${a.name}</span>
          <span class="hero-slide-price">₹${a.price}</span>
        </div>
      </a>`).join("")+`<div class="hero-dots">
      ${e.map((a,i)=>`<button class="hero-dot ${i===0?"active":""}" data-index="${i}"></button>`).join("")}
    </div>`;const o=t.querySelectorAll(".hero-slide"),d=t.querySelectorAll(".hero-dot");if(o.length<=1)return;let r=0;function v(a){o[r].classList.remove("active"),d[r].classList.remove("active"),r=a,o[r].classList.add("active"),d[r].classList.add("active")}function h(){v((r+1)%o.length)}n=setInterval(h,4e3),d.forEach(a=>{a.addEventListener("click",i=>{i.preventDefault(),clearInterval(n),v(Number(a.dataset.index)),n=setInterval(h,4e3)})}),t.addEventListener("mouseenter",()=>clearInterval(n)),t.addEventListener("mouseleave",()=>{n=setInterval(h,4e3)})}function I(){const s=new URLSearchParams(window.location.search),t=s.get("q")||"",e=s.get("category")||"",o=document.getElementById("navSearchInput");o&&(o.value=t);let d=c;t&&(d=g(t)),e&&(d=d.filter(r=>(r.category||"").toLowerCase()===e.toLowerCase())),(t||e)&&c.length&&p(d)}const[,,m]=await Promise.all([f(),y("navbar"),L().catch(s=>s)]);m instanceof Error?(u.style.display="none",l.textContent="Failed to load products — check console."):(c=m.data||[],p(c),I());window.addEventListener("search",s=>{p(g(s.detail))});
