import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showLoader, hideLoader } from "../components/loader.js";
import api from "./api.js";

showLoader("loader");

const detailEl = document.getElementById("detail");
const msg = document.getElementById("msg");

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

if (!productId) {
  hideLoader("loader");
  msg.textContent = "No product ID provided.";
} else {
  try {
    // fetch product + inventory in parallel, alongside auth guard + navbar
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

      // inventory may fail (404 if no stock record yet) — handle gracefully
      let stockText = "Stock info unavailable";
      if (!inventoryRes.failed) {
        const qty = inventoryRes.data.quantity;
        stockText = qty > 0 ? `${qty} in stock` : "Out of stock";
      }

      detailEl.innerHTML = `
        <img src="${p.imageUrl || '/placeholder.svg'}" alt="${p.name}" class="product-detail-img" onerror="this.src='/placeholder.svg'" />
        <h2>${p.name}</h2>
        <p>${p.description}</p>
        <p>Category: ${p.category}</p>
        <p><strong>₹${p.price}</strong></p>
        <p>${stockText}</p>
        <button id="addToCartBtn">Add to Cart</button>
      `;

      document.getElementById("addToCartBtn").addEventListener("click", async () => {
        try {
          await api.post("/cart", { productId, quantity: 1 });
          msg.textContent = "Added to cart!";
          msg.className = "success";
        } catch (err) {
          msg.textContent =
            err.response?.data?.message || "Failed to add to cart.";
          msg.className = "error";
        }
      });
    }
  } catch (err) {
    hideLoader("loader");
    msg.textContent = "Failed to load product — check console.";
  }
}
