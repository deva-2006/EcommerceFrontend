import"./theme-DurdcnNp.js";import"./admin-common-XvBSgCcD.js";import{a as m}from"./api-CfbUn0IC.js";import{s as d}from"./toast-BW1tHAZE.js";import"./loader-CCdczoS0.js";const u=document.getElementById("inventoryList");document.getElementById("listMsg");const l=document.getElementById("createMsg"),k=document.getElementById("searchInput");document.getElementById("newProductId");const i=document.getElementById("newProductId"),h=document.getElementById("newQuantity"),c=document.getElementById("autocompleteDropdown");let p=[],y=[],f={},g=null,a=-1;function b(e){f={},y=e,e.forEach(t=>{f[t.productId]=t})}function C(e){return f[e]?.name||""}function L(e){if(e.length===0){u.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7 4A2 2 0 0 0 21 16z"/></svg>
        </div>
        <h3 class="empty-state-title">No inventory records</h3>
        <p class="empty-state-desc">Create your first inventory record using the form above.</p>
      </div>`;return}u.innerHTML=e.map(t=>{const n=f[t.productId],o=n?.imageUrl||"/placeholder.svg",r=n?.name||t.productId;return`
      <div class="admin-item-card" data-id="${t.productId}">
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:120px;height:90px;background:var(--surface-2);border-radius:var(--radius-sm);flex-shrink:0;overflow:hidden;">
          <img src="${o}" alt="${r}" style="width:100%;height:60px;object-fit:cover;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
          <div style="display:none;flex-direction:column;align-items:center;justify-content:center;height:100%;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          </div>
          <span style="font-size:12px;color:var(--text-muted);margin-top:4px;font-weight:600;position:absolute;bottom:4px;">${t.quantity} units</span>
        </div>
        <div class="admin-item-fields">
          <div style="font-weight:600;font-size:14px;margin-bottom:2px;">${r}</div>
          <div style="font-family:monospace;font-size:12px;color:var(--text-muted);margin-bottom:6px;word-break:break-all;">${t.productId}</div>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <div class="form-group" style="margin:0;">
              <input class="form-input qtyInput" type="number" placeholder="Amount" style="width:120px;" />
            </div>
          </div>
        </div>
        <div class="admin-item-actions">
          <button class="btn btn-primary btn-sm addBtn">Add Stock</button>
          <button class="btn btn-outline btn-sm setBtn">Set Exact</button>
          <button class="btn btn-ghost btn-sm deleteBtn" style="color:var(--danger);">Delete</button>
        </div>
      </div>`}).join(""),u.querySelectorAll(".addBtn").forEach(t=>{t.addEventListener("click",async n=>{const o=n.target.closest(".admin-item-card"),r=o.dataset.id,s=o.querySelector(".qtyInput").value;if(s)try{await m.put(`/inventory/${r}/add-stock?quantity=${s}`),d("Stock added.","success"),await v()}catch(w){d(w.response?.data?.message||"Add stock failed.","error")}})}),u.querySelectorAll(".setBtn").forEach(t=>{t.addEventListener("click",async n=>{const o=n.target.closest(".admin-item-card"),r=o.dataset.id,s=o.querySelector(".qtyInput").value;if(s)try{await m.put(`/inventory/${r}/update-stock?quantity=${s}`),d("Stock updated.","success"),await v()}catch(w){d(w.response?.data?.message||"Update failed.","error")}})}),u.querySelectorAll(".deleteBtn").forEach(t=>{t.addEventListener("click",async n=>{const r=n.target.closest(".admin-item-card").dataset.id;if(confirm("Delete this inventory record?"))try{await m.delete(`/inventory/${r}`),d("Record deleted.","success"),await v()}catch(s){d(s.response?.data?.message||"Delete failed.","error")}})})}function q(e){const t=e.toLowerCase().trim();return t?p.filter(n=>{const o=C(n.productId).toLowerCase();return(n.productId||"").toLowerCase().includes(t)||o.includes(t)}):p}k?.addEventListener("input",()=>{L(q(k.value))});function x(e){if(e.length===0){c.innerHTML='<div class="autocomplete-empty">No products found</div>',c.classList.add("open");return}c.innerHTML=e.map((t,n)=>`
      <div class="autocomplete-item" data-product-id="${t.productId}" data-index="${n}">
        <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.name}" onerror="this.src='/placeholder.svg'" />
        <div class="autocomplete-item-info">
          <div class="autocomplete-item-name">${t.name}</div>
          <div class="autocomplete-item-id">${t.productId}</div>
        </div>
      </div>`).join(""),c.classList.add("open"),a=-1,c.querySelectorAll(".autocomplete-item").forEach(t=>{t.addEventListener("click",()=>{E(t.dataset.productId)})})}function E(e){const t=f[e];t&&(g=e,i.value=t.name,h.value="",c.classList.remove("open"),h.focus())}function I(){c.classList.remove("open"),a=-1}i.addEventListener("input",()=>{g=null;const e=i.value.trim().toLowerCase();if(!e){I();return}const t=y.filter(n=>(n.name||"").toLowerCase().includes(e)||(n.productId||"").toLowerCase().includes(e));x(t)});i.addEventListener("keydown",e=>{const t=c.querySelectorAll(".autocomplete-item");t.length&&(e.key==="ArrowDown"?(e.preventDefault(),a=Math.min(a+1,t.length-1),t.forEach((n,o)=>n.classList.toggle("highlighted",o===a))):e.key==="ArrowUp"?(e.preventDefault(),a=Math.max(a-1,0),t.forEach((n,o)=>n.classList.toggle("highlighted",o===a))):e.key==="Enter"&&a>=0?(e.preventDefault(),E(t[a].dataset.productId)):e.key==="Escape"&&I())});i.addEventListener("blur",()=>{setTimeout(I,200)});i.addEventListener("focus",()=>{const e=i.value.trim().toLowerCase();if(e){const t=y.filter(n=>(n.name||"").toLowerCase().includes(e)||(n.productId||"").toLowerCase().includes(e));x(t)}});async function v(){u.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{const[e,t]=await Promise.all([m.get("/inventory").catch(()=>({data:[]})),m.get("/products").catch(()=>({data:[]}))]);if(b(t.data||[]),p=e.data||[],p.length===0){u.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7 4A2 2 0 0 0 21 16z"/></svg>
          </div>
          <h3 class="empty-state-title">No inventory records</h3>
          <p class="empty-state-desc">Create your first inventory record using the form above.</p>
        </div>`;return}L(p)}catch{d("Failed to load inventory.","error")}}document.getElementById("createInvBtn").addEventListener("click",async()=>{const e=i.value.trim(),t=parseInt(h.value);if(!e||isNaN(t)){l.textContent="Please select a product and enter quantity.",l.className="error mt-1";return}let n=g;if(!n){const o=y.find(r=>(r.name||"").toLowerCase()===e.toLowerCase());if(o)n=o.productId;else{const r=y.find(s=>(s.name||"").toLowerCase().includes(e.toLowerCase()));r&&(n=r.productId)}}if(!n){l.textContent="Product not found. Please select from the dropdown.",l.className="error mt-1";return}try{await m.post("/inventory",{productId:n,quantity:t}),d("Inventory created!","success"),i.value="",h.value="",g=null,l.textContent="",await v()}catch(o){l.textContent=o.response?.data?.message||"Create failed.",l.className="error mt-1"}});v();
