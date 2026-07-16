import{a as f}from"./theme-DtpThC1i.js";import{r as $}from"./navbar-CtEbt6ao.js";import{s as L,h as I}from"./loader-CCdczoS0.js";import{g as y}from"./api-D-JHtg8r.js";import"./reveal-B9sycOXA.js";L("loader");const h=document.getElementById("productList"),p=document.getElementById("msg"),v=document.getElementById("searchInput");let d=[],c=null;function g(r){if(r.length===0){h.innerHTML='<p style="color:var(--text-muted);text-align:center;padding:40px 0;">No products match your search.</p>';return}h.innerHTML=r.map(e=>`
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
      </div>`).join("")}function w(r){const e=r.toLowerCase().trim();return e?d.filter(a=>(a.name||"").toLowerCase().includes(e)||(a.category||"").toLowerCase().includes(e)||(a.description||"").toLowerCase().includes(e)):d}v?.addEventListener("input",()=>{g(w(v.value))});function E(r){const e=document.getElementById("heroSlideshow");if(!e)return;const a=r.slice(0,5);if(a.length===0)return;e.innerHTML=a.map((t,s)=>`
      <a href="/product.html?id=${t.productId}" class="hero-slide ${s===0?"active":""}" data-index="${s}">
        <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.name}" onerror="this.src='/placeholder.svg'" />
        <div class="hero-slide-info">
          <span class="hero-slide-name">${t.name}</span>
          <span class="hero-slide-price">₹${t.price}</span>
        </div>
      </a>`).join("")+`<div class="hero-dots">
      ${a.map((t,s)=>`<button class="hero-dot ${s===0?"active":""}" data-index="${s}"></button>`).join("")}
    </div>`;const n=e.querySelectorAll(".hero-slide"),i=e.querySelectorAll(".hero-dot");if(n.length<=1)return;let o=0;function m(t){n[o].classList.remove("active"),i[o].classList.remove("active"),o=t,n[o].classList.add("active"),i[o].classList.add("active")}function l(){m((o+1)%n.length)}c=setInterval(l,4e3),i.forEach(t=>{t.addEventListener("click",s=>{s.preventDefault(),clearInterval(c),m(Number(t.dataset.index)),c=setInterval(l,4e3)})}),e.addEventListener("mouseenter",()=>clearInterval(c)),e.addEventListener("mouseleave",()=>{c=setInterval(l,4e3)})}const[,,u]=await Promise.all([f(),$("navbar"),y().catch(r=>r)]);I("loader");u instanceof Error?p.textContent="Failed to load products — check console.":u.data.length?(d=u.data,g(d),E(d)):p.textContent="No products found.";
