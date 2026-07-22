import"./theme-CUIVG31D.js";import"./bg-effects-CAZEL-uF.js";import"./admin-common-BQOIVUIx.js";import{u as E,a as v,i as g}from"./api-N1SJr4cC.js";import{s as l}from"./toast-BW1tHAZE.js";function x(a,e=""){return new Promise(r=>{const t=document.createElement("div");t.className="modal-overlay",t.innerHTML=`
      <div class="modal-box">
        <h4>${a}</h4>
        ${e?`<p>${e}</p>`:""}
        <div class="modal-actions">
          <button class="secondary" id="modalCancelBtn">Cancel</button>
          <button id="modalConfirmBtn" style="background: var(--danger)">Delete</button>
        </div>
      </div>`,document.body.appendChild(t);const s=n=>{t.remove(),r(n)};t.querySelector("#modalCancelBtn").addEventListener("click",()=>s(!1)),t.querySelector("#modalConfirmBtn").addEventListener("click",()=>s(!0)),t.addEventListener("click",n=>{n.target===t&&s(!1)})})}const i=document.getElementById("productList");document.getElementById("listMsg");document.getElementById("createMsg");const f=document.getElementById("searchInput"),h=5;let m=[];function w(a){return a?a.type.startsWith("image/")?a.size>h*1024*1024?(l(`Image must be under ${h}MB.`,"error"),!1):!0:(l("Please choose an image file.","error"),!1):!0}function L(a){if(a.length===0){i.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
        </div>
        <h3 class="empty-state-title">No products yet</h3>
        <p class="empty-state-desc">Create your first product using the form above.</p>
      </div>`;return}i.innerHTML=a.map(e=>`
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
          <div style="font-family:monospace;font-size:12px;color:var(--text-muted);margin-bottom:4px;word-break:break-all;">${e.productId}</div>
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
      </div>`).join(""),i.querySelectorAll("[data-thumb-drop]").forEach(e=>{const r=e.querySelector(".editImageFile"),t=e.querySelector("img");e.addEventListener("click",()=>r.click()),e.addEventListener("dragover",s=>{s.preventDefault(),e.classList.add("drag-over")}),e.addEventListener("dragleave",()=>e.classList.remove("drag-over")),e.addEventListener("drop",s=>{s.preventDefault(),e.classList.remove("drag-over");const n=s.dataTransfer.files[0];if(n&&n.type.startsWith("image/")){const d=new DataTransfer;d.items.add(n),r.files=d.files;const c=new FileReader;c.onload=C=>{t.src=C.target.result},c.readAsDataURL(n)}}),r.addEventListener("change",()=>{if(r.files[0]){const s=new FileReader;s.onload=n=>{t.src=n.target.result},s.readAsDataURL(r.files[0])}})}),i.querySelectorAll(".saveBtn").forEach(e=>{e.addEventListener("click",async r=>{const t=r.target.closest(".admin-item-card"),s=t.dataset.id,n=t.querySelector(".editImageFile").files[0];if(!(n&&!w(n))){e.disabled=!0,e.textContent="Saving...";try{let d=t.dataset.currentImage||null;n&&(d=await E(n));const c={name:t.querySelector(".editName").value,description:t.querySelector(".editDesc").value,category:t.querySelector(".editCategory").value,price:parseFloat(t.querySelector(".editPrice").value),imageUrl:d};await v.put(`/products/${s}`,c),g(),l("Product updated.","success"),await p()}catch(d){l(d.response?.data?.message||"Update failed.","error"),e.disabled=!1,e.textContent="Save"}}})}),i.querySelectorAll(".deleteBtn").forEach(e=>{e.addEventListener("click",async r=>{const t=r.target.closest(".admin-item-card"),s=t.dataset.id,n=t.querySelector(".editName").value;if(await x(`Delete "${n}"?`,"This can't be undone."))try{await v.delete(`/products/${s}`),g(),l("Product deleted.","success"),await p()}catch(c){l(c.response?.data?.message||"Delete failed.","error")}})})}function P(a){const e=a.toLowerCase().trim();return e?m.filter(r=>(r.name||"").toLowerCase().includes(e)||(r.category||"").toLowerCase().includes(e)||(r.productId||"").toLowerCase().includes(e)):m}f?.addEventListener("input",()=>{L(P(f.value))});async function p(){i.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{if(m=(await v.get("/products")).data||[],m.length===0){i.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
          </div>
          <h3 class="empty-state-title">No products yet</h3>
          <p class="empty-state-desc">Create your first product using the form above.</p>
        </div>`;return}L(m)}catch{i.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon" style="background:var(--danger-soft);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        </div>
        <h3 class="empty-state-title">Failed to load products</h3>
        <p class="empty-state-desc">Please try refreshing the page.</p>
      </div>`}}let y=null;const o=document.getElementById("dropZone"),u=document.getElementById("imageFile"),k=document.getElementById("dropZoneContent"),b=document.getElementById("dropZonePreview"),S=document.getElementById("dropZoneImg"),M=document.getElementById("dropZoneRemove");function I(a){y=a;const e=new FileReader;e.onload=r=>{S.src=r.target.result,k.style.display="none",b.style.display="flex",o.classList.add("has-file")},e.readAsDataURL(a)}function B(){y=null,u.value="",k.style.display="",b.style.display="none",o.classList.remove("has-file")}o.addEventListener("click",()=>u.click());o.addEventListener("dragover",a=>{a.preventDefault(),o.classList.add("drag-over")});o.addEventListener("dragleave",()=>{o.classList.remove("drag-over")});o.addEventListener("drop",a=>{a.preventDefault(),o.classList.remove("drag-over");const e=a.dataTransfer.files[0];e&&e.type.startsWith("image/")&&I(e)});u.addEventListener("change",()=>{u.files[0]&&I(u.files[0])});M.addEventListener("click",a=>{a.stopPropagation(),B()});document.getElementById("createBtn").addEventListener("click",async a=>{const e=a.target,r=document.getElementById("uploadStatus"),t=y||u.files[0];if(!(t&&!w(t))){e.disabled=!0,e.textContent="Creating...";try{let s=null;t&&(r.textContent="Uploading image...",s=await E(t),r.textContent="Image uploaded.");const n={name:document.getElementById("name").value,description:document.getElementById("description").value,category:document.getElementById("category").value,price:parseFloat(document.getElementById("price").value),imageUrl:s};await v.post("/products",n),g(),l("Product created!","success"),document.getElementById("name").value="",document.getElementById("description").value="",document.getElementById("category").value="",document.getElementById("price").value="",B(),r.textContent="",await p()}catch(s){l(s.response?.data?.message||"Create failed.","error")}finally{e.disabled=!1,e.textContent="Create Product"}}});p();
