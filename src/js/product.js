import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import api, { getProductsCached } from "./api.js";
import { isInWishlist, toggleWishlist } from "./wishlist-helper.js";
import { showToast } from "../components/toast.js";
import { renderFooter } from "../components/footer.js";

const contentEl = document.getElementById("productContent");
const msg = document.getElementById("msg");

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const skProduct = `
  <div class="skeleton-detail-layout">
    <div class="skeleton skeleton-detail-img"></div>
    <div class="skeleton-detail-info">
      <div class="skeleton"></div>
      <div class="skeleton"></div>
      <div class="skeleton"></div>
      <div class="skeleton"></div>
    </div>
  </div>
`;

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

  const relatedGrid = related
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

  contentEl.insertAdjacentHTML("beforeend", `
    <section class="mt-3">
      <div class="section-header">
        <h3 class="section-title">You may also like</h3>
      </div>
      <div class="product-grid">${relatedGrid}</div>
    </section>
  `);
}

function wireQtyControls(root) {
  const controls = root.querySelector(".product-qty-controls");
  if (!controls) return;
  const input = controls.querySelector(".qtyInput");
  const addMsg = document.getElementById("addToCartMsg");

  controls.querySelector(".qtyMinus").addEventListener("click", async () => {
    const val = parseInt(input.value);
    if (val <= 1) return;
    input.value = val - 1;
    try {
      await api.put(`/cart/${productId}?quantity=${input.value}`);
    } catch (err) {
      input.value = val;
      addMsg.textContent = err.response?.data?.message || "Update failed.";
      addMsg.className = "error";
    }
  });

  controls.querySelector(".qtyPlus").addEventListener("click", async () => {
    const val = parseInt(input.value);
    input.value = val + 1;
    try {
      await api.put(`/cart/${productId}?quantity=${input.value}`);
    } catch (err) {
      input.value = val;
      addMsg.textContent = err.response?.data?.message || "Update failed.";
      addMsg.className = "error";
    }
  });

  input.addEventListener("change", async () => {
    const qty = input.value;
    try {
      await api.put(`/cart/${productId}?quantity=${qty}`);
    } catch (err) {
      addMsg.textContent = err.response?.data?.message || "Update failed.";
      addMsg.className = "error";
    }
  });
}

if (!productId) {
  contentEl.style.display = "none";
  msg.textContent = "No product ID provided.";
} else {
  // Render Navbar non-blocking
  renderNavbar("navbar");
  requireAuth().catch(() => {});

  function getSyncProduct(id) {
    try {
      const raw = localStorage.getItem("cache:products:persistent");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const items = Array.isArray(parsed) ? parsed : (parsed.data || []);
      return items.find((p) => p.productId === id) || null;
    } catch {
      return null;
    }
  }

  const syncP = getSyncProduct(productId);
  if (syncP) {
    contentEl.style.display = "";
    renderProductDetails(syncP, null, []);
  } else {
    contentEl.innerHTML = skProduct;
    contentEl.style.display = "";
  }

  async function initProductPage() {
    let p = syncP;
    if (!p) {
      const pRes = await api.get(`/products/${productId}`).catch(() => null);
      if (pRes && pRes.data) p = pRes.data;
    }

    if (!p) {
      contentEl.style.display = "none";
      msg.textContent = "Product not found.";
      return;
    }

    if (!syncP) {
      renderProductDetails(p, null, []);
    }

    // Fetch live inventory and cart status in background and update controls in-place
    Promise.all([
      api.get(`/inventory/${productId}`).catch(() => null),
      api.get("/cart").catch(() => ({ data: [] })),
      getProductsCached().catch(() => ({ data: [] }))
    ]).then(([invRes, cartRes, prodsRes]) => {
      let stockQty = null;
      if (invRes && invRes.data) stockQty = invRes.data.quantity;
      const cartItems = (cartRes && cartRes.data) || [];
      
      updateProductControls(p, stockQty, cartItems);
      renderRelated(p, (prodsRes && prodsRes.data) || []);
    });
  }

  function renderProductDetails(p, stockQty, cartItems) {
    const inStock = stockQty === null ? true : stockQty > 0;
    const cartItem = cartItems.find((ci) => ci.productId === productId);
    const inCart = !!cartItem;
    const cartQty = cartItem ? cartItem.quantity : 0;

    const actionHtml = !inStock
      ? `<button id="addToCartBtn" class="btn btn-primary btn-sm" disabled>Out of Stock</button>`
      : inCart
        ? `<div class="cart-qty-controls product-qty-controls">
            <button class="cart-qty-btn qtyMinus" type="button">&minus;</button>
            <input type="number" min="1" value="${cartQty}" class="cart-qty-input qtyInput" />
            <button class="cart-qty-btn qtyPlus" type="button">&plus;</button>
          </div>
          <span class="in-cart-label">In cart</span>`
        : `<button id="addToCartBtn" class="btn btn-primary btn-sm">Add to Cart</button>`;

    contentEl.innerHTML = `
      <div class="product-detail">
        <div>
          <img src="${p.imageUrl || '/placeholder.svg'}" alt="${p.name}" class="product-detail-img" onerror="this.src='/placeholder.svg'" />
        </div>
        <div class="product-detail-info">
          ${p.category ? `<span class="product-detail-category">${p.category}</span>` : ""}
          <h1 class="product-detail-title">${p.name}</h1>
          <p class="product-detail-desc">${p.description}</p>
          <p class="product-detail-price">₹${p.price}</p>
          <div id="productStockBadge" class="product-detail-stock ${inStock ? "in-stock" : "out-of-stock"}">
            <span class="stock-dot"></span>
            <span id="stockText">${stockQty !== null ? (inStock ? `${stockQty} in stock` : "Out of stock") : "In stock"}</span>
          </div>
          <div id="productActionsWrap" class="product-detail-actions">
            ${actionHtml}
          </div>
          <p id="addToCartMsg"></p>
        </div>
      </div>
      <div class="mt-3" style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
        <a href="/home.html" class="btn btn-ghost">&larr; Back to products</a>
        <button id="productWishlistBtn" class="btn btn-outline ${isInWishlist(productId) ? 'active' : ''}" style="${isInWishlist(productId) ? 'color:#ef4444; border-color:rgba(239,68,68,0.4);' : ''}" aria-label="Save to Wishlist">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="${isInWishlist(productId) ? '#ef4444' : 'none'}" stroke="${isInWishlist(productId) ? '#ef4444' : 'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px;">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          ${isInWishlist(productId) ? 'Saved' : 'Wishlist'}
        </button>
        <button id="shareBtn" class="btn btn-outline" aria-label="Share product link">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px;"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>
          Share
        </button>
      </div>`;

    const wBtn = document.getElementById("productWishlistBtn");
    if (wBtn) {
      wBtn.addEventListener("click", () => {
        const isSaved = toggleWishlist(productId);
        const svg = wBtn.querySelector("svg");
        if (isSaved) {
          wBtn.style.color = "#ef4444";
          wBtn.style.borderColor = "rgba(239,68,68,0.4)";
          svg.setAttribute("fill", "#ef4444");
          svg.setAttribute("stroke", "#ef4444");
          wBtn.childNodes[2].textContent = " Saved";
          showToast("Added to Wishlist! ❤️", "success");
        } else {
          wBtn.style.color = "";
          wBtn.style.borderColor = "";
          svg.setAttribute("fill", "none");
          svg.setAttribute("stroke", "currentColor");
          wBtn.childNodes[2].textContent = " Wishlist";
          showToast("Removed from Wishlist", "info");
        }
      });
    }

    document.getElementById("shareBtn")?.addEventListener("click", async () => {
      const shareData = { title: p.name, text: p.description, url: window.location.href };
      if (navigator.share) {
        try { await navigator.share(shareData); } catch {}
      } else {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Product link copied to clipboard!", "success");
      }
    });

    bindCartActions(p, inStock, inCart);
  }

  function updateProductControls(p, stockQty, cartItems) {
    const inStock = stockQty === null ? true : stockQty > 0;
    const cartItem = cartItems.find((ci) => ci.productId === productId);
    const inCart = !!cartItem;
    const cartQty = cartItem ? cartItem.quantity : 0;

    const stockBadge = document.getElementById("productStockBadge");
    const stockText = document.getElementById("stockText");
    if (stockBadge && stockText) {
      stockBadge.className = `product-detail-stock ${inStock ? "in-stock" : "out-of-stock"}`;
      stockText.textContent = stockQty !== null ? (inStock ? `${stockQty} in stock` : "Out of stock") : "In stock";
    }

    const actionsWrap = document.getElementById("productActionsWrap");
    if (actionsWrap) {
      actionsWrap.innerHTML = !inStock
        ? `<button id="addToCartBtn" class="btn btn-primary btn-sm" disabled>Out of Stock</button>`
        : inCart
          ? `<div class="cart-qty-controls product-qty-controls">
              <button class="cart-qty-btn qtyMinus" type="button">&minus;</button>
              <input type="number" min="1" value="${cartQty}" class="cart-qty-input qtyInput" />
              <button class="cart-qty-btn qtyPlus" type="button">&plus;</button>
            </div>
            <span class="in-cart-label">In cart</span>`
          : `<button id="addToCartBtn" class="btn btn-primary btn-sm">Add to Cart</button>`;

      bindCartActions(p, inStock, inCart);
    }
  }

  function bindCartActions(p, inStock, inCart) {
    if (inStock && !inCart) {
      const addBtn = document.getElementById("addToCartBtn");
      if (addBtn) {
        addBtn.addEventListener("click", async () => {
          const addMsg = document.getElementById("addToCartMsg");

          addBtn.disabled = true;
          addBtn.classList.add("btn-loading");
          addBtn.innerHTML = '<span class="btn-spinner"></span> Adding...';

          try {
            await api.post("/cart", { productId, quantity: 1 });
            addBtn.classList.remove("btn-loading");
            addBtn.classList.add("btn-added");
            addBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Added to Cart';
            if (addMsg) addMsg.textContent = "";
            setTimeout(() => {
              const actionsEl = document.querySelector(".product-detail-actions");
              if (actionsEl) {
                actionsEl.innerHTML = `
                  <div class="cart-qty-controls product-qty-controls">
                    <button class="cart-qty-btn qtyMinus" type="button">&minus;</button>
                    <input type="number" min="1" value="1" class="cart-qty-input qtyInput" />
                    <button class="cart-qty-btn qtyPlus" type="button">&plus;</button>
                  </div>
                  <span class="in-cart-label">In cart</span>`;
                wireQtyControls(actionsEl);
              }
            }, 1000);
          } catch (err) {
            addBtn.disabled = false;
            addBtn.classList.remove("btn-loading");
            addBtn.innerHTML = "Add to Cart";
            if (addMsg) {
              addMsg.textContent = err.response?.data?.message || "Failed to add to cart.";
              addMsg.className = "error";
            }
          }
        });
      }
    }

    if (inCart) {
      wireQtyControls(contentEl);
    }
  }

  initProductPage();
}

renderFooter();
