import"./theme-DeBqlcx3.js";import"./admin-common-CH4cIgnM.js";import{a as c}from"./api-CMDwQVFu.js";import{s as r}from"./toast-BW1tHAZE.js";import"./loader-CCdczoS0.js";const s=document.getElementById("inventoryList");document.getElementById("listMsg");const d=document.getElementById("createMsg"),v=document.getElementById("searchInput");let l=[];function y(e){if(e.length===0){s.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7 4A2 2 0 0 0 21 16z"/></svg>
        </div>
        <h3 class="empty-state-title">No inventory records</h3>
        <p class="empty-state-desc">Create your first inventory record using the form above.</p>
      </div>`;return}s.innerHTML=e.map(t=>`
      <div class="admin-item-card" data-id="${t.productId}">
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:120px;height:90px;background:var(--surface-2);border-radius:var(--radius-sm);flex-shrink:0;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          <span style="font-size:12px;color:var(--text-muted);margin-top:4px;font-weight:600;">${t.quantity} units</span>
        </div>
        <div class="admin-item-fields">
          <div style="font-family:monospace;font-size:13px;color:var(--text-muted);margin-bottom:4px;">${t.productId}</div>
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
      </div>`).join(""),s.querySelectorAll(".addBtn").forEach(t=>{t.addEventListener("click",async n=>{const o=n.target.closest(".admin-item-card"),i=o.dataset.id,a=o.querySelector(".qtyInput").value;if(a)try{await c.put(`/inventory/${i}/add-stock?quantity=${a}`),r("Stock added.","success"),await u()}catch(m){r(m.response?.data?.message||"Add stock failed.","error")}})}),s.querySelectorAll(".setBtn").forEach(t=>{t.addEventListener("click",async n=>{const o=n.target.closest(".admin-item-card"),i=o.dataset.id,a=o.querySelector(".qtyInput").value;if(a)try{await c.put(`/inventory/${i}/update-stock?quantity=${a}`),r("Stock updated.","success"),await u()}catch(m){r(m.response?.data?.message||"Update failed.","error")}})}),s.querySelectorAll(".deleteBtn").forEach(t=>{t.addEventListener("click",async n=>{const i=n.target.closest(".admin-item-card").dataset.id;if(confirm("Delete this inventory record?"))try{await c.delete(`/inventory/${i}`),r("Record deleted.","success"),await u()}catch(a){r(a.response?.data?.message||"Delete failed.","error")}})})}function p(e){const t=e.toLowerCase().trim();return t?l.filter(n=>(n.productId||"").toLowerCase().includes(t)):l}v?.addEventListener("input",()=>{y(p(v.value))});async function u(){s.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{if(l=(await c.get("/inventory")).data||[],l.length===0){s.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7 4A2 2 0 0 0 21 16z"/></svg>
          </div>
          <h3 class="empty-state-title">No inventory records</h3>
          <p class="empty-state-desc">Create your first inventory record using the form above.</p>
        </div>`;return}y(l)}catch{r("Failed to load inventory.","error")}}document.getElementById("createInvBtn").addEventListener("click",async()=>{const e=document.getElementById("newProductId").value.trim(),t=parseInt(document.getElementById("newQuantity").value);if(!e||isNaN(t)){d.textContent="Product ID and quantity required.",d.className="error mt-1";return}try{await c.post("/inventory",{productId:e,quantity:t}),r("Inventory created!","success"),document.getElementById("newProductId").value="",document.getElementById("newQuantity").value="",d.textContent="",await u()}catch(n){d.textContent=n.response?.data?.message||"Create failed.",d.className="error mt-1"}});u();
