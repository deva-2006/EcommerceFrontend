import{a as f}from"./theme-BXJ1IU17.js";import{r as L}from"./navbar-79pULMIK.js";import{s as y,g as $,h as w,a as I}from"./api-DtN6GyGU.js";import"./reveal-B9sycOXA.js";y("loader");const h=document.getElementById("productList"),l=document.getElementById("msg");let n=[],i=null;function m(t){if(t.length===0){h.innerHTML='<p style="color:var(--text-muted);text-align:center;padding:40px 0;">No products match your search.</p>';return}h.innerHTML=t.map(e=>`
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
      </div>`).join(""),document.querySelectorAll(".add-to-cart-btn").forEach(e=>{e.addEventListener("click",async a=>{a.preventDefault();const c=e.dataset.productId,r=e.textContent;e.disabled=!0,e.innerHTML='<span class="btn-spinner"></span> Adding...',e.classList.add("btn-loading");try{await I.post("/cart",{productId:c,quantity:1}),e.innerHTML="Added ✓",setTimeout(()=>{e.disabled=!1,e.innerHTML=r,e.classList.remove("btn-loading")},1500)}catch(o){e.disabled=!1,e.innerHTML=r,e.classList.remove("btn-loading"),l.textContent=o.response?.data?.message||"Failed to add to cart.",l.className="error",setTimeout(()=>{l.textContent="",l.className=""},3e3)}})})}function g(t){const e=t.toLowerCase().trim();return e?n.filter(a=>(a.name||"").toLowerCase().includes(e)||(a.category||"").toLowerCase().includes(e)||(a.description||"").toLowerCase().includes(e)):n}function E(t){const e=document.getElementById("heroSlideshow");if(!e)return;const a=t.slice(0,5);if(a.length===0)return;e.innerHTML=a.map((s,d)=>`
      <a href="/product.html?id=${s.productId}" class="hero-slide ${d===0?"active":""}" data-index="${d}">
        <img src="${s.imageUrl||"/placeholder.svg"}" alt="${s.name}" onerror="this.src='/placeholder.svg'" />
        <div class="hero-slide-info">
          <span class="hero-slide-name">${s.name}</span>
          <span class="hero-slide-price">₹${s.price}</span>
        </div>
      </a>`).join("")+`<div class="hero-dots">
      ${a.map((s,d)=>`<button class="hero-dot ${d===0?"active":""}" data-index="${d}"></button>`).join("")}
    </div>`;const c=e.querySelectorAll(".hero-slide"),r=e.querySelectorAll(".hero-dot");if(c.length<=1)return;let o=0;function p(s){c[o].classList.remove("active"),r[o].classList.remove("active"),o=s,c[o].classList.add("active"),r[o].classList.add("active")}function u(){p((o+1)%c.length)}i=setInterval(u,4e3),r.forEach(s=>{s.addEventListener("click",d=>{d.preventDefault(),clearInterval(i),p(Number(s.dataset.index)),i=setInterval(u,4e3)})}),e.addEventListener("mouseenter",()=>clearInterval(i)),e.addEventListener("mouseleave",()=>{i=setInterval(u,4e3)})}function x(){const t=new URLSearchParams(window.location.search),e=t.get("q")||"",a=t.get("category")||"",c=document.getElementById("navSearchInput");c&&(c.value=e);let r=n;e&&(r=g(e)),a&&(r=r.filter(o=>(o.category||"").toLowerCase()===a.toLowerCase())),(e||a)&&n.length&&m(r)}const[,,v]=await Promise.all([f(),L("navbar"),$().catch(t=>t)]);w("loader");v instanceof Error?l.textContent="Failed to load products — check console.":(n=v.data||[],m(n),E(n),x());window.addEventListener("search",t=>{m(g(t.detail))});
