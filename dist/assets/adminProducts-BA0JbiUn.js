import"./theme-Dx3vJTUg.js";import"./admin-common-DvMsAxov.js";import{u as f,a as m,i as v}from"./api-DPWiTLUh.js";import{s as d}from"./toast-BW1tHAZE.js";import"./loader-CCdczoS0.js";function w(a,e=""){return new Promise(o=>{const t=document.createElement("div");t.className="modal-overlay",t.innerHTML=`
      <div class="modal-box">
        <h4>${a}</h4>
        ${e?`<p>${e}</p>`:""}
        <div class="modal-actions">
          <button class="secondary" id="modalCancelBtn">Cancel</button>
          <button id="modalConfirmBtn" style="background: var(--danger)">Delete</button>
        </div>
      </div>`,document.body.appendChild(t);const r=n=>{t.remove(),o(n)};t.querySelector("#modalCancelBtn").addEventListener("click",()=>r(!1)),t.querySelector("#modalConfirmBtn").addEventListener("click",()=>r(!0)),t.addEventListener("click",n=>{n.target===t&&r(!1)})})}const i=document.getElementById("productList");document.getElementById("listMsg");document.getElementById("createMsg");const y=5;function h(a){return a?a.type.startsWith("image/")?a.size>y*1024*1024?(d(`Image must be under ${y}MB.`,"error"),!1):!0:(d("Please choose an image file.","error"),!1):!0}async function u(){i.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{const a=await m.get("/products");if(a.data.length===0){i.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
          </div>
          <h3 class="empty-state-title">No products yet</h3>
          <p class="empty-state-desc">Create your first product using the form above.</p>
        </div>`;return}i.innerHTML=a.data.map(e=>`
        <div class="admin-item-card" data-id="${e.productId}" data-current-image="${e.imageUrl||""}">
          <img src="${e.imageUrl||"/placeholder.svg"}" alt="${e.name}" class="admin-item-thumb" onerror="this.src='/placeholder.svg'" />
          <div class="admin-item-fields">
            <div class="form-group" style="margin-bottom:8px;">
              <input class="form-input editName" value="${e.name}" />
            </div>
            <div class="form-group" style="margin-bottom:8px;">
              <textarea class="form-textarea editDesc" rows="2">${e.description}</textarea>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <div class="form-group" style="margin-bottom:0;">
                <input class="form-input editCategory" value="${e.category}" placeholder="Category" />
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <input class="form-input editPrice" type="number" value="${e.price}" placeholder="Price" />
              </div>
            </div>
            <div class="form-group" style="margin-top:8px;margin-bottom:0;">
              <input class="form-input editImageFile" type="file" accept="image/*" />
            </div>
          </div>
          <div class="admin-item-actions">
            <button class="btn btn-primary btn-sm saveBtn">Save</button>
            <button class="btn btn-outline btn-sm deleteBtn">Delete</button>
          </div>
        </div>`).join(""),i.querySelectorAll(".saveBtn").forEach(e=>{e.addEventListener("click",async o=>{const t=o.target.closest(".admin-item-card"),r=t.dataset.id,n=t.querySelector(".editImageFile").files[0];if(!(n&&!h(n))){e.disabled=!0,e.textContent="Saving...";try{let c=t.dataset.currentImage||null;n&&(c=await f(n));const p={name:t.querySelector(".editName").value,description:t.querySelector(".editDesc").value,category:t.querySelector(".editCategory").value,price:parseFloat(t.querySelector(".editPrice").value),imageUrl:c};await m.put(`/products/${r}`,p),v(),d("Product updated.","success"),await u()}catch(c){d(c.response?.data?.message||"Update failed.","error"),e.disabled=!1,e.textContent="Save"}}})}),i.querySelectorAll(".deleteBtn").forEach(e=>{e.addEventListener("click",async o=>{const t=o.target.closest(".admin-item-card"),r=t.dataset.id,n=t.querySelector(".editName").value;if(await w(`Delete "${n}"?`,"This can't be undone."))try{await m.delete(`/products/${r}`),v(),d("Product deleted.","success"),await u()}catch(p){d(p.response?.data?.message||"Delete failed.","error")}})})}catch{i.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon" style="background:var(--danger-soft);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        </div>
        <h3 class="empty-state-title">Failed to load products</h3>
        <p class="empty-state-desc">Please try refreshing the page.</p>
      </div>`}}let g=null;const s=document.getElementById("dropZone"),l=document.getElementById("imageFile"),E=document.getElementById("dropZoneContent"),B=document.getElementById("dropZonePreview"),k=document.getElementById("dropZoneImg"),C=document.getElementById("dropZoneRemove");function b(a){g=a;const e=new FileReader;e.onload=o=>{k.src=o.target.result,E.style.display="none",B.style.display="flex",s.classList.add("has-file")},e.readAsDataURL(a)}function I(){g=null,l.value="",E.style.display="",B.style.display="none",s.classList.remove("has-file")}s.addEventListener("click",()=>l.click());s.addEventListener("dragover",a=>{a.preventDefault(),s.classList.add("drag-over")});s.addEventListener("dragleave",()=>{s.classList.remove("drag-over")});s.addEventListener("drop",a=>{a.preventDefault(),s.classList.remove("drag-over");const e=a.dataTransfer.files[0];e&&e.type.startsWith("image/")&&b(e)});l.addEventListener("change",()=>{l.files[0]&&b(l.files[0])});C.addEventListener("click",a=>{a.stopPropagation(),I()});document.getElementById("createBtn").addEventListener("click",async a=>{const e=a.target,o=document.getElementById("uploadStatus"),t=g||l.files[0];if(!(t&&!h(t))){e.disabled=!0,e.textContent="Creating...";try{let r=null;t&&(o.textContent="Uploading image...",r=await f(t),o.textContent="Image uploaded.");const n={name:document.getElementById("name").value,description:document.getElementById("description").value,category:document.getElementById("category").value,price:parseFloat(document.getElementById("price").value),imageUrl:r};await m.post("/products",n),v(),d("Product created!","success"),document.getElementById("name").value="",document.getElementById("description").value="",document.getElementById("category").value="",document.getElementById("price").value="",I(),o.textContent="",await u()}catch(r){d(r.response?.data?.message||"Create failed.","error")}finally{e.disabled=!1,e.textContent="Create Product"}}});u();
