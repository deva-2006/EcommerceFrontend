import { requireAuth } from "./auth.js";
import { renderNavbar } from "../components/navbar.js";
import { showLoader, hideLoader } from "../components/loader.js";
import api from "./api.js";

showLoader("loader");

const itemsEl = document.getElementById("cartItems");
const totalEl = document.getElementById("cartTotal");
const msg = document.getElementById("msg");
const checkoutBtn = document.getElementById("checkoutBtn");

async function loadCart() {
  try {
    const res = await api.get("/cart");
    hideLoader("loader");
    renderCart(res.data);
  } catch (err) {
    hideLoader("loader");
    if (err.response?.status === 404) {
      itemsEl.innerHTML = "";
      msg.textContent = "Your cart is empty.";
    } else {
      msg.textContent = "Failed to load cart — check console.";
    }
  }
}

function renderCart(items) {
  if (!items.length) {
    itemsEl.innerHTML = "";
    totalEl.textContent = "";
    checkoutBtn.style.display = "none";
    msg.textContent = "Your cart is empty.";
    return;
  }

  msg.textContent = "";
  checkoutBtn.style.display = "inline-block";

  let grandTotal = 0;
  itemsEl.innerHTML = items
    .map((item) => {
      grandTotal += item.totalPrice;
      return `
        <div class="product-card" data-product-id="${item.productId}">
          <h3>${item.productName}</h3>
          <p>₹${item.price} × 
            <input type="number" min="1" value="${item.quantity}" class="qtyInput" style="width:60px;display:inline-block;" />
          </p>
          <p>Subtotal: ₹${item.totalPrice}</p>
          <button class="updateBtn">Update</button>
          <button class="removeBtn">Remove</button>
        </div>`;
    })
    .join("");

  totalEl.textContent = `Total: ₹${grandTotal.toFixed(2)}`;

  itemsEl.querySelectorAll(".updateBtn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const card = e.target.closest(".product-card");
      const productId = card.dataset.productId;
      const qty = card.querySelector(".qtyInput").value;
      try {
        await api.put(`/cart/${productId}?quantity=${qty}`);
        await loadCart();
      } catch (err) {
        msg.textContent = err.response?.data?.message || "Update failed.";
        msg.className = "error";
      }
    });
  });

  itemsEl.querySelectorAll(".removeBtn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const card = e.target.closest(".product-card");
      const productId = card.dataset.productId;
      try {
        await api.delete(`/cart/${productId}`);
        await loadCart();
      } catch (err) {
        msg.textContent = err.response?.data?.message || "Remove failed.";
        msg.className = "error";
      }
    });
  });
}

checkoutBtn.addEventListener("click", () => {
  window.location.href = "/checkout.html";
});

// Run independently — no need to serialize
await Promise.all([requireAuth(), renderNavbar("navbar"), loadCart()]);
