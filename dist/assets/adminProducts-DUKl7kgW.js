import"./theme-D6zpCOSe.js";import"./admin-common-px7nA0KL.js";import{u as f,a as u,i as p}from"./api-B7m6n-MZ.js";import{s as i}from"./toast-BW1tHAZE.js";import"./loader-CCdczoS0.js";function B(a,e=""){return new Promise(n=>{const t=document.createElement("div");t.className="modal-overlay",t.innerHTML=`
      <div class="modal-box">
        <h4>${a}</h4>
        ${e?`<p>${e}</p>`:""}
        <div class="modal-actions">
          <button class="secondary" id="modalCancelBtn">Cancel</button>
          <button id="modalConfirmBtn" style="background: var(--danger)">Delete</button>
        </div>
      </div>`,document.body.appendChild(t);const r=s=>{t.remove(),n(s)};t.querySelector("#modalCancelBtn").addEventListener("click",()=>r(!1)),t.querySelector("#modalConfirmBtn").addEventListener("click",()=>r(!0)),t.addEventListener("click",s=>{s.target===t&&r(!1)})})}const l=document.getElementById("productList");document.getElementById("listMsg");document.getElementById("createMsg");const y=5;function h(a){return a?a.type.startsWith("image/")?a.size>y*1024*1024?(i(`Image must be under ${y}MB.`,"error"),!1):!0:(i("Please choose an image file.","error"),!1):!0}async function v(){l.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{const a=await u.get("/products");if(a.data.length===0){l.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
          </div>
          <h3 class="empty-state-title">No products yet</h3>
          <p class="empty-state-desc">Create your first product using the form above.</p>
        </div>`;return}l.innerHTML=a.data.map(e=>`
        <div class="admin-item-card" data-id="${e.productId}" data-current-image="${e.imageUrl||""}">
          <div class="thumb-drop-zone" data-thumb-drop>
            <input type="file" accept="image/*" class="editImageFile" hidden />
            <img src="${e.imageUrl||"/placeholder.svg"}" alt="${e.name}" class="admin-item-thumb" onerror="this.src='/placeholder.svg'" />
            <div class="thumb-drop-overlay">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              Drop image
            </div>
          </div>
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
          </div>
          <div class="admin-item-actions">
            <button class="btn btn-primary btn-sm saveBtn">Save</button>
            <button class="btn btn-outline btn-sm deleteBtn">Delete</button>
          </div>
        </div>`).join(""),l.querySelectorAll("[data-thumb-drop]").forEach(e=>{const n=e.querySelector(".editImageFile"),t=e.querySelector("img");e.addEventListener("click",()=>n.click()),e.addEventListener("dragover",r=>{r.preventDefault(),e.classList.add("drag-over")}),e.addEventListener("dragleave",()=>e.classList.remove("drag-over")),e.addEventListener("drop",r=>{r.preventDefault(),e.classList.remove("drag-over");const s=r.dataTransfer.files[0];if(s&&s.type.startsWith("image/")){const o=new DataTransfer;o.items.add(s),n.files=o.files;const c=new FileReader;c.onload=k=>{t.src=k.target.result},c.readAsDataURL(s)}}),n.addEventListener("change",()=>{if(n.files[0]){const r=new FileReader;r.onload=s=>{t.src=s.target.result},r.readAsDataURL(n.files[0])}})}),l.querySelectorAll(".saveBtn").forEach(e=>{e.addEventListener("click",async n=>{const t=n.target.closest(".admin-item-card"),r=t.dataset.id,s=t.querySelector(".editImageFile").files[0];if(!(s&&!h(s))){e.disabled=!0,e.textContent="Saving...";try{let o=t.dataset.currentImage||null;s&&(o=await f(s));const c={name:t.querySelector(".editName").value,description:t.querySelector(".editDesc").value,category:t.querySelector(".editCategory").value,price:parseFloat(t.querySelector(".editPrice").value),imageUrl:o};await u.put(`/products/${r}`,c),p(),i("Product updated.","success"),await v()}catch(o){i(o.response?.data?.message||"Update failed.","error"),e.disabled=!1,e.textContent="Save"}}})}),l.querySelectorAll(".deleteBtn").forEach(e=>{e.addEventListener("click",async n=>{const t=n.target.closest(".admin-item-card"),r=t.dataset.id,s=t.querySelector(".editName").value;if(await B(`Delete "${s}"?`,"This can't be undone."))try{await u.delete(`/products/${r}`),p(),i("Product deleted.","success"),await v()}catch(c){i(c.response?.data?.message||"Delete failed.","error")}})})}catch{l.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon" style="background:var(--danger-soft);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        </div>
        <h3 class="empty-state-title">Failed to load products</h3>
        <p class="empty-state-desc">Please try refreshing the page.</p>
      </div>`}}let g=null;const d=document.getElementById("dropZone"),m=document.getElementById("imageFile"),E=document.getElementById("dropZoneContent"),w=document.getElementById("dropZonePreview"),I=document.getElementById("dropZoneImg"),x=document.getElementById("dropZoneRemove");function b(a){g=a;const e=new FileReader;e.onload=n=>{I.src=n.target.result,E.style.display="none",w.style.display="flex",d.classList.add("has-file")},e.readAsDataURL(a)}function L(){g=null,m.value="",E.style.display="",w.style.display="none",d.classList.remove("has-file")}d.addEventListener("click",()=>m.click());d.addEventListener("dragover",a=>{a.preventDefault(),d.classList.add("drag-over")});d.addEventListener("dragleave",()=>{d.classList.remove("drag-over")});d.addEventListener("drop",a=>{a.preventDefault(),d.classList.remove("drag-over");const e=a.dataTransfer.files[0];e&&e.type.startsWith("image/")&&b(e)});m.addEventListener("change",()=>{m.files[0]&&b(m.files[0])});x.addEventListener("click",a=>{a.stopPropagation(),L()});document.getElementById("createBtn").addEventListener("click",async a=>{const e=a.target,n=document.getElementById("uploadStatus"),t=g||m.files[0];if(!(t&&!h(t))){e.disabled=!0,e.textContent="Creating...";try{let r=null;t&&(n.textContent="Uploading image...",r=await f(t),n.textContent="Image uploaded.");const s={name:document.getElementById("name").value,description:document.getElementById("description").value,category:document.getElementById("category").value,price:parseFloat(document.getElementById("price").value),imageUrl:r};await u.post("/products",s),p(),i("Product created!","success"),document.getElementById("name").value="",document.getElementById("description").value="",document.getElementById("category").value="",document.getElementById("price").value="",L(),n.textContent="",await v()}catch(r){i(r.response?.data?.message||"Create failed.","error")}finally{e.disabled=!1,e.textContent="Create Product"}}});v();
