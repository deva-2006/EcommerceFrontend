import "./admin-common.js";
import api from "./api.js";

const listEl = document.getElementById("inventoryList");
const listMsg = document.getElementById("listMsg");
const createMsg = document.getElementById("createMsg");

async function loadInventory() {
  try {
    const res = await api.get("/inventory");
    listEl.innerHTML = res.data
      .map(
        (i) => `
        <div class="product-card" data-id="${i.productId}">
          <p><strong>${i.productId}</strong></p>
          <p>Quantity: <span class="qtyDisplay">${i.quantity}</span></p>
          <input class="qtyInput" type="number" placeholder="Amount" />
          <button class="addBtn">Add Stock</button>
          <button class="setBtn">Set Exact Qty</button>
          <button class="deleteBtn">Delete</button>
        </div>`
      )
      .join("");

    listEl.querySelectorAll(".addBtn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const card = e.target.closest(".product-card");
        const id = card.dataset.id;
        const qty = card.querySelector(".qtyInput").value;
        if (!qty) return;
        try {
          await api.put(`/inventory/${id}/add-stock?quantity=${qty}`);
          await loadInventory();
        } catch (err) {
          listMsg.textContent = err.response?.data?.message || "Add stock failed.";
          listMsg.className = "error";
        }
      });
    });

    listEl.querySelectorAll(".setBtn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const card = e.target.closest(".product-card");
        const id = card.dataset.id;
        const qty = card.querySelector(".qtyInput").value;
        if (!qty) return;
        try {
          await api.put(`/inventory/${id}/update-stock?quantity=${qty}`);
          await loadInventory();
        } catch (err) {
          listMsg.textContent = err.response?.data?.message || "Update failed.";
          listMsg.className = "error";
        }
      });
    });

    listEl.querySelectorAll(".deleteBtn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const card = e.target.closest(".product-card");
        const id = card.dataset.id;
        if (!confirm("Delete this inventory record?")) return;
        try {
          await api.delete(`/inventory/${id}`);
          await loadInventory();
        } catch (err) {
          listMsg.textContent = err.response?.data?.message || "Delete failed.";
          listMsg.className = "error";
        }
      });
    });
  } catch (err) {
    listMsg.textContent = "Failed to load inventory.";
    listMsg.className = "error";
  }
}

document.getElementById("createInvBtn").addEventListener("click", async () => {
  const productId = document.getElementById("newProductId").value.trim();
  const quantity = parseInt(document.getElementById("newQuantity").value);

  if (!productId || isNaN(quantity)) {
    createMsg.textContent = "Product ID and quantity required.";
    createMsg.className = "error";
    return;
  }

  try {
    await api.post("/inventory", { productId, quantity });
    createMsg.textContent = "Inventory created!";
    createMsg.className = "success";
    document.getElementById("newProductId").value = "";
    document.getElementById("newQuantity").value = "";
    await loadInventory();
  } catch (err) {
    createMsg.textContent = err.response?.data?.message || "Create failed.";
    createMsg.className = "error";
  }
});

loadInventory();
