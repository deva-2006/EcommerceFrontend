import{a as u}from"./theme-DjYmNXUa.js";import{r as m}from"./navbar-CutCd_1H.js";import{s as g,h as i}from"./loader-CCdczoS0.js";import{a as n,g as h}from"./api-BtwzaDyK.js";import"./reveal-B9sycOXA.js";g("loader");const y=document.getElementById("detail"),l=document.getElementById("msg"),f=document.getElementById("relatedProducts"),v=document.getElementById("relatedGrid"),$=new URLSearchParams(window.location.search),c=$.get("id");function b(d,s){const e=s.filter(t=>t.productId!==c);if(e.length===0)return;const o=e.filter(t=>t.category&&t.category===d.category),a=e.filter(t=>!t.category||t.category!==d.category);for(let t=a.length-1;t>0;t--){const p=Math.floor(Math.random()*(t+1));[a[t],a[p]]=[a[p],a[t]]}const r=[...o,...a].slice(0,8);r.length!==0&&(v.innerHTML=r.map(t=>`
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
      </div>`).join(""),f.style.display="")}if(!c)i("loader"),l.textContent="No product ID provided.";else try{const[,,d,s]=await Promise.all([u(),m("navbar"),n.get(`/products/${c}`).catch(e=>({failed:!0,err:e})),n.get(`/inventory/${c}`).catch(e=>({failed:!0,err:e}))]);if(i("loader"),d.failed)l.textContent="Product not found.";else{const e=d.data;let o=null,a=!1;s.failed||(o=s.data.quantity,a=o>0),y.innerHTML=`
        <div class="product-detail">
          <div>
            <img src="${e.imageUrl||"/placeholder.svg"}" alt="${e.name}" class="product-detail-img" onerror="this.src='/placeholder.svg'" />
          </div>
          <div class="product-detail-info">
            ${e.category?`<span class="product-detail-category">${e.category}</span>`:""}
            <h1 class="product-detail-title">${e.name}</h1>
            <p class="product-detail-desc">${e.description}</p>
            <p class="product-detail-price">₹${e.price}</p>
            <div class="product-detail-stock ${a?"in-stock":"out-of-stock"}">
              <span class="stock-dot"></span>
              ${o!==null?a?`${o} in stock`:"Out of stock":"Stock info unavailable"}
            </div>
            <button id="addToCartBtn" class="btn btn-primary btn-lg" ${a?"":"disabled"}>
              ${a?"Add to Cart":"Out of Stock"}
            </button>
            <p id="addToCartMsg" class="mt-2"></p>
          </div>
        </div>`,document.getElementById("addToCartBtn").addEventListener("click",async()=>{const r=document.getElementById("addToCartMsg");try{await n.post("/cart",{productId:c,quantity:1}),r.textContent="Added to cart!",r.className="success mt-2"}catch(t){r.textContent=t.response?.data?.message||"Failed to add to cart.",r.className="error mt-2"}}),h().then(r=>b(e,r.data||[])).catch(()=>{})}}catch{i("loader"),l.textContent="Failed to load product — check console."}
