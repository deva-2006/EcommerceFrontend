import{a as m}from"./theme-B0SAcDWM.js";import{r as g}from"./navbar-CzCjlX-f.js";import{a as l,g as v}from"./api-BPw-NO7D.js";import"./reveal-B9sycOXA.js";const o=document.getElementById("productContent"),p=document.getElementById("msg"),h=new URLSearchParams(window.location.search),i=h.get("id"),y=`
  <div class="skeleton-detail-layout">
    <div class="skeleton skeleton-detail-img"></div>
    <div class="skeleton-detail-info">
      <div class="skeleton"></div>
      <div class="skeleton"></div>
      <div class="skeleton"></div>
      <div class="skeleton"></div>
    </div>
  </div>
`;function f(c,n){const a=n.filter(t=>t.productId!==i);if(a.length===0)return;const r=a.filter(t=>t.category&&t.category===c.category),s=a.filter(t=>!t.category||t.category!==c.category);for(let t=s.length-1;t>0;t--){const u=Math.floor(Math.random()*(t+1));[s[t],s[u]]=[s[u],s[t]]}const e=[...r,...s].slice(0,8);if(e.length===0)return;const d=e.map(t=>`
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
      </div>`).join("");o.innerHTML+=`
    <div class="mt-3">
      <a href="/home.html" class="btn btn-ghost">&larr; Back to products</a>
    </div>
    <section class="mt-3">
      <div class="section-header">
        <h3 class="section-title">You may also like</h3>
      </div>
      <div class="product-grid">${d}</div>
    </section>
  `}if(!i)o.style.display="none",p.textContent="No product ID provided.";else{o.innerHTML=y,o.style.display="";try{const[,,c,n]=await Promise.all([m(),g("navbar"),l.get(`/products/${i}`).catch(a=>({failed:!0,err:a})),l.get(`/inventory/${i}`).catch(a=>({failed:!0,err:a}))]);if(c.failed)o.style.display="none",p.textContent="Product not found.";else{const a=c.data;let r=null,s=!1;n.failed||(r=n.data.quantity,s=r>0),o.innerHTML=`
        <div class="product-detail">
          <div>
            <img src="${a.imageUrl||"/placeholder.svg"}" alt="${a.name}" class="product-detail-img" onerror="this.src='/placeholder.svg'" />
          </div>
          <div class="product-detail-info">
            ${a.category?`<span class="product-detail-category">${a.category}</span>`:""}
            <h1 class="product-detail-title">${a.name}</h1>
            <p class="product-detail-desc">${a.description}</p>
            <p class="product-detail-price">₹${a.price}</p>
            <div class="product-detail-stock ${s?"in-stock":"out-of-stock"}">
              <span class="stock-dot"></span>
              ${r!==null?s?`${r} in stock`:"Out of stock":"Stock info unavailable"}
            </div>
            <button id="addToCartBtn" class="btn btn-primary btn-lg" ${s?"":"disabled"}>
              ${s?"Add to Cart":"Out of Stock"}
            </button>
            <p id="addToCartMsg" class="mt-2"></p>
          </div>
        </div>
        <div class="mt-3">
          <a href="/home.html" class="btn btn-ghost">&larr; Back to products</a>
        </div>`;const e=document.getElementById("addToCartBtn");e.addEventListener("click",async()=>{const d=document.getElementById("addToCartMsg");e.disabled=!0,e.innerHTML='<span class="btn-spinner"></span> Adding...',e.classList.add("btn-loading");try{await l.post("/cart",{productId:i,quantity:1}),e.innerHTML="Added ✓",d.textContent="Added to cart!",d.className="success mt-2",setTimeout(()=>{e.disabled=!1,e.innerHTML="Add to Cart",e.classList.remove("btn-loading"),d.textContent="",d.className=""},1500)}catch(t){e.disabled=!1,e.innerHTML="Add to Cart",e.classList.remove("btn-loading"),d.textContent=t.response?.data?.message||"Failed to add to cart.",d.className="error mt-2"}}),v().then(d=>f(a,d.data||[])).catch(()=>{})}}catch{o.style.display="none",p.textContent="Failed to load product — check console."}}
