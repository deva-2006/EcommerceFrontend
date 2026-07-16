import{a as g}from"./theme-ChtXooD_.js";import{r as f}from"./navbar-Sj1wPsMs.js";import{s as u,h as c}from"./loader-CCdczoS0.js";import{a as n,g as p}from"./api-C_GceKnI.js";import"./reveal-B9sycOXA.js";u("loader");const x=document.getElementById("detail"),i=document.getElementById("msg"),v=document.getElementById("relatedProducts"),b=document.getElementById("relatedGrid"),h=new URLSearchParams(window.location.search),d=h.get("id");function y(o,l){const e=l.filter(t=>t.productId!==d);if(e.length===0)return;const s=e.filter(t=>t.category&&t.category===o.category),a=e.filter(t=>!t.category||t.category!==o.category);for(let t=a.length-1;t>0;t--){const m=Math.floor(Math.random()*(t+1));[a[t],a[m]]=[a[m],a[t]]}const r=[...s,...a].slice(0,8);r.length!==0&&(b.innerHTML=r.map(t=>`
      <div class="bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden transition-all duration-300 flex flex-col hover:shadow-lg hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--accent)_25%,var(--border))]">
        <a href="/product.html?id=${t.productId}" class="block overflow-hidden">
          <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.name}" class="w-full aspect-[4/3] object-cover bg-[var(--surface-2)] transition-transform duration-300 hover:scale-105" onerror="this.src='/placeholder.svg'" />
        </a>
        <div class="p-4 flex flex-col flex-1">
          ${t.category?`<span class="inline-block text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] bg-[var(--accent-soft)] px-2 py-0.5 rounded mb-2 w-fit">${t.category}</span>`:""}
          <h3 class="text-base font-bold text-[var(--text)] mb-1.5 leading-tight">${t.name}</h3>
          <p class="text-[13px] text-[var(--text-muted)] mb-3 leading-relaxed line-clamp-2 flex-1">${t.description}</p>
          <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-between pt-3 border-t border-[var(--border-light)] gap-3">
            <span class="text-lg font-extrabold text-[var(--text)]">₹${t.price}</span>
            <a href="/product.html?id=${t.productId}" class="btn btn-primary btn-sm w-full sm:w-auto text-center">View Details</a>
          </div>
        </div>
      </div>`).join(""),v.style.display="")}if(!d)c("loader"),i.textContent="No product ID provided.";else try{const[,,o,l]=await Promise.all([g(),f("navbar"),n.get(`/products/${d}`).catch(e=>({failed:!0,err:e})),n.get(`/inventory/${d}`).catch(e=>({failed:!0,err:e}))]);if(c("loader"),o.failed)i.textContent="Product not found.";else{const e=o.data;let s=null,a=!1;l.failed||(s=l.data.quantity,a=s>0),x.innerHTML=`
        <div class="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-10 items-start">
          <div>
            <img src="${e.imageUrl||"/placeholder.svg"}" alt="${e.name}" class="w-full aspect-square object-cover rounded-2xl bg-[var(--surface-2)] shadow-md" onerror="this.src='/placeholder.svg'" />
          </div>
          <div class="py-2">
            ${e.category?`<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[var(--accent)] bg-[var(--accent-soft)] px-3 py-1 rounded-full mb-3">${e.category}</span>`:""}
            <h1 class="text-2xl sm:text-3xl font-bold mb-2">${e.name}</h1>
            <p class="text-[var(--text-secondary)] mb-5 leading-relaxed text-[15px]">${e.description}</p>
            <p class="text-2xl sm:text-3xl font-extrabold text-[var(--text)] mb-3">₹${e.price}</p>
            <div class="inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-1.5 rounded-full mb-6 ${a?"bg-[var(--success-soft)] text-[var(--success)]":"bg-[var(--danger-soft)] text-[var(--danger)]"}">
              <span class="w-2 h-2 rounded-full bg-current"></span>
              ${s!==null?a?`${s} in stock`:"Out of stock":"Stock info unavailable"}
            </div>
            <div class="mt-6">
              <button id="addToCartBtn" class="btn btn-primary w-full sm:w-auto py-3.5 text-base" ${a?"":"disabled"}>
                ${a?"Add to Cart":"Out of Stock"}
              </button>
            </div>
            <p id="addToCartMsg" class="mt-4"></p>
          </div>
        </div>`,document.getElementById("addToCartBtn").addEventListener("click",async()=>{const r=document.getElementById("addToCartMsg");try{await n.post("/cart",{productId:d,quantity:1}),r.textContent="Added to cart!",r.className="success mt-2"}catch(t){r.textContent=t.response?.data?.message||"Failed to add to cart.",r.className="error mt-2"}}),p().then(r=>y(e,r.data||[])).catch(()=>{})}}catch{c("loader"),i.textContent="Failed to load product — check console."}
