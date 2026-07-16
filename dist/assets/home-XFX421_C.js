import{a as o}from"./theme-DceSQqNL.js";import{r as c}from"./navbar-DhlOPAD4.js";import{s as e,h as s}from"./loader-CCdczoS0.js";import{g as d}from"./api-MJXhU_F_.js";import"./reveal-B9sycOXA.js";e("loader");const i=document.getElementById("productList"),a=document.getElementById("msg"),[,,t]=await Promise.all([o(),c("navbar"),d().catch(r=>r)]);s("loader");t instanceof Error?a.textContent="Failed to load products — check console.":t.data.length?i.innerHTML=t.data.map(r=>`
      <div class="product-card">
        <img src="${r.imageUrl||"/placeholder.svg"}" alt="${r.name}" class="product-card-img" onerror="this.src='/placeholder.svg'" />
        <div class="product-card-body">
          ${r.category?`<span class="product-card-category">${r.category}</span>`:""}
          <h3 class="product-card-title">${r.name}</h3>
          <p class="product-card-desc">${r.description}</p>
          <div class="product-card-footer">
            <span class="product-card-price">₹${r.price}</span>
            <a href="/product.html?id=${r.productId}" class="btn btn-primary btn-sm product-card-action">View Details</a>
          </div>
        </div>
      </div>`).join(""):a.textContent="No products found.";
