import{a as c}from"./theme-D6zpCOSe.js";import{r as o}from"./navbar-BNoOiMFQ.js";import{s as e,h as s}from"./loader-CCdczoS0.js";import{g as d}from"./api-B7m6n-MZ.js";e("loader");const i=document.getElementById("productList"),t=document.getElementById("msg"),[,,a]=await Promise.all([c(),o("navbar"),d().catch(r=>r)]);s("loader");a instanceof Error?t.textContent="Failed to load products — check console.":a.data.length?i.innerHTML=a.data.map(r=>`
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
      </div>`).join(""):t.textContent="No products found.";
