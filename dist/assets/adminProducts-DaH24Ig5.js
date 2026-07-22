import"./theme-Bc7WlIsj.js";/* empty css              */import"./bg-effects-CAZEL-uF.js";import"./admin-common-BOwMNBwR.js";import{u as E,a as p,i as y}from"./api-Blkh-E6M.js";import{c as S}from"./modal-DiNd1GxW.js";import{s as l}from"./toast-gioryfAq.js";const d=document.getElementById("productList");document.getElementById("listMsg");document.getElementById("createMsg");const v=document.getElementById("searchInput"),w=5;let u=[];function L(a){return a?a.type.startsWith("image/")?a.size>w*1024*1024?(l(`Image must be under ${w}MB.`,"error"),!1):!0:(l("Please choose an image file.","error"),!1):!0}function f(a){if(a.length===0){d.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
        </div>
        <h3 class="empty-state-title">No products yet</h3>
        <p class="empty-state-desc">Create your first product using the form above.</p>
      </div>`;return}d.innerHTML=a.map(e=>`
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
      </div>`).join(""),d.querySelectorAll("[data-thumb-drop]").forEach(e=>{const r=e.querySelector(".editImageFile"),t=e.querySelector("img");e.addEventListener("click",()=>r.click()),e.addEventListener("dragover",s=>{s.preventDefault(),e.classList.add("drag-over")}),e.addEventListener("dragleave",()=>e.classList.remove("drag-over")),e.addEventListener("drop",s=>{s.preventDefault(),e.classList.remove("drag-over");const o=s.dataTransfer.files[0];if(o&&o.type.startsWith("image/")){const n=new DataTransfer;n.items.add(o),r.files=n.files;const c=new FileReader;c.onload=P=>{t.src=P.target.result},c.readAsDataURL(o)}}),r.addEventListener("change",()=>{if(r.files[0]){const s=new FileReader;s.onload=o=>{t.src=o.target.result},s.readAsDataURL(r.files[0])}})}),d.querySelectorAll(".saveBtn").forEach(e=>{e.addEventListener("click",async r=>{const t=r.target.closest(".admin-item-card"),s=t.dataset.id,o=t.querySelector(".editImageFile").files[0];if(!(o&&!L(o))){e.disabled=!0,e.textContent="Saving...";try{let n=t.dataset.currentImage||null;o&&(n=await E(o));const c={name:t.querySelector(".editName").value,description:t.querySelector(".editDesc").value,category:t.querySelector(".editCategory").value,price:parseFloat(t.querySelector(".editPrice").value),imageUrl:n};await p.put(`/products/${s}`,c),y(),l("Product updated.","success"),await g()}catch(n){l(n.response?.data?.message||"Update failed.","error"),e.disabled=!1,e.textContent="Save"}}})}),d.querySelectorAll(".deleteBtn").forEach(e=>{e.addEventListener("click",async r=>{const t=r.target.closest(".admin-item-card"),s=t.dataset.id,o=t.querySelector(".editName").value;if(await S(`Delete "${o}"?`,"This can't be undone."))try{await p.delete(`/products/${s}`),y(),l("Product deleted.","success"),await g()}catch(c){l(c.response?.data?.message||"Delete failed.","error")}})})}function M(a){const e=a.toLowerCase().trim();return e?u.filter(r=>(r.name||"").toLowerCase().includes(e)||(r.category||"").toLowerCase().includes(e)||(r.productId||"").toLowerCase().includes(e)):u}v?.addEventListener("input",()=>{f(M(v.value))});async function g(){d.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{if(u=(await p.get("/products")).data||[],u.length===0){d.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/></svg>
          </div>
          <h3 class="empty-state-title">No products yet</h3>
          <p class="empty-state-desc">Create your first product using the form above.</p>
        </div>`;return}f(u)}catch{d.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon" style="background:var(--danger-soft);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        </div>
        <h3 class="empty-state-title">Failed to load products</h3>
        <p class="empty-state-desc">Please try refreshing the page.</p>
      </div>`}}let h=null;const i=document.getElementById("dropZone"),m=document.getElementById("imageFile"),I=document.getElementById("dropZoneContent"),k=document.getElementById("dropZonePreview"),D=document.getElementById("dropZoneImg"),q=document.getElementById("dropZoneRemove");function B(a){h=a;const e=new FileReader;e.onload=r=>{D.src=r.target.result,I.style.display="none",k.style.display="flex",i.classList.add("has-file")},e.readAsDataURL(a)}function b(){h=null,m.value="",I.style.display="",k.style.display="none",i.classList.remove("has-file")}i.addEventListener("click",()=>m.click());i.addEventListener("dragover",a=>{a.preventDefault(),i.classList.add("drag-over")});i.addEventListener("dragleave",()=>{i.classList.remove("drag-over")});i.addEventListener("drop",a=>{a.preventDefault(),i.classList.remove("drag-over");const e=a.dataTransfer.files[0];e&&e.type.startsWith("image/")&&B(e)});m.addEventListener("change",()=>{m.files[0]&&B(m.files[0])});q.addEventListener("click",a=>{a.stopPropagation(),b()});document.getElementById("createBtn").addEventListener("click",async a=>{const e=a.target,r=document.getElementById("uploadStatus"),t=h||m.files[0];if(!(t&&!L(t))){e.disabled=!0,e.textContent="Creating...";try{let s=null;t&&(r.textContent="Uploading image...",s=await E(t),r.textContent="Image uploaded.");const o={name:document.getElementById("name").value,description:document.getElementById("description").value,category:document.getElementById("category").value,price:parseFloat(document.getElementById("price").value),imageUrl:s};await p.post("/products",o),y(),l("Product created!","success"),document.getElementById("name").value="",document.getElementById("description").value="",document.getElementById("category").value="",document.getElementById("price").value="",b(),r.textContent="",await g()}catch(s){l(s.response?.data?.message||"Create failed.","error")}finally{e.disabled=!1,e.textContent="Create Product"}}});g();const C=document.getElementById("sortSelect");function x(){const a=(v?.value||"").toLowerCase().trim(),e=C?.value||"default";let r=u.filter(t=>(t.name||"").toLowerCase().includes(a)||(t.category||"").toLowerCase().includes(a)||(t.productId||"").toLowerCase().includes(a));e==="price-asc"?r.sort((t,s)=>(t.price||0)-(s.price||0)):e==="price-desc"?r.sort((t,s)=>(s.price||0)-(t.price||0)):e==="name-asc"&&r.sort((t,s)=>(t.name||"").localeCompare(s.name||"")),f(r)}v?.addEventListener("input",x);C?.addEventListener("change",x);
