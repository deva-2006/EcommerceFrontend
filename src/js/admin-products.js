import "./admin-common.js";
import api, { invalidateProductsCache, uploadProductImage } from "./api.js";
import { confirmModal } from "../components/modal.js";
import { showToast } from "../components/toast.js";

const listEl = document.getElementById("productList");
const listMsg = document.getElementById("listMsg");
const createMsg = document.getElementById("createMsg");

const MAX_IMAGE_MB = 5;

function validateImage(file) {
  if (!file) return true;
  if (!file.type.startsWith("image/")) {
    showToast("Please choose an image file.", "error");
    return false;
  }
  if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
    showToast(`Image must be under ${MAX_IMAGE_MB}MB.`, "error");
    return false;
  }
  return true;
}

async function loadProducts() {
  listEl.innerHTML = `
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;

  try {
    const res = await api.get("/products");

    if (res.data.length === 0) {
      listEl.innerHTML = `<div class="empty-state"><div class="empty-icon">🗂️</div><p>No products yet. Create your first one above.</p></div>`;
      return;
    }

    listEl.innerHTML = res.data
      .map(
        (p) => `
        <div class="product-card" data-id="${p.productId}" data-current-image="${p.imageUrl || ''}">
          <img src="${p.imageUrl || '/placeholder.svg'}" alt="${p.name}" class="admin-thumb" onerror="this.src='/placeholder.svg'" />
          <input class="editName" value="${p.name}" />
          <textarea class="editDesc" rows="2">${p.description}</textarea>
          <input class="editCategory" value="${p.category}" />
          <input class="editPrice" type="number" value="${p.price}" />
          <input class="editImageFile" type="file" accept="image/*" />
          <button class="saveBtn">Save</button>
          <button class="deleteBtn secondary">Delete</button>
        </div>`
      )
      .join("");

    listEl.querySelectorAll(".saveBtn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const card = e.target.closest(".product-card");
        const id = card.dataset.id;
        const newFile = card.querySelector(".editImageFile").files[0];

        if (newFile && !validateImage(newFile)) return;

        btn.disabled = true;
        btn.textContent = "Saving...";

        try {
          let imageUrl = card.dataset.currentImage || null;
          if (newFile) {
            imageUrl = await uploadProductImage(newFile);
          }

          const body = {
            name: card.querySelector(".editName").value,
            description: card.querySelector(".editDesc").value,
            category: card.querySelector(".editCategory").value,
            price: parseFloat(card.querySelector(".editPrice").value),
            imageUrl
          };

          await api.put(`/products/${id}`, body);
          invalidateProductsCache();
          showToast("Product updated.", "success");
          await loadProducts();
        } catch (err) {
          showToast(err.response?.data?.message || "Update failed.", "error");
          btn.disabled = false;
          btn.textContent = "Save";
        }
      });
    });

    listEl.querySelectorAll(".deleteBtn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const card = e.target.closest(".product-card");
        const id = card.dataset.id;
        const name = card.querySelector(".editName").value;

        const ok = await confirmModal(`Delete "${name}"?`, "This can't be undone.");
        if (!ok) return;

        try {
          await api.delete(`/products/${id}`);
          invalidateProductsCache();
          showToast("Product deleted.", "success");
          await loadProducts();
        } catch (err) {
          showToast(err.response?.data?.message || "Delete failed.", "error");
        }
      });
    });
  } catch (err) {
    listEl.innerHTML = `<div class="empty-state"><div class="empty-icon">⚠️</div><p>Failed to load products.</p></div>`;
  }
}

document.getElementById("createBtn").addEventListener("click", async (e) => {
  const btn = e.target;
  const uploadStatus = document.getElementById("uploadStatus");
  const imageFile = document.getElementById("imageFile").files[0];

  if (imageFile && !validateImage(imageFile)) return;

  btn.disabled = true;
  btn.textContent = "Creating...";

  try {
    let imageUrl = null;
    if (imageFile) {
      uploadStatus.textContent = "Uploading image...";
      imageUrl = await uploadProductImage(imageFile);
      uploadStatus.textContent = "Image uploaded.";
    }

    const body = {
      name: document.getElementById("name").value,
      description: document.getElementById("description").value,
      category: document.getElementById("category").value,
      price: parseFloat(document.getElementById("price").value),
      imageUrl
    };

    await api.post("/products", body);
    invalidateProductsCache();
    showToast("Product created!", "success");
    document.getElementById("name").value = "";
    document.getElementById("description").value = "";
    document.getElementById("category").value = "";
    document.getElementById("price").value = "";
    document.getElementById("imageFile").value = "";
    uploadStatus.textContent = "";
    await loadProducts();
  } catch (err) {
    showToast(err.response?.data?.message || "Create failed.", "error");
  } finally {
    btn.disabled = false;
    btn.textContent = "Create Product";
  }
});

loadProducts();