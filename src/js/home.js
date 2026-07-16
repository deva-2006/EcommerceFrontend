import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showLoader, hideLoader } from "../components/loader.js";
import { getProductsCached } from "./api.js";

showLoader("loader");

const listEl = document.getElementById("productList");
const msg = document.getElementById("msg");
const searchInput = document.getElementById("searchInput");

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
            <a href="/product.html?id=${p.productId}" class="btn btn-primary btn-sm product-card-action">View Details</a>
          </div>
        </div>
      </div>`
    )
    .join("");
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

searchInput?.addEventListener("input", () => {
  renderProductGrid(filterProducts(searchInput.value));
});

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

const [, , productsRes] = await Promise.all([
  requireAuth(),
  renderNavbar("navbar"),
  getProductsCached().catch((err) => err)
]);

hideLoader("loader");

if (productsRes instanceof Error) {
  msg.textContent = "Failed to load products — check console.";
} else if (!productsRes.data.length) {
  msg.textContent = "No products found.";
} else {
  allProducts = productsRes.data;
  renderProductGrid(allProducts);
  initSlideshow(allProducts);
}
