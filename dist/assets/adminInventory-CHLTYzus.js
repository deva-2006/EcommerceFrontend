import"./theme-Bc7WlIsj.js";/* empty css              */import"./bg-effects-CAZEL-uF.js";import"./admin-common-BOwMNBwR.js";import{a as d}from"./api-Blkh-E6M.js";import{s as r}from"./toast-gioryfAq.js";import{c as m}from"./modal-DiNd1GxW.js";const c=document.getElementById("inventoryList"),p=document.getElementById("searchInput");let h=[],u=[];function f(s){let t="stock-healthy";s<5?t="stock-critical":s<=20&&(t="stock-low");const e=Math.min(100,s/50*100);return`
    <div style="width:100%; padding:4px;">
      <div style="font-size:10px;text-align:center;margin-bottom:2px;font-weight:600;">${s} in stock</div>
      <div class="stock-bar-bg">
        <div class="stock-bar-fill ${t}" style="width: ${e}%;"></div>
      </div>
    </div>
  `}function v(s){if(s.length===0){c.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7 4A2 2 0 0 0 21 16z"/></svg>
        </div>
        <h3 class="empty-state-title">No products found</h3>
        <p class="empty-state-desc">Create products in the Products section first.</p>
      </div>`;return}c.innerHTML=s.map(t=>`
      <div class="admin-item-card" data-id="${t.productId}" data-has-inventory="${t.hasInventory}">
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:120px;height:90px;background:var(--surface-2);border-radius:var(--radius-sm);flex-shrink:0;overflow:hidden;">
          <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.name}" style="width:100%;height:60px;object-fit:cover;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
          <div style="display:none;flex-direction:column;align-items:center;justify-content:center;height:100%;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          </div>
          ${f(t.quantity)}
        </div>
        <div class="admin-item-fields">
          <div style="font-weight:600;font-size:14px;margin-bottom:2px;">${t.name}</div>
          <div style="font-family:monospace;font-size:12px;color:var(--text-muted);margin-bottom:6px;word-break:break-all;">${t.productId}</div>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <div class="form-group" style="margin:0;">
              <input class="form-input qtyInput" type="number" placeholder="Amount" style="width:120px;" />
            </div>
            <button class="btn btn-outline btn-sm quickAdd10">+10</button>
            <button class="btn btn-outline btn-sm quickAdd50">+50</button>
          </div>
        </div>
        <div class="admin-item-actions">
          <button class="btn btn-primary btn-sm addBtn">Add Stock</button>
          <button class="btn btn-outline btn-sm setBtn">Set Exact</button>
          ${t.hasInventory?'<button class="btn btn-ghost btn-sm deleteBtn" style="color:var(--danger);">Delete</button>':""}
        </div>
      </div>`).join(""),c.querySelectorAll(".addBtn").forEach(t=>{t.addEventListener("click",async e=>{const o=e.target.closest(".admin-item-card"),a=o.dataset.id,n=o.dataset.hasInventory==="true",i=o.querySelector(".qtyInput").value;if(i)try{n?await d.put(`/inventory/${a}/add-stock?quantity=${i}`):await d.post("/inventory",{productId:a,quantity:parseInt(i)}),r("Stock added.","success"),await l()}catch(y){r(y.response?.data?.message||"Add stock failed.","error")}})}),c.querySelectorAll(".quickAdd10").forEach(t=>{t.addEventListener("click",async e=>{const o=e.target.closest(".admin-item-card"),a=o.dataset.id,n=o.dataset.hasInventory==="true";try{n?await d.put(`/inventory/${a}/add-stock?quantity=10`):await d.post("/inventory",{productId:a,quantity:10}),r("+10 stock added.","success"),await l()}catch(i){r(i.response?.data?.message||"Quick add failed.","error")}})}),c.querySelectorAll(".quickAdd50").forEach(t=>{t.addEventListener("click",async e=>{const o=e.target.closest(".admin-item-card"),a=o.dataset.id,n=o.dataset.hasInventory==="true";try{n?await d.put(`/inventory/${a}/add-stock?quantity=50`):await d.post("/inventory",{productId:a,quantity:50}),r("+50 stock added.","success"),await l()}catch(i){r(i.response?.data?.message||"Quick add failed.","error")}})}),c.querySelectorAll(".setBtn").forEach(t=>{t.addEventListener("click",async e=>{const o=e.target.closest(".admin-item-card"),a=o.dataset.id,n=o.dataset.hasInventory==="true",i=o.querySelector(".qtyInput").value;if(i)try{n?await d.put(`/inventory/${a}/update-stock?quantity=${i}`):await d.post("/inventory",{productId:a,quantity:parseInt(i)}),r("Stock updated.","success"),await l()}catch(y){r(y.response?.data?.message||"Update failed.","error")}})}),c.querySelectorAll(".deleteBtn").forEach(t=>{t.addEventListener("click",async e=>{const a=e.target.closest(".admin-item-card").dataset.id;if(await m("Delete inventory record?","This action cannot be undone."))try{await d.delete(`/inventory/${a}`),r("Record deleted.","success"),await l()}catch(i){r(i.response?.data?.message||"Delete failed.","error")}})})}function k(s){const t=s.toLowerCase().trim();return t?u.filter(e=>(e.name||"").toLowerCase().includes(t)||(e.productId||"").toLowerCase().includes(t)):u}p?.addEventListener("input",()=>{v(k(p.value))});async function l(){c.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{const[s,t]=await Promise.all([d.get("/products").catch(()=>({data:[]})),d.get("/inventory").catch(()=>({data:[]}))]),e=s.data||[],o=t.data||[],a={};o.forEach(n=>{a[n.productId]=n.quantity}),u=e.map(n=>({productId:n.productId,name:n.name,imageUrl:n.imageUrl||"",quantity:a[n.productId]??0,hasInventory:a[n.productId]!==void 0})),h=e,v(u)}catch{r("Failed to load data.","error")}}l();document.getElementById("bulkRestockBtn")?.addEventListener("click",async()=>{const s=u.filter(e=>e.quantity<=20);if(!s.length){r("All products have healthy stock levels (>20)!","info");return}const t=document.getElementById("bulkRestockBtn");t.disabled=!0,t.textContent="Restocking...";try{for(const e of s)e.hasInventory?await d.put(`/inventory/${e.productId}/add-stock?quantity=20`):await d.post("/inventory",{productId:e.productId,quantity:20});r(`Restocked ${s.length} products with +20 units!`,"success"),await l()}catch{r("Bulk restock partially failed.","error")}finally{t.disabled=!1,t.textContent="Restock All Low Stock (+20)"}});
