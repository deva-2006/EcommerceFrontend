import "./admin-common.js";
import api from "./api.js";
import { showToast } from "../components/toast.js";

const listEl = document.getElementById("inventoryList");
const searchInput = document.getElementById("searchInput");

let allProducts = [];
let allItems = [];

function stockBadge(quantity) {
  if (quantity === 0) return `<span class="badge badge-cancelled" style="font-size:12px;">0 in stock</span>`;
  if (quantity <= 3) return `<span class="badge badge-pending" style="font-size:12px;">${quantity} in stock</span>`;
  return `<span class="badge badge-delivered" style="font-size:12px;">${quantity} in stock</span>`;
}

function renderProducts(items) {
  if (items.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7 4A2 2 0 0 0 21 16z"/></svg>
        </div>
        <h3 class="empty-state-title">No products found</h3>
        <p class="empty-state-desc">Create products in the Products section first.</p>
      </div>`;
    return;
  }

  listEl.innerHTML = items
    .map(
      (item) => `
      <div class="admin-item-card" data-id="${item.productId}" data-has-inventory="${item.hasInventory}">
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:120px;height:90px;background:var(--surface-2);border-radius:var(--radius-sm);flex-shrink:0;overflow:hidden;">
          <img src="${item.imageUrl || '/placeholder.svg'}" alt="${item.name}" style="width:100%;height:60px;object-fit:cover;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
          <div style="display:none;flex-direction:column;align-items:center;justify-content:center;height:100%;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          </div>
          ${stockBadge(item.quantity)}
        </div>
        <div class="admin-item-fields">
          <div style="font-weight:600;font-size:14px;margin-bottom:2px;">${item.name}</div>
          <div style="font-family:monospace;font-size:12px;color:var(--text-muted);margin-bottom:6px;word-break:break-all;">${item.productId}</div>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <div class="form-group" style="margin:0;">
              <input class="form-input qtyInput" type="number" placeholder="Amount" style="width:120px;" />
            </div>
          </div>
        </div>
        <div class="admin-item-actions">
          <button class="btn btn-primary btn-sm addBtn">Add Stock</button>
          <button class="btn btn-outline btn-sm setBtn">Set Exact</button>
          ${item.hasInventory ? `<button class="btn btn-ghost btn-sm deleteBtn" style="color:var(--danger);">Delete</button>` : ""}
        </div>
      </div>`
    )
    .join("");

  listEl.querySelectorAll(".addBtn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const card = e.target.closest(".admin-item-card");
      const id = card.dataset.id;
      const hasInv = card.dataset.hasInventory === "true";
      const qty = card.querySelector(".qtyInput").value;
      if (!qty) return;
      try {
        if (hasInv) {
          await api.put(`/inventory/${id}/add-stock?quantity=${qty}`);
        } else {
          await api.post("/inventory", { productId: id, quantity: parseInt(qty) });
        }
        showToast("Stock added.", "success");
        await loadData();
      } catch (err) {
        showToast(err.response?.data?.message || "Add stock failed.", "error");
      }
    });
  });

  listEl.querySelectorAll(".setBtn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const card = e.target.closest(".admin-item-card");
      const id = card.dataset.id;
      const hasInv = card.dataset.hasInventory === "true";
      const qty = card.querySelector(".qtyInput").value;
      if (!qty) return;
      try {
        if (hasInv) {
          await api.put(`/inventory/${id}/update-stock?quantity=${qty}`);
        } else {
          await api.post("/inventory", { productId: id, quantity: parseInt(qty) });
        }
        showToast("Stock updated.", "success");
        await loadData();
      } catch (err) {
        showToast(err.response?.data?.message || "Update failed.", "error");
      }
    });
  });

  listEl.querySelectorAll(".deleteBtn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const card = e.target.closest(".admin-item-card");
      const id = card.dataset.id;
      if (!confirm("Delete this inventory record?")) return;
      try {
        await api.delete(`/inventory/${id}`);
        showToast("Record deleted.", "success");
        await loadData();
      } catch (err) {
        showToast(err.response?.data?.message || "Delete failed.", "error");
      }
    });
  });
}

function filterProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) return allItems;
  return allItems.filter(
    (item) =>
      (item.name || "").toLowerCase().includes(q) ||
      (item.productId || "").toLowerCase().includes(q)
  );
}

searchInput?.addEventListener("input", () => {
  renderProducts(filterProducts(searchInput.value));
});

async function loadData() {
  listEl.innerHTML = `
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;

  try {
    const [prodRes, invRes] = await Promise.all([
      api.get("/products").catch(() => ({ data: [] })),
      api.get("/inventory").catch(() => ({ data: [] }))
    ]);

    const products = prodRes.data || [];
    const inventory = invRes.data || [];

    const invMap = {};
    inventory.forEach((i) => { invMap[i.productId] = i.quantity; });

    allItems = products.map((p) => ({
      productId: p.productId,
      name: p.name,
      imageUrl: p.imageUrl || "",
      quantity: invMap[p.productId] ?? 0,
      hasInventory: invMap[p.productId] !== undefined
    }));

    allProducts = products;

    renderProducts(allItems);
  } catch (err) {
    showToast("Failed to load data.", "error");
  }
}

loadData();
