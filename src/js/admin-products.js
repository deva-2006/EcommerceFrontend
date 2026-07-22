import "./admin-common.js";
import api, { invalidateProductsCache, uploadProductImage } from "./api.js";
import { confirmModal } from "../components/modal.js";
import { showToast } from "../components/toast.js";
import { renderFooter } from "../components/footer.js";

const listEl = document.getElementById("productList");
const listMsg = document.getElementById("listMsg");
const createMsg = document.getElementById("createMsg");
const searchInput = document.getElementById("searchInput");

const MAX_IMAGE_MB = 5;
let allProducts = [];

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

function renderProducts(products) {
  if (products.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
        </div>
        <h3 class="empty-state-title">No products yet</h3>
        <p class="empty-state-desc">Create your first product using the form above.</p>
      </div>`;
    return;
  }

  listEl.innerHTML = products
    .map(
      (p) => `
      <div class="admin-item-card" data-id="${p.productId}" data-current-image="${p.imageUrl || ''}">
        <div class="thumb-drop-zone" data-thumb-drop>
          <input type="file" accept="image/*" class="editImageFile" hidden />
          <img src="${p.imageUrl || '/placeholder.svg'}" alt="${p.name}" class="admin-item-thumb" onerror="this.src='/placeholder.svg'" />
          <div class="thumb-drop-overlay">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Drop image
          </div>
        </div>
        <div class="admin-item-fields">
          <div style="font-family:monospace;font-size:12px;color:var(--text-muted);margin-bottom:4px;word-break:break-all;">${p.productId}</div>
          <div class="form-group" style="margin-bottom:8px;">
            <input class="form-input editName" value="${p.name}" />
          </div>
          <div class="form-group" style="margin-bottom:8px;">
            <textarea class="form-textarea editDesc" rows="2">${p.description}</textarea>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="form-group" style="margin-bottom:0;">
              <input class="form-input editCategory" value="${p.category}" placeholder="Category" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <input class="form-input editPrice" type="number" value="${p.price}" placeholder="Price" />
            </div>
          </div>
        </div>
        <div class="admin-item-actions">
          <button class="btn btn-primary btn-sm saveBtn">Save</button>
          <button class="btn btn-outline btn-sm deleteBtn">Delete</button>
        </div>
      </div>`
    )
    .join("");

  listEl.querySelectorAll("[data-thumb-drop]").forEach((zone) => {
    const input = zone.querySelector(".editImageFile");
    const img = zone.querySelector("img");

    zone.addEventListener("click", () => input.click());

    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("drag-over");
    });

    zone.addEventListener("dragleave", () => zone.classList.remove("drag-over"));

    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("drag-over");
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        const dt = new DataTransfer();
        dt.items.add(file);
        input.files = dt.files;
        const reader = new FileReader();
        reader.onload = (ev) => { img.src = ev.target.result; };
        reader.readAsDataURL(file);
      }
    });

    input.addEventListener("change", () => {
      if (input.files[0]) {
        const reader = new FileReader();
        reader.onload = (ev) => { img.src = ev.target.result; };
        reader.readAsDataURL(input.files[0]);
      }
    });
  });

  listEl.querySelectorAll(".saveBtn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const card = e.target.closest(".admin-item-card");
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
      const card = e.target.closest(".admin-item-card");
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
}

function filterProducts(query) {
  const q = query.toLowerCase().trim();
  if (!q) return allProducts;
  return allProducts.filter(
    (p) =>
      (p.name || "").toLowerCase().includes(q) ||
      (p.category || "").toLowerCase().includes(q) ||
      (p.productId || "").toLowerCase().includes(q)
  );
}

searchInput?.addEventListener("input", () => {
  renderProducts(filterProducts(searchInput.value));
});

async function loadProducts() {
  listEl.innerHTML = `
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;

  try {
    const res = await api.get("/products");
    allProducts = res.data || [];

    if (allProducts.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
          </div>
          <h3 class="empty-state-title">No products yet</h3>
          <p class="empty-state-desc">Create your first product using the form above.</p>
        </div>`;
      return;
    }

    renderProducts(allProducts);
  } catch (err) {
    listEl.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon" style="background:var(--danger-soft);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        </div>
        <h3 class="empty-state-title">Failed to load products</h3>
        <p class="empty-state-desc">Please try refreshing the page.</p>
      </div>`;
  }
}

let droppedFile = null;

const dropZone = document.getElementById("dropZone");
const dropZoneInput = document.getElementById("imageFile");
const dropZoneContent = document.getElementById("dropZoneContent");
const dropZonePreview = document.getElementById("dropZonePreview");
const dropZoneImg = document.getElementById("dropZoneImg");
const dropZoneRemove = document.getElementById("dropZoneRemove");

function showPreview(file) {
  droppedFile = file;
  const reader = new FileReader();
  reader.onload = (e) => {
    dropZoneImg.src = e.target.result;
    dropZoneContent.style.display = "none";
    dropZonePreview.style.display = "flex";
    dropZone.classList.add("has-file");
  };
  reader.readAsDataURL(file);
}

function clearPreview() {
  droppedFile = null;
  dropZoneInput.value = "";
  dropZoneContent.style.display = "";
  dropZonePreview.style.display = "none";
  dropZone.classList.remove("has-file");
}

dropZone.addEventListener("click", () => dropZoneInput.click());

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("drag-over");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("drag-over");
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("drag-over");
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith("image/")) {
    showPreview(file);
  }
});

dropZoneInput.addEventListener("change", () => {
  if (dropZoneInput.files[0]) showPreview(dropZoneInput.files[0]);
});

dropZoneRemove.addEventListener("click", (e) => {
  e.stopPropagation();
  clearPreview();
});

document.getElementById("createBtn").addEventListener("click", async (e) => {
  const btn = e.target;
  const uploadStatus = document.getElementById("uploadStatus");
  const imageFile = droppedFile || dropZoneInput.files[0];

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
    clearPreview();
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

const sortSelect = document.getElementById("sortSelect");

function updateProductList() {
  const query = (searchInput?.value || "").toLowerCase().trim();
  const sortMode = sortSelect?.value || "default";

  let filtered = allProducts.filter(
    (p) =>
      (p.name || "").toLowerCase().includes(query) ||
      (p.category || "").toLowerCase().includes(query) ||
      (p.productId || "").toLowerCase().includes(query)
  );

  if (sortMode === "price-asc") {
    filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
  } else if (sortMode === "price-desc") {
    filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
  } else if (sortMode === "name-asc") {
    filtered.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  }

  renderProducts(filtered);
}

searchInput?.addEventListener("input", updateProductList);
sortSelect?.addEventListener("change", updateProductList);

renderFooter();
