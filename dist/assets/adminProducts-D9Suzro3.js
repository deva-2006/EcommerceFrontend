import"./theme-DIXUj2pu.js";import"./admin-common-C3DMPp_x.js";import{u as p,a as l,i as u}from"./api-COgbeFLf.js";import{s as n}from"./toast-BW1tHAZE.js";import"./loader-CCdczoS0.js";function y(i,e=""){return new Promise(s=>{const t=document.createElement("div");t.className="modal-overlay",t.innerHTML=`
      <div class="modal-box">
        <h4>${i}</h4>
        ${e?`<p>${e}</p>`:""}
        <div class="modal-actions">
          <button class="secondary" id="modalCancelBtn">Cancel</button>
          <button id="modalConfirmBtn" style="background: var(--danger)">Delete</button>
        </div>
      </div>`,document.body.appendChild(t);const a=r=>{t.remove(),s(r)};t.querySelector("#modalCancelBtn").addEventListener("click",()=>a(!1)),t.querySelector("#modalConfirmBtn").addEventListener("click",()=>a(!0)),t.addEventListener("click",r=>{r.target===t&&a(!1)})})}const o=document.getElementById("productList");document.getElementById("listMsg");document.getElementById("createMsg");const g=5;function v(i){return i?i.type.startsWith("image/")?i.size>g*1024*1024?(n(`Image must be under ${g}MB.`,"error"),!1):!0:(n("Please choose an image file.","error"),!1):!0}async function c(){o.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{const i=await l.get("/products");if(i.data.length===0){o.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
          </div>
          <h3 class="empty-state-title">No products yet</h3>
          <p class="empty-state-desc">Create your first product using the form above.</p>
        </div>`;return}o.innerHTML=i.data.map(e=>`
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
        </div>`).join(""),o.querySelectorAll(".saveBtn").forEach(e=>{e.addEventListener("click",async s=>{const t=s.target.closest(".admin-item-card"),a=t.dataset.id,r=t.querySelector(".editImageFile").files[0];if(!(r&&!v(r))){e.disabled=!0,e.textContent="Saving...";try{let d=t.dataset.currentImage||null;r&&(d=await p(r));const m={name:t.querySelector(".editName").value,description:t.querySelector(".editDesc").value,category:t.querySelector(".editCategory").value,price:parseFloat(t.querySelector(".editPrice").value),imageUrl:d};await l.put(`/products/${a}`,m),u(),n("Product updated.","success"),await c()}catch(d){n(d.response?.data?.message||"Update failed.","error"),e.disabled=!1,e.textContent="Save"}}})}),o.querySelectorAll(".deleteBtn").forEach(e=>{e.addEventListener("click",async s=>{const t=s.target.closest(".admin-item-card"),a=t.dataset.id,r=t.querySelector(".editName").value;if(await y(`Delete "${r}"?`,"This can't be undone."))try{await l.delete(`/products/${a}`),u(),n("Product deleted.","success"),await c()}catch(m){n(m.response?.data?.message||"Delete failed.","error")}})})}catch{o.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon" style="background:var(--danger-soft);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        </div>
        <h3 class="empty-state-title">Failed to load products</h3>
        <p class="empty-state-desc">Please try refreshing the page.</p>
      </div>`}}document.getElementById("createBtn").addEventListener("click",async i=>{const e=i.target,s=document.getElementById("uploadStatus"),t=document.getElementById("imageFile").files[0];if(!(t&&!v(t))){e.disabled=!0,e.textContent="Creating...";try{let a=null;t&&(s.textContent="Uploading image...",a=await p(t),s.textContent="Image uploaded.");const r={name:document.getElementById("name").value,description:document.getElementById("description").value,category:document.getElementById("category").value,price:parseFloat(document.getElementById("price").value),imageUrl:a};await l.post("/products",r),u(),n("Product created!","success"),document.getElementById("name").value="",document.getElementById("description").value="",document.getElementById("category").value="",document.getElementById("price").value="",document.getElementById("imageFile").value="",s.textContent="",await c()}catch(a){n(a.response?.data?.message||"Create failed.","error")}finally{e.disabled=!1,e.textContent="Create Product"}}});c();
