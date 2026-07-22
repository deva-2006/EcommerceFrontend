import"./theme-CTJ2Kx7C.js";import"./bg-effects-CAZEL-uF.js";import"./admin-common-CLwO2wqS.js";import{a as o}from"./api-0-2fa9mm.js";import{s as d}from"./toast-BW1tHAZE.js";const c=document.getElementById("inventoryList"),p=document.getElementById("searchInput");let m=[],u=[];function h(r){let t="stock-healthy";r<5?t="stock-critical":r<=20&&(t="stock-low");const a=Math.min(100,r/50*100);return`
    <div style="width:100%; padding:4px;">
      <div style="font-size:10px;text-align:center;margin-bottom:2px;font-weight:600;">${r} in stock</div>
      <div class="stock-bar-bg">
        <div class="stock-bar-fill ${t}" style="width: ${a}%;"></div>
      </div>
    </div>
  `}function y(r){if(r.length===0){c.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7 4A2 2 0 0 0 21 16z"/></svg>
        </div>
        <h3 class="empty-state-title">No products found</h3>
        <p class="empty-state-desc">Create products in the Products section first.</p>
      </div>`;return}c.innerHTML=r.map(t=>`
      <div class="admin-item-card" data-id="${t.productId}" data-has-inventory="${t.hasInventory}">
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:120px;height:90px;background:var(--surface-2);border-radius:var(--radius-sm);flex-shrink:0;overflow:hidden;">
          <img src="${t.imageUrl||"/placeholder.svg"}" alt="${t.name}" style="width:100%;height:60px;object-fit:cover;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
          <div style="display:none;flex-direction:column;align-items:center;justify-content:center;height:100%;">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          </div>
          ${h(t.quantity)}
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
      </div>`).join(""),c.querySelectorAll(".addBtn").forEach(t=>{t.addEventListener("click",async a=>{const n=a.target.closest(".admin-item-card"),s=n.dataset.id,e=n.dataset.hasInventory==="true",i=n.querySelector(".qtyInput").value;if(i)try{e?await o.put(`/inventory/${s}/add-stock?quantity=${i}`):await o.post("/inventory",{productId:s,quantity:parseInt(i)}),d("Stock added.","success"),await l()}catch(v){d(v.response?.data?.message||"Add stock failed.","error")}})}),c.querySelectorAll(".quickAdd10").forEach(t=>{t.addEventListener("click",async a=>{const n=a.target.closest(".admin-item-card"),s=n.dataset.id,e=n.dataset.hasInventory==="true";try{e?await o.put(`/inventory/${s}/add-stock?quantity=10`):await o.post("/inventory",{productId:s,quantity:10}),d("+10 stock added.","success"),await l()}catch(i){d(i.response?.data?.message||"Quick add failed.","error")}})}),c.querySelectorAll(".quickAdd50").forEach(t=>{t.addEventListener("click",async a=>{const n=a.target.closest(".admin-item-card"),s=n.dataset.id,e=n.dataset.hasInventory==="true";try{e?await o.put(`/inventory/${s}/add-stock?quantity=50`):await o.post("/inventory",{productId:s,quantity:50}),d("+50 stock added.","success"),await l()}catch(i){d(i.response?.data?.message||"Quick add failed.","error")}})}),c.querySelectorAll(".setBtn").forEach(t=>{t.addEventListener("click",async a=>{const n=a.target.closest(".admin-item-card"),s=n.dataset.id,e=n.dataset.hasInventory==="true",i=n.querySelector(".qtyInput").value;if(i)try{e?await o.put(`/inventory/${s}/update-stock?quantity=${i}`):await o.post("/inventory",{productId:s,quantity:parseInt(i)}),d("Stock updated.","success"),await l()}catch(v){d(v.response?.data?.message||"Update failed.","error")}})}),c.querySelectorAll(".deleteBtn").forEach(t=>{t.addEventListener("click",async a=>{const s=a.target.closest(".admin-item-card").dataset.id;if(confirm("Delete this inventory record?"))try{await o.delete(`/inventory/${s}`),d("Record deleted.","success"),await l()}catch(e){d(e.response?.data?.message||"Delete failed.","error")}})})}function f(r){const t=r.toLowerCase().trim();return t?u.filter(a=>(a.name||"").toLowerCase().includes(t)||(a.productId||"").toLowerCase().includes(t)):u}p?.addEventListener("input",()=>{y(f(p.value))});async function l(){c.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{const[r,t]=await Promise.all([o.get("/products").catch(()=>({data:[]})),o.get("/inventory").catch(()=>({data:[]}))]),a=r.data||[],n=t.data||[],s={};n.forEach(e=>{s[e.productId]=e.quantity}),u=a.map(e=>({productId:e.productId,name:e.name,imageUrl:e.imageUrl||"",quantity:s[e.productId]??0,hasInventory:s[e.productId]!==void 0})),m=a,y(u)}catch{d("Failed to load data.","error")}}l();
