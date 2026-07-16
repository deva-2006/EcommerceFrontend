import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showLoader, hideLoader } from "../components/loader.js";
import api, { getProductsCached } from "./api.js";

showLoader("loader");

const itemsEl = document.getElementById("cartItems");
const summaryEl = document.getElementById("cartSummary");
const summaryRowsEl = document.getElementById("cartSummaryRows");
const msg = document.getElementById("msg");
const checkoutBtn = document.getElementById("checkoutBtn");

let productImageMap = null;

async function buildProductImageMap() {
  if (productImageMap) return productImageMap;
  const res = await getProductsCached();
  const products = (res.data || []).filter(Boolean);
  const map = new Map();
  for (const p of products) {
    if (p.productId && p.imageUrl) map.set(p.productId, p.imageUrl);
  }
  productImageMap = map;
  return map;
}

function resolveImageUrl(item) {
  if (item.imageUrl) return item.imageUrl;
  if (productImageMap && item.productId) return productImageMap.get(item.productId) || "/placeholder.svg";
  return "/placeholder.svg";
}

async function loadCart() {
  try {
    const res = await api.get("/cart");
    await buildProductImageMap();
    hideLoader("loader");
    renderCart(res.data);
  } catch (err) {
    hideLoader("loader");
    if (err.response?.status === 404) {
      itemsEl.innerHTML = "";
      summaryEl.classList.add("hidden");
      msg.textContent = "Your cart is empty.";
      msg.className = "text-center mt-3";
    } else {
      msg.textContent = "Failed to load cart — check console.";
    }
  }
}

function renderCart(items) {
  if (!items.length) {
    itemsEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        </div>
        <h3 class="empty-state-title">Your cart is empty</h3>
        <p class="empty-state-desc">Looks like you haven't added anything yet.</p>
        <a href="/home.html" class="btn btn-primary">Browse Products</a>
      </div>`;
    summaryEl.classList.add("hidden");
    return;
  }

  msg.textContent = "";
  summaryEl.classList.remove("hidden");

  let grandTotal = 0;
  let totalItems = 0;

  itemsEl.innerHTML = items
    .map((item) => {
      grandTotal += item.totalPrice;
      totalItems += item.quantity;
      return `
        <div class="cart-item" data-product-id="${item.productId}">
          <img src="${resolveImageUrl(item)}" alt="${item.productName}" class="cart-item-img" onerror="this.src='/placeholder.svg'" />
          <div class="cart-item-info">
            <div class="cart-item-name">${item.productName}</div>
            <div class="cart-item-price">₹${item.price} each</div>
          </div>
          <div class="cart-item-actions">
            <div class="cart-qty-controls">
              <button class="cart-qty-btn qtyMinus" type="button">&minus;</button>
              <input type="number" min="1" value="${item.quantity}" class="cart-qty-input qtyInput" />
              <button class="cart-qty-btn qtyPlus" type="button">&plus;</button>
            </div>
            <div class="cart-item-subtotal">₹${item.totalPrice.toFixed(2)}</div>
            <button class="cart-item-remove removeBtn">Remove</button>
          </div>
        </div>`;
    })
    .join("");

  summaryRowsEl.innerHTML = `
    <div class="cart-summary-row">
      <span>Items (${totalItems})</span>
      <span>₹${grandTotal.toFixed(2)}</span>
    </div>
    <div class="cart-summary-row">
      <span>Shipping</span>
      <span style="color:var(--success);font-weight:600;">Free</span>
    </div>
    <div class="cart-summary-row total">
      <span>Total</span>
      <span>₹${grandTotal.toFixed(2)}</span>
    </div>`;

  itemsEl.querySelectorAll(".qtyMinus").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const input = e.target.closest(".cart-item").querySelector(".qtyInput");
      const val = parseInt(input.value);
      if (val > 1) input.value = val - 1;
    });
  });

  itemsEl.querySelectorAll(".qtyPlus").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const input = e.target.closest(".cart-item").querySelector(".qtyInput");
      input.value = parseInt(input.value) + 1;
    });
  });

  itemsEl.querySelectorAll(".qtyInput").forEach((input) => {
    input.addEventListener("change", async (e) => {
      const card = e.target.closest(".cart-item");
      const productId = card.dataset.productId;
      const qty = e.target.value;
      try {
        await api.put(`/cart/${productId}?quantity=${qty}`);
        await loadCart();
      } catch (err) {
        msg.textContent = err.response?.data?.message || "Update failed.";
        msg.className = "error mt-2";
      }
    });
  });

  itemsEl.querySelectorAll(".removeBtn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const card = e.target.closest(".cart-item");
      const productId = card.dataset.productId;
      try {
        await api.delete(`/cart/${productId}`);
        await loadCart();
      } catch (err) {
        msg.textContent = err.response?.data?.message || "Remove failed.";
        msg.className = "error mt-2";
      }
    });
  });
}

checkoutBtn.addEventListener("click", () => {
  window.location.href = "/checkout.html";
});

await Promise.all([requireAuth(), renderNavbar("navbar"), loadCart()]);
