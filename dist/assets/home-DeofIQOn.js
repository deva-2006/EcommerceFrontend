import{a as f}from"./theme-D70pCkUE.js";import{r as L}from"./navbar-CshZWvfa.js";import{s as y,h as $}from"./loader-CCdczoS0.js";import{g as I,a as w}from"./api-GMYwRrxN.js";import"./reveal-B9sycOXA.js";y("loader");const h=document.getElementById("productList"),c=document.getElementById("msg");let l=[],i=null;function v(a){if(a.length===0){h.innerHTML='<p style="color:var(--text-muted);text-align:center;padding:40px 0;">No products match your search.</p>';return}h.innerHTML=a.map(e=>`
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
      </div>`).join(""),document.querySelectorAll(".add-to-cart-btn").forEach(e=>{e.addEventListener("click",async t=>{t.preventDefault();const d=e.dataset.productId,n=e.textContent;e.disabled=!0,e.innerHTML='<span class="btn-spinner"></span> Adding...',e.classList.add("btn-loading");try{await w.post("/cart",{productId:d,quantity:1}),e.innerHTML="Added ✓",setTimeout(()=>{e.disabled=!1,e.innerHTML=n,e.classList.remove("btn-loading")},1500)}catch(s){e.disabled=!1,e.innerHTML=n,e.classList.remove("btn-loading"),c.textContent=s.response?.data?.message||"Failed to add to cart.",c.className="error",setTimeout(()=>{c.textContent="",c.className=""},3e3)}})})}function g(a){const e=a.toLowerCase().trim();return e?l.filter(t=>(t.name||"").toLowerCase().includes(e)||(t.category||"").toLowerCase().includes(e)||(t.description||"").toLowerCase().includes(e)):l}function x(a){const e=document.getElementById("heroSlideshow");if(!e)return;const t=a.slice(0,5);if(t.length===0)return;e.innerHTML=t.map((r,o)=>`
      <a href="/product.html?id=${r.productId}" class="hero-slide ${o===0?"active":""}" data-index="${o}">
        <img src="${r.imageUrl||"/placeholder.svg"}" alt="${r.name}" onerror="this.src='/placeholder.svg'" />
        <div class="hero-slide-info">
          <span class="hero-slide-name">${r.name}</span>
          <span class="hero-slide-price">₹${r.price}</span>
        </div>
      </a>`).join("")+`<div class="hero-dots">
      ${t.map((r,o)=>`<button class="hero-dot ${o===0?"active":""}" data-index="${o}"></button>`).join("")}
    </div>`;const d=e.querySelectorAll(".hero-slide"),n=e.querySelectorAll(".hero-dot");if(d.length<=1)return;let s=0;function p(r){d[s].classList.remove("active"),n[s].classList.remove("active"),s=r,d[s].classList.add("active"),n[s].classList.add("active")}function u(){p((s+1)%d.length)}i=setInterval(u,4e3),n.forEach(r=>{r.addEventListener("click",o=>{o.preventDefault(),clearInterval(i),p(Number(r.dataset.index)),i=setInterval(u,4e3)})}),e.addEventListener("mouseenter",()=>clearInterval(i)),e.addEventListener("mouseleave",()=>{i=setInterval(u,4e3)})}function E(){const e=new URLSearchParams(window.location.search).get("q")||"",t=document.getElementById("navSearchInput");t&&(t.value=e),e&&l.length&&v(g(e))}const[,,m]=await Promise.all([f(),L("navbar"),I().catch(a=>a)]);$("loader");m instanceof Error?c.textContent="Failed to load products — check console.":m.data.length?(l=m.data,E(),x(l),window.addEventListener("search",a=>{v(g(a.detail))})):c.textContent="No products found.";
