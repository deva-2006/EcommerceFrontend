import"./theme-DIXUj2pu.js";import"./admin-common-C3DMPp_x.js";import{a as c}from"./api-COgbeFLf.js";import{s as e}from"./toast-BW1tHAZE.js";import"./loader-CCdczoS0.js";const o=document.getElementById("inventoryList");document.getElementById("listMsg");const d=document.getElementById("createMsg");async function l(){o.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{const r=await c.get("/inventory");if(r.data.length===0){o.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          </div>
          <h3 class="empty-state-title">No inventory records</h3>
          <p class="empty-state-desc">Create your first inventory record using the form above.</p>
        </div>`;return}o.innerHTML=r.data.map(t=>`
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
        </div>`).join(""),o.querySelectorAll(".addBtn").forEach(t=>{t.addEventListener("click",async n=>{const s=n.target.closest(".admin-item-card"),i=s.dataset.id,a=s.querySelector(".qtyInput").value;if(a)try{await c.put(`/inventory/${i}/add-stock?quantity=${a}`),e("Stock added.","success"),await l()}catch(u){e(u.response?.data?.message||"Add stock failed.","error")}})}),o.querySelectorAll(".setBtn").forEach(t=>{t.addEventListener("click",async n=>{const s=n.target.closest(".admin-item-card"),i=s.dataset.id,a=s.querySelector(".qtyInput").value;if(a)try{await c.put(`/inventory/${i}/update-stock?quantity=${a}`),e("Stock updated.","success"),await l()}catch(u){e(u.response?.data?.message||"Update failed.","error")}})}),o.querySelectorAll(".deleteBtn").forEach(t=>{t.addEventListener("click",async n=>{const i=n.target.closest(".admin-item-card").dataset.id;if(confirm("Delete this inventory record?"))try{await c.delete(`/inventory/${i}`),e("Record deleted.","success"),await l()}catch(a){e(a.response?.data?.message||"Delete failed.","error")}})})}catch{e("Failed to load inventory.","error")}}document.getElementById("createInvBtn").addEventListener("click",async()=>{const r=document.getElementById("newProductId").value.trim(),t=parseInt(document.getElementById("newQuantity").value);if(!r||isNaN(t)){d.textContent="Product ID and quantity required.",d.className="error mt-1";return}try{await c.post("/inventory",{productId:r,quantity:t}),e("Inventory created!","success"),document.getElementById("newProductId").value="",document.getElementById("newQuantity").value="",d.textContent="",await l()}catch(n){d.textContent=n.response?.data?.message||"Create failed.",d.className="error mt-1"}});l();
