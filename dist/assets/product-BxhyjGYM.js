import{a as u}from"./theme-oY-VIKWx.js";import{r as m}from"./navbar-BBhQwBCl.js";import{s as g,h as i}from"./loader-CCdczoS0.js";import{a as l,g as h}from"./api-Bv0y8CcI.js";import"./reveal-B9sycOXA.js";g("loader");const y=document.getElementById("detail"),p=document.getElementById("msg"),f=document.getElementById("relatedProducts"),v=document.getElementById("relatedGrid"),$=new URLSearchParams(window.location.search),s=$.get("id");function b(r,c){const e=c.filter(t=>t.productId!==s);if(e.length===0)return;const o=e.filter(t=>t.category&&t.category===r.category),d=e.filter(t=>!t.category||t.category!==r.category);for(let t=d.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[d[t],d[n]]=[d[n],d[t]]}const a=[...o,...d].slice(0,8);a.length!==0&&(v.innerHTML=a.map(t=>`
      <div class="product-card">
        <a href="/product.html?id=${t.productId}" class="product-card-img-link">
          <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.name}" class="product-card-img" onerror="this.src='/placeholder.svg'" />
        </a>
        <div class="product-card-body">
          ${t.category?`<span class="product-card-category">${t.category}</span>`:""}
          <h3 class="product-card-title">${t.name}</h3>
          <p class="product-card-desc">${t.description}</p>
          <div class="product-card-footer">
            <span class="product-card-price">₹${t.price}</span>
            <a href="/product.html?id=${t.productId}" class="btn btn-primary btn-sm product-card-action">View Details</a>
          </div>
        </div>
      </div>`).join(""),f.style.display="")}if(!s)i("loader"),p.textContent="No product ID provided.";else try{const[,,r,c]=await Promise.all([u(),m("navbar"),l.get(`/products/${s}`).catch(e=>({failed:!0,err:e})),l.get(`/inventory/${s}`).catch(e=>({failed:!0,err:e}))]);if(i("loader"),r.failed)p.textContent="Product not found.";else{const e=r.data;let o=null,d=!1;c.failed||(o=c.data.quantity,d=o>0),y.innerHTML=`
        <div class="product-detail">
          <div>
            <img src="${e.imageUrl||"/placeholder.svg"}" alt="${e.name}" class="product-detail-img" onerror="this.src='/placeholder.svg'" />
          </div>
          <div class="product-detail-info">
            ${e.category?`<span class="product-detail-category">${e.category}</span>`:""}
            <h1 class="product-detail-title">${e.name}</h1>
            <p class="product-detail-desc">${e.description}</p>
            <p class="product-detail-price">₹${e.price}</p>
            <div class="product-detail-stock ${d?"in-stock":"out-of-stock"}">
              <span class="stock-dot"></span>
              ${o!==null?d?`${o} in stock`:"Out of stock":"Stock info unavailable"}
            </div>
            <button id="addToCartBtn" class="btn btn-primary btn-lg" ${d?"":"disabled"}>
              ${d?"Add to Cart":"Out of Stock"}
            </button>
            <p id="addToCartMsg" class="mt-2"></p>
          </div>
        </div>`;const a=document.getElementById("addToCartBtn");a.addEventListener("click",async()=>{const t=document.getElementById("addToCartMsg");a.disabled=!0,a.innerHTML='<span class="btn-spinner"></span> Adding...',a.classList.add("btn-loading");try{await l.post("/cart",{productId:s,quantity:1}),a.innerHTML="Added ✓",t.textContent="Added to cart!",t.className="success mt-2",setTimeout(()=>{a.disabled=!1,a.innerHTML="Add to Cart",a.classList.remove("btn-loading"),t.textContent="",t.className=""},1500)}catch(n){a.disabled=!1,a.innerHTML="Add to Cart",a.classList.remove("btn-loading"),t.textContent=n.response?.data?.message||"Failed to add to cart.",t.className="error mt-2"}}),h().then(t=>b(e,t.data||[])).catch(()=>{})}}catch{i("loader"),p.textContent="Failed to load product — check console."}
