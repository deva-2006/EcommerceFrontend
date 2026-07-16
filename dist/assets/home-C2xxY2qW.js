import{a as g}from"./theme-DTBsSWHP.js";import{r as x}from"./navbar-DOCIOlkY.js";import{s as b,h as w}from"./loader-CCdczoS0.js";import{g as $}from"./api-C93eBny5.js";import"./reveal-B9sycOXA.js";b("loader");const v=document.getElementById("productList"),h=document.getElementById("msg"),f=document.getElementById("searchInput");let l=[],n=null;function p(r){if(r.length===0){v.innerHTML='<p style="color:var(--text-muted);text-align:center;padding:40px 0;">No products match your search.</p>';return}v.innerHTML=r.map(e=>`
      <div class="bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden transition-all duration-300 flex flex-col hover:shadow-lg hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_25%,var(--border))]">
        <a href="/product.html?id=${e.productId}" class="block overflow-hidden">
          <img src="${e.imageUrl||"/placeholder.svg"}" alt="${e.name}" class="w-full aspect-[4/3] object-cover bg-[var(--surface-2)] transition-transform duration-300 hover:scale-105" onerror="this.src='/placeholder.svg'" />
        </a>
        <div class="p-4 flex flex-col flex-1">
          ${e.category?`<span class="inline-block text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] bg-[var(--accent-soft)] px-2 py-0.5 rounded mb-2 w-fit">${e.category}</span>`:""}
          <h3 class="text-base font-bold text-[var(--text)] mb-1.5 leading-tight">${e.name}</h3>
          <p class="text-[13px] text-[var(--text-muted)] mb-3 leading-relaxed line-clamp-2 flex-1">${e.description}</p>
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between pt-3 border-t border-[var(--border-light)] gap-3">
            <span class="text-lg font-extrabold text-[var(--text)]">₹${e.price}</span>
            <a href="/product.html?id=${e.productId}" class="btn btn-primary btn-sm w-full sm:w-auto text-center">View Details</a>
          </div>
        </div>
      </div>`).join("")}function L(r){const e=r.toLowerCase().trim();return e?l.filter(a=>(a.name||"").toLowerCase().includes(e)||(a.category||"").toLowerCase().includes(e)||(a.description||"").toLowerCase().includes(e)):l}f?.addEventListener("input",()=>{p(L(f.value))});function y(r){const e=document.getElementById("heroSlideshow");if(!e)return;const a=r.slice(0,5);if(a.length===0)return;e.innerHTML=a.map((t,o)=>`
      <a href="/product.html?id=${t.productId}" class="hero-slide ${o===0?"active":""}" data-index="${o}">
        <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.name}" onerror="this.src='/placeholder.svg'" />
        <div class="hero-slide-info">
          <span class="hero-slide-name">${t.name}</span>
          <span class="hero-slide-price">₹${t.price}</span>
        </div>
      </a>`).join("")+`<div class="hero-dots">
      ${a.map((t,o)=>`<button class="hero-dot ${o===0?"active":""}" data-index="${o}"></button>`).join("")}
    </div>`;const c=e.querySelectorAll(".hero-slide"),i=e.querySelectorAll(".hero-dot");if(c.length<=1)return;let s=0;function m(t){c[s].classList.remove("active"),i[s].classList.remove("active"),s=t,c[s].classList.add("active"),i[s].classList.add("active")}function d(){m((s+1)%c.length)}n=setInterval(d,4e3),i.forEach(t=>{t.addEventListener("click",o=>{o.preventDefault(),clearInterval(n),m(Number(t.dataset.index)),n=setInterval(d,4e3)})}),e.addEventListener("mouseenter",()=>clearInterval(n)),e.addEventListener("mouseleave",()=>{n=setInterval(d,4e3)})}const[,,u]=await Promise.all([g(),x("navbar"),$().catch(r=>r)]);w("loader");u instanceof Error?h.textContent="Failed to load products — check console.":u.data.length?(l=u.data,p(l),y(l)):h.textContent="No products found.";
