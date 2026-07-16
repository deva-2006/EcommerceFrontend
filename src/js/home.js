import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showLoader, hideLoader } from "../components/loader.js";
import { getProductsCached } from "./api.js";

showLoader("loader");

const listEl = document.getElementById("productList");
const msg = document.getElementById("msg");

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
  listEl.innerHTML = productsRes.data
    .map(
      (p) => `
      <div class="product-card">
        <img src="${p.imageUrl || '/placeholder.svg'}" alt="${p.name}" class="product-thumb" onerror="this.src='/placeholder.svg'" />
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <p><strong>₹${p.price}</strong></p>
        <a href="/product.html?id=${p.productId}">View Details</a>
      </div>`
    )
    .join("");
}
