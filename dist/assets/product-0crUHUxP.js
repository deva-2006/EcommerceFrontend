import{a as p}from"./theme-Dx3vJTUg.js";import{r as u}from"./navbar-BaYu_fIL.js";import{s as m,h as c}from"./loader-CCdczoS0.js";import{a as r}from"./api-DPWiTLUh.js";m("loader");const g=document.getElementById("detail"),n=document.getElementById("msg"),f=new URLSearchParams(window.location.search),d=f.get("id");if(!d)c("loader"),n.textContent="No product ID provided.";else try{const[,,s,i]=await Promise.all([p(),u("navbar"),r.get(`/products/${d}`).catch(t=>({failed:!0,err:t})),r.get(`/inventory/${d}`).catch(t=>({failed:!0,err:t}))]);if(c("loader"),s.failed)n.textContent="Product not found.";else{const t=s.data;let e=null,a=!1;i.failed||(e=i.data.quantity,a=e>0),g.innerHTML=`
        <div class="product-detail">
          <div>
            <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.name}" class="product-detail-img" onerror="this.src='/placeholder.svg'" />
          </div>
          <div class="product-detail-info">
            ${t.category?`<span class="product-detail-category">${t.category}</span>`:""}
            <h1 class="product-detail-title">${t.name}</h1>
            <p class="product-detail-desc">${t.description}</p>
            <p class="product-detail-price">₹${t.price}</p>
            <div class="product-detail-stock ${a?"in-stock":"out-of-stock"}">
              <span class="stock-dot"></span>
              ${e!==null?a?`${e} in stock`:"Out of stock":"Stock info unavailable"}
            </div>
            <button id="addToCartBtn" class="btn btn-primary btn-lg" ${a?"":"disabled"}>
              ${a?"Add to Cart":"Out of Stock"}
            </button>
            <p id="addToCartMsg" class="mt-2"></p>
          </div>
        </div>`,document.getElementById("addToCartBtn").addEventListener("click",async()=>{const o=document.getElementById("addToCartMsg");try{await r.post("/cart",{productId:d,quantity:1}),o.textContent="Added to cart!",o.className="success mt-2"}catch(l){o.textContent=l.response?.data?.message||"Failed to add to cart.",o.className="error mt-2"}})}}catch{c("loader"),n.textContent="Failed to load product — check console."}
