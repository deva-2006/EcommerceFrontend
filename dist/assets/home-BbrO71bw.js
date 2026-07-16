import{a as f}from"./theme-oY-VIKWx.js";import{r as L}from"./navbar-BBhQwBCl.js";import{s as y,h as $}from"./loader-CCdczoS0.js";import{g as I,a as w}from"./api-Bv0y8CcI.js";import"./reveal-B9sycOXA.js";y("loader");const p=document.getElementById("productList"),l=document.getElementById("msg");let n=[],i=null;function h(a){if(a.length===0){p.innerHTML='<p style="color:var(--text-muted);text-align:center;padding:40px 0;">No products match your search.</p>';return}p.innerHTML=a.map(e=>`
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
      </div>`).join(""),document.querySelectorAll(".add-to-cart-btn").forEach(e=>{e.addEventListener("click",async t=>{t.preventDefault();const c=e.dataset.productId,d=e.textContent;e.disabled=!0,e.innerHTML='<span class="btn-spinner"></span> Adding...',e.classList.add("btn-loading");try{await w.post("/cart",{productId:c,quantity:1}),e.innerHTML="Added ✓",setTimeout(()=>{e.disabled=!1,e.innerHTML=d,e.classList.remove("btn-loading")},1500)}catch(s){e.disabled=!1,e.innerHTML=d,e.classList.remove("btn-loading"),l.textContent=s.response?.data?.message||"Failed to add to cart.",l.className="error",setTimeout(()=>{l.textContent="",l.className=""},3e3)}})})}function v(a){const e=a.toLowerCase().trim();return e?n.filter(t=>(t.name||"").toLowerCase().includes(e)||(t.category||"").toLowerCase().includes(e)||(t.description||"").toLowerCase().includes(e)):n}function E(a){const e=document.getElementById("heroSlideshow");if(!e)return;const t=a.slice(0,5);if(t.length===0)return;e.innerHTML=t.map((r,o)=>`
      <a href="/product.html?id=${r.productId}" class="hero-slide ${o===0?"active":""}" data-index="${o}">
        <img src="${r.imageUrl||"/placeholder.svg"}" alt="${r.name}" onerror="this.src='/placeholder.svg'" />
        <div class="hero-slide-info">
          <span class="hero-slide-name">${r.name}</span>
          <span class="hero-slide-price">₹${r.price}</span>
        </div>
      </a>`).join("")+`<div class="hero-dots">
      ${t.map((r,o)=>`<button class="hero-dot ${o===0?"active":""}" data-index="${o}"></button>`).join("")}
    </div>`;const c=e.querySelectorAll(".hero-slide"),d=e.querySelectorAll(".hero-dot");if(c.length<=1)return;let s=0;function m(r){c[s].classList.remove("active"),d[s].classList.remove("active"),s=r,c[s].classList.add("active"),d[s].classList.add("active")}function u(){m((s+1)%c.length)}i=setInterval(u,4e3),d.forEach(r=>{r.addEventListener("click",o=>{o.preventDefault(),clearInterval(i),m(Number(r.dataset.index)),i=setInterval(u,4e3)})}),e.addEventListener("mouseenter",()=>clearInterval(i)),e.addEventListener("mouseleave",()=>{i=setInterval(u,4e3)})}function x(){const e=new URLSearchParams(window.location.search).get("q")||"",t=document.getElementById("navSearchInput");t&&(t.value=e),e&&n.length&&h(v(e))}const[,,g]=await Promise.all([f(),L("navbar"),I().catch(a=>a)]);$("loader");g instanceof Error&&(l.textContent="Failed to load products — check console.",n=[]);n=g.data||[];E(n);x();window.addEventListener("search",a=>{h(v(a.detail))});
