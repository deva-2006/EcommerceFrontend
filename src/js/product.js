import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showLoader, hideLoader } from "../components/loader.js";
import api, { getProductsCached } from "./api.js";

showLoader("loader");

const detailEl = document.getElementById("detail");
const msg = document.getElementById("msg");
const relatedSection = document.getElementById("relatedProducts");
const relatedGrid = document.getElementById("relatedGrid");

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

function renderRelated(currentProduct, allProducts) {
  const others = allProducts.filter((p) => p.productId !== productId);
  if (others.length === 0) return;

  const sameCategory = others.filter((p) => p.category && p.category === currentProduct.category);
  const rest = others.filter((p) => !p.category || p.category !== currentProduct.category);

  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }

  const related = [...sameCategory, ...rest].slice(0, 8);
  if (related.length === 0) return;

  relatedGrid.innerHTML = related
    .map(
      (p) => `
      <div class="product-card">
        <a href="/product.html?id=${p.productId}" class="product-card-img-link">
          <img src="${p.imageUrl || '/placeholder.svg'}" alt="${p.name}" class="product-card-img" onerror="this.src='/placeholder.svg'" />
        </a>
        <div class="product-card-body">
          ${p.category ? `<span class="product-card-category">${p.category}</span>` : ""}
          <h3 class="product-card-title">${p.name}</h3>
          <p class="product-card-desc">${p.description}</p>
          <div class="product-card-footer">
            <span class="product-card-price">₹${p.price}</span>
            <a href="/product.html?id=${p.productId}" class="btn btn-primary btn-sm product-card-action">View Details</a>
          </div>
        </div>
      </div>`
    )
    .join("");

  relatedSection.style.display = "";
}

if (!productId) {
  hideLoader("loader");
  msg.textContent = "No product ID provided.";
} else {
  try {
    const [, , productRes, inventoryRes] = await Promise.all([
      requireAuth(),
      renderNavbar("navbar"),
      api.get(`/products/${productId}`).catch((err) => ({ failed: true, err })),
      api.get(`/inventory/${productId}`).catch((err) => ({ failed: true, err }))
    ]);

    hideLoader("loader");

    if (productRes.failed) {
      msg.textContent = "Product not found.";
    } else {
      const p = productRes.data;

      let stockQty = null;
      let inStock = false;
      if (!inventoryRes.failed) {
        stockQty = inventoryRes.data.quantity;
        inStock = stockQty > 0;
      }

      detailEl.innerHTML = `
        <div class="product-detail">
          <div>
            <img src="${p.imageUrl || '/placeholder.svg'}" alt="${p.name}" class="product-detail-img" onerror="this.src='/placeholder.svg'" />
          </div>
          <div class="product-detail-info">
            ${p.category ? `<span class="product-detail-category">${p.category}</span>` : ""}
            <h1 class="product-detail-title">${p.name}</h1>
            <p class="product-detail-desc">${p.description}</p>
            <p class="product-detail-price">₹${p.price}</p>
            <div class="product-detail-stock ${inStock ? "in-stock" : "out-of-stock"}">
              <span class="stock-dot"></span>
              ${stockQty !== null ? (inStock ? `${stockQty} in stock` : "Out of stock") : "Stock info unavailable"}
            </div>
            <button id="addToCartBtn" class="btn btn-primary btn-lg" ${!inStock ? "disabled" : ""}>
              ${inStock ? "Add to Cart" : "Out of Stock"}
            </button>
            <p id="addToCartMsg" class="mt-2"></p>
          </div>
        </div>`;

      const addBtn = document.getElementById("addToCartBtn");
      addBtn.addEventListener("click", async () => {
        const addMsg = document.getElementById("addToCartMsg");

        addBtn.disabled = true;
        addBtn.innerHTML = '<span class="btn-spinner"></span> Adding...';
        addBtn.classList.add("btn-loading");

        try {
          await api.post("/cart", { productId, quantity: 1 });
          addBtn.innerHTML = "Added ✓";
          addMsg.textContent = "Added to cart!";
          addMsg.className = "success mt-2";
          setTimeout(() => {
            addBtn.disabled = false;
            addBtn.innerHTML = "Add to Cart";
            addBtn.classList.remove("btn-loading");
            addMsg.textContent = "";
            addMsg.className = "";
          }, 1500);
        } catch (err) {
          addBtn.disabled = false;
          addBtn.innerHTML = "Add to Cart";
          addBtn.classList.remove("btn-loading");
          addMsg.textContent = err.response?.data?.message || "Failed to add to cart.";
          addMsg.className = "error mt-2";
        }
      });

      getProductsCached()
        .then((res) => renderRelated(p, res.data || []))
        .catch(() => {});
    }
  } catch (err) {
    hideLoader("loader");
    msg.textContent = "Failed to load product — check console.";
  }
}
