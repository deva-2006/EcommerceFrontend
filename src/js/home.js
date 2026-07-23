import { requireAuth } from "./auth.js";
import { renderNavbar, updateCartBadge } from "../components/navbar.js";
import { getProductsCached } from "./api.js";
import { setupHoverPrefetch, prefetchRoutes } from "./prefetch.js";
import { isInWishlist, toggleWishlist } from "./wishlist-helper.js";
import { showToast } from "../components/toast.js";
import { renderFooter } from "../components/footer.js";
import api from "./api.js";

const contentEl = document.getElementById("homeContent");
const msg = document.getElementById("msg");

let allProducts = [];
function getSyncCartMap() {
  const map = new Map();
  try {
    const raw = localStorage.getItem("cache:cart:items");
    if (raw) {
      const items = JSON.parse(raw);
      if (Array.isArray(items)) {
        items.forEach((item) => {
          if (item && item.productId) map.set(item.productId, item);
        });
      }
    }
  } catch {}
  return map;
}

let cartMap = getSyncCartMap();
let slideshowInterval = null;

function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function getDeterministicRating(productId) {
  const h = hashCode(String(productId));
  const base = 3.5 + (h % 15) / 10;
  return Math.min(5, Math.round(base * 10) / 10);
}

function getDeterministicDiscount(productId, price) {
  const h = hashCode(String(productId) + "disc");
  const pct = [5, 10, 15, 20, 25, 30][h % 6];
  return pct;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.3;
  let html = '';
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      html += '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else if (i === full && half) {
      html += '<svg viewBox="0 0 24 24"><defs><linearGradient id="hg"><stop offset="50%" stop-color="currentColor"/><stop offset="50%" stop-color="transparent"/></linearGradient></defs><path fill="url(#hg)" stroke="currentColor" stroke-width="1" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else {
      html += '<svg viewBox="0 0 24 24" style="opacity:0.25"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
  }
  return html;
}

function getSyncAllProducts() {
  try {
    const raw = localStorage.getItem("cache:products:persistent");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : (parsed.data || []);
  } catch {
    return [];
  }
}

const syncProducts = getSyncAllProducts();
const skCard = `<div class="skeleton-product-card"><div class="skeleton skeleton-img"></div><div class="skeleton-body"><div class="skeleton" style="height:14px;width:80%"></div><div class="skeleton" style="height:12px;width:60%"></div><div class="skeleton" style="height:12px;width:30%"></div></div></div>`;

if (syncProducts.length > 0) {
  allProducts = syncProducts;
  contentEl.style.display = "";
  renderPage(allProducts);
} else {
  contentEl.innerHTML = `
    <div class="skeleton skeleton-hero"></div>
    <div class="skeleton-product-grid">${skCard.repeat(6)}</div>
  `;
  contentEl.style.display = "";
}

async function fetchCartWithRetry(retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await api.get("/cart");
      return res;
    } catch {
      if (i === retries - 1) return { data: [] };
      await new Promise((r) => setTimeout(r, 600 * (i + 1)));
    }
  }
}

function updateCardActionsInPlace() {
  allProducts.forEach((p) => {
    const card = contentEl.querySelector(`.product-card[data-product-id="${p.productId}"]`);
    if (card) {
      const wrap = card.querySelector(".product-card-action-wrap");
      if (wrap) {
        wrap.innerHTML = renderCardAction(p);
      }
    }
  });
  wireAllCards();
}

async function refreshCartMap() {
  const res = await fetchCartWithRetry();
  const rawData = res.data;
  const items = Array.isArray(rawData) ? rawData : (rawData?.items || rawData?.cartItems || []);
  try { localStorage.setItem("cache:cart:items", JSON.stringify(items)); } catch {}
  cartMap = new Map();
  let totalQty = 0;
  for (const item of items) {
    if (item && item.productId) {
      cartMap.set(item.productId, item);
      totalQty += (parseInt(item.quantity) || 1);
    }
  }
  updateCartBadge(totalQty);
  updateCardActionsInPlace();
}

function wireCardQtyControls(card) {
  const controls = card.querySelector(".card-qty-controls");
  if (!controls) return;
  const input = controls.querySelector(".card-qty-input");
  const pid = card.dataset.productId;

  controls.querySelector(".card-qty-minus").addEventListener("click", async () => {
    const val = parseInt(input.value);
    if (val <= 1) return;
    input.value = val - 1;
    try {
      await api.put(`/cart/${pid}?quantity=${input.value}`);
      cartMap.set(pid, { ...cartMap.get(pid), quantity: parseInt(input.value) });
    } catch {
      input.value = val;
    }
  });

  controls.querySelector(".card-qty-plus").addEventListener("click", async () => {
    const val = parseInt(input.value);
    input.value = val + 1;
    try {
      await api.put(`/cart/${pid}?quantity=${input.value}`);
      cartMap.set(pid, { ...cartMap.get(pid), quantity: parseInt(input.value) });
    } catch {
      input.value = val;
    }
  });
}

function renderCardAction(p) {
  const cartItem = cartMap.get(p.productId);
  if (cartItem) {
    return `
      <div class="card-qty-controls">
        <button class="card-qty-btn card-qty-minus" type="button">&minus;</button>
        <input type="number" min="1" value="${cartItem.quantity}" class="card-qty-input" />
        <button class="card-qty-btn card-qty-plus" type="button">&plus;</button>
      </div>
      <span class="card-in-cart-label">In cart</span>`;
  }
  return `<button class="btn btn-primary btn-sm product-card-action add-to-cart-btn" data-product-id="${p.productId}">Add to Cart</button>`;
}

function renderProductGrid(products) {
  if (products.length === 0) {
    return `<p style="color:var(--text-muted);text-align:center;padding:40px 0;">No products match your search.</p>`;
  }

  const gridHtml = products
    .map(
      (p) => {
        const rating = getDeterministicRating(p.productId);
        const reviewCount = (hashCode(String(p.productId) + "rev") % 480) + 20;
        const discount = getDeterministicDiscount(p.productId, p.price);
        const originalPrice = Math.round(p.price * (1 + discount / 10));
        return `
      <div class="product-card" data-product-id="${p.productId}">
        <span class="product-card-discount">-${discount}%</span>
        <a href="/product.html?id=${p.productId}" class="product-card-img-link">
          <img src="${p.imageUrl || '/placeholder.svg'}" alt="${p.name}" class="product-card-img" onerror="this.src='/placeholder.svg'" />
        </a>
        <button class="product-card-wishlist ${isInWishlist(p.productId) ? 'active' : ''}" data-product-id="${p.productId}" aria-label="Wishlist">
          <svg viewBox="0 0 24 24" fill="${isInWishlist(p.productId) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <div class="product-card-body">
          ${p.category ? `<span class="product-card-category">${p.category}</span>` : ""}
          <h3 class="product-card-title">${p.name}</h3>
          <div class="product-card-rating">
            <div class="product-card-rating-stars">${renderStars(rating)}</div>
            <span class="product-card-rating-count">${rating} (${reviewCount})</span>
          </div>
          <div class="product-card-footer">
            <div style="display:flex; align-items:baseline; gap:6px;">
              <span class="product-card-price">₹${p.price}</span>
              <span class="product-card-original-price">₹${originalPrice}</span>
            </div>
            <div class="product-card-action-wrap">${renderCardAction(p)}</div>
          </div>
        </div>
      </div>`;
      }
    )
    .join("");

  return gridHtml;
}

function wireAllCards() {
  contentEl.querySelectorAll(".product-card-wishlist").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const id = btn.dataset.productId;
      const isNowInWishlist = toggleWishlist(id);
      btn.classList.toggle("active", isNowInWishlist);
      const svg = btn.querySelector("svg");
      if (isNowInWishlist) {
        svg.setAttribute("fill", "#ef4444");
        svg.setAttribute("stroke", "#ef4444");
        showToast("Added to Wishlist! ❤️", "success");
      } else {
        svg.setAttribute("fill", "none");
        svg.setAttribute("stroke", "currentColor");
        showToast("Removed from Wishlist", "info");
      }
    });
  });
  setupHoverPrefetch();
  contentEl.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      const productId = btn.dataset.productId;

      btn.disabled = true;
      btn.innerHTML = '<span class="btn-spinner"></span> Adding...';
      btn.classList.add("btn-loading");

      try {
        await api.post("/cart", { productId, quantity: 1 });
        cartMap.set(productId, { productId, quantity: 1 });

        btn.classList.remove("btn-loading");
        btn.classList.add("btn-added");
        btn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Added';

        setTimeout(() => {
          const wrap = btn.closest(".product-card-action-wrap");
          if (wrap) {
            wrap.innerHTML = `
              <div class="card-qty-controls">
                <button class="card-qty-btn card-qty-minus" type="button">&minus;</button>
                <input type="number" min="1" value="1" class="card-qty-input" />
                <button class="card-qty-btn card-qty-plus" type="button">&plus;</button>
              </div>
              <span class="card-in-cart-label">In cart</span>`;
            wireCardQtyControls(wrap.closest(".product-card"));
          }
        }, 1000);
      } catch (err) {
        btn.disabled = false;
        btn.classList.remove("btn-loading");
        btn.innerHTML = "Add to Cart";
        msg.textContent = err.response?.data?.message || "Failed to add to cart.";
        msg.className = "error";
        setTimeout(() => { msg.textContent = ""; msg.className = ""; }, 3000);
      }
    });
  });

  contentEl.querySelectorAll(".product-card").forEach((card) => {
    if (card.querySelector(".card-qty-controls")) {
      wireCardQtyControls(card);
    }
  });
}

function renderPage(products) {
  const gridHtml = renderProductGrid(products);
  
  // Extract unique categories
  const categories = Array.from(new Set(allProducts.map(p => p.category).filter(Boolean)));

  contentEl.innerHTML = `
    <div class="hero">
      <div class="hero-orbs">
        <div class="hero-orb"></div>
        <div class="hero-orb"></div>
        <div class="hero-orb"></div>
      </div>
      <div class="hero-inner">
        <div class="hero-text">
          <h1 class="hero-title">Discover amazing products</h1>
          <p class="hero-subtitle">Curated collection of trending items — fresh picks, updated in real time.</p>
          <div class="hero-actions">
            <a href="#products" class="btn btn-primary btn-lg">Shop Now ↓</a>
          </div>
        </div>
        <div class="hero-slideshow" id="heroSlideshow"></div>
      </div>
    </div>

    <!-- Trust Banner -->
    <div class="trust-banner">
      <div class="trust-badge">
        <div class="trust-badge-icon" style="background:var(--accent-soft); color:var(--accent);">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2"/><path d="M5 12h8"/><path d="M12 5v7"/></svg>
        </div>
        <div>
          <div class="trust-badge-title">Free Express Shipping</div>
          <div class="trust-badge-subtitle">On all orders above ₹999</div>
        </div>
      </div>
      <div class="trust-badge">
        <div class="trust-badge-icon" style="background:var(--success-soft); color:var(--success);">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        </div>
        <div>
          <div class="trust-badge-title">Instant Checkout</div>
          <div class="trust-badge-subtitle">Razorpay, PhonePe, UPI & Cards</div>
        </div>
      </div>
      <div class="trust-badge">
        <div class="trust-badge-icon" style="background:var(--purple-soft); color:var(--purple);">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        </div>
        <div>
          <div class="trust-badge-title">Buyer Protection</div>
          <div class="trust-badge-subtitle">Verified AWS Encryption</div>
        </div>
      </div>
      <div class="trust-badge">
        <div class="trust-badge-icon" style="background:var(--blue-soft); color:var(--blue);">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
        </div>
        <div>
          <div class="trust-badge-title">7-Day Easy Returns</div>
          <div class="trust-badge-subtitle">Hassle-free guarantee</div>
        </div>
      </div>
    </div>

    <div class="section-header" id="products" data-reveal>
      <div>
        <h2 class="section-title">Featured Products</h2>
        <p class="section-subtitle">Handpicked just for you</p>
      </div>
      <div class="category-chips" id="wishlistCategoryChips">
        <button class="chip active" data-filter="all">All Items</button>
        <button class="chip" data-filter="wishlist" style="color:#ef4444; font-weight:600;">❤️ Wishlist</button>
      </div>
    </div>

    <div id="productList" class="product-grid">${gridHtml}</div>
  `;

  wireAllCards();
  wireWishlistFilter();
  initSlideshow(products);
}

function wireWishlistFilter() {
  const chipsContainer = document.getElementById("wishlistCategoryChips");
  if (!chipsContainer) return;

  chipsContainer.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      chipsContainer.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      const listEl = document.getElementById("productList");

      if (filter === "wishlist") {
        const wishlistProducts = allProducts.filter((p) => isInWishlist(p.productId));
        if (!wishlistProducts.length) {
          listEl.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; padding: 40px 20px;">
              <div class="empty-state-icon" style="font-size: 36px; background: rgba(239,68,68,0.1); color: #ef4444;">❤️</div>
              <h3 class="empty-state-title">Your Wishlist is empty</h3>
              <p class="empty-state-desc">Tap the heart icon on any product to save it here for later!</p>
            </div>`;
          return;
        }
        listEl.innerHTML = renderProductGrid(wishlistProducts);
        wireAllCards();
      } else if (filter.startsWith("cat:")) {
        const catName = filter.replace("cat:", "");
        const filtered = allProducts.filter(p => (p.category || "").toLowerCase() === catName);
        listEl.innerHTML = renderProductGrid(filtered);
        wireAllCards();
      } else {
        listEl.innerHTML = renderProductGrid(allProducts);
        wireAllCards();
      }
    });
  });
}

function filterProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) return allProducts;
  return allProducts.filter(
    (p) =>
      (p.name || "").toLowerCase().includes(q) ||
      (p.category || "").toLowerCase().includes(q) ||
      (p.description || "").toLowerCase().includes(q)
  );
}

function initSlideshow(products) {
  const container = document.getElementById("heroSlideshow");
  if (!container) return;

  const slideshowProducts = products.slice(0, 5);
  if (slideshowProducts.length === 0) return;

  container.innerHTML = slideshowProducts
    .map(
      (p, i) => `
      <a href="/product.html?id=${p.productId}" class="hero-slide ${i === 0 ? "active" : ""}" data-index="${i}">
        <img src="${p.imageUrl || '/placeholder.svg'}" alt="${p.name}" onerror="this.src='/placeholder.svg'" />
        <div class="hero-slide-info">
          <span class="hero-slide-name">${p.name}</span>
          <span class="hero-slide-price">₹${p.price}</span>
        </div>
      </a>`
    )
    .join("") +
    `<div class="hero-dots">
      ${slideshowProducts.map((_, i) => `<button class="hero-dot ${i === 0 ? "active" : ""}" data-index="${i}"></button>`).join("")}
    </div>`;

  const slides = container.querySelectorAll(".hero-slide");
  const dots = container.querySelectorAll(".hero-dot");
  if (slides.length <= 1) return;
  let current = 0;

  function goTo(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = index;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }

  function next() {
    goTo((current + 1) % slides.length);
  }

  slideshowInterval = setInterval(next, 4000);

  dots.forEach((dot) => {
    dot.addEventListener("click", (e) => {
      e.preventDefault();
      clearInterval(slideshowInterval);
      goTo(Number(dot.dataset.index));
      slideshowInterval = setInterval(next, 4000);
    });
  });

  container.addEventListener("mouseenter", () => clearInterval(slideshowInterval));
  container.addEventListener("mouseleave", () => {
    slideshowInterval = setInterval(next, 4000);
  });
}

function applySearchFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("q") || "";
  const category = params.get("category") || "";
  const navInput = document.getElementById("navSearchInput");
  if (navInput) {
    navInput.value = q;
  }
  let filtered = allProducts;
  if (q) filtered = filterProducts(q);
  if (category) filtered = filtered.filter((p) => (p.category || "").toLowerCase() === category.toLowerCase());
  if ((q || category) && allProducts.length) {
    renderPage(filtered);
  }
}

const [, , productsRes] = await Promise.all([
  requireAuth(),
  renderNavbar("navbar"),
  getProductsCached().catch((err) => err)
]);

if (productsRes instanceof Error) {
  contentEl.style.display = "none";
  msg.textContent = "Failed to load products — check console.";
} else {
  allProducts = productsRes.data || [];
  prefetchRoutes(['/cart.html', '/product.html', '/profile.html', '/orders.html']);
  renderPage(allProducts);
  applySearchFromUrl();

  // Load cart in background and update card actions in-place
  refreshCartMap().catch(() => {});
}

let searchDebounceTimer = null;
window.addEventListener("search", (e) => {
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(() => {
    renderPage(filterProducts(e.detail));
  }, 250);
});

// Back to Top Button
renderFooter();

