import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showLoader, hideLoader } from "../components/loader.js";
import { getProductsCached } from "./api.js";
import api from "./api.js";

showLoader("loader");

const listEl = document.getElementById("productList");
const msg = document.getElementById("msg");

let allProducts = [];
let slideshowInterval = null;

function renderProductGrid(products) {
  if (products.length === 0) {
    listEl.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:40px 0;">No products match your search.</p>`;
    return;
  }

  listEl.innerHTML = products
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
            <button class="btn btn-primary btn-sm product-card-action add-to-cart-btn" data-product-id="${p.productId}">
              Add to Cart
            </button>
          </div>
        </div>
      </div>`
    )
    .join("");

  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      const productId = btn.dataset.productId;
      const originalText = btn.textContent;

      btn.disabled = true;
      btn.innerHTML = '<span class="btn-spinner"></span> Adding...';
      btn.classList.add("btn-loading");

      try {
        await api.post("/cart", { productId, quantity: 1 });
        btn.innerHTML = "Added ✓";
        setTimeout(() => {
          btn.disabled = false;
          btn.innerHTML = originalText;
          btn.classList.remove("btn-loading");
        }, 1500);
      } catch (err) {
        btn.disabled = false;
        btn.innerHTML = originalText;
        btn.classList.remove("btn-loading");
        msg.textContent = err.response?.data?.message || "Failed to add to cart.";
        msg.className = "error";
        setTimeout(() => { msg.textContent = ""; msg.className = ""; }, 3000);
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
    renderProductGrid(filtered);
  }
}

const [, , productsRes] = await Promise.all([
  requireAuth(),
  renderNavbar("navbar"),
  getProductsCached().catch((err) => err)
]);

hideLoader("loader");

if (productsRes instanceof Error) {
  msg.textContent = "Failed to load products — check console.";
} else {
  allProducts = productsRes.data || [];
  renderProductGrid(allProducts);
  initSlideshow(allProducts);
  applySearchFromUrl();
}

window.addEventListener("search", (e) => {
  renderProductGrid(filterProducts(e.detail));
});