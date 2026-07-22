import{a as g}from"./theme-fXopvvLg.js";import"./bg-effects-CAZEL-uF.js";import{r as h}from"./navbar-CPq4eDNt.js";import{a as u,g as y}from"./api-BrmJk7Kx.js";import"./reveal-B9sycOXA.js";const d=document.getElementById("ordersContent"),x=document.getElementById("msg");let i=[],o=null,a=null;const f='<div class="skeleton skeleton-order-stat"></div>',E='<div class="skeleton skeleton-order-card"></div>',b=`
  <div class="skeleton-order-stats">${f.repeat(3)}</div>
  <div class="skeleton-order-list">${E.repeat(3)}</div>
`;d.innerHTML=b;d.style.display="";async function I(){if(a)return a;try{const r=((await y()).data||[]).filter(Boolean),t=new Map;for(const s of r)s.productId&&s.imageUrl&&t.set(s.productId,s.imageUrl);a=t}catch{a=new Map}return a}function D(e){return a&&e&&a.get(e)||"/placeholder.svg"}function v(e){const r=D(e.productId);return`
    <div class="order-item-row">
      <div class="order-item-left">
        <a href="/product.html?id=${e.productId}" class="order-item-img-link">
          <img src="${r}" alt="${e.productName}" class="order-item-img" onerror="this.src='/placeholder.svg'" />
        </a>
        <div class="order-item-details">
          <a href="/product.html?id=${e.productId}" class="order-item-name">${e.productName}</a>
          <span class="order-item-qty">× ${e.quantity}</span>
        </div>
      </div>
      <span class="order-item-price">₹${e.price}</span>
    </div>`}function c(e){if(e.length===0){d.innerHTML=`
      <div class="section-header" data-reveal>
        <div>
          <h2 class="section-title">My Orders</h2>
          <p class="section-subtitle">Track and manage your orders</p>
        </div>
      </div>
      <input id="searchInput" class="form-input" placeholder="Search by order ID or status..." style="margin-bottom:16px;" />
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <h3 class="empty-state-title">No orders yet</h3>
        <p class="empty-state-desc">When you place an order, it will appear here.</p>
        <a href="/home.html" class="btn btn-primary">Start Shopping</a>
      </div>`,p();return}const r=e.map(t=>`
      <div class="order-card">
        <div class="order-card-header">
          <div>
            <span class="order-id">Order #${t.orderId||""}</span>
            <span class="order-date" style="margin-left:12px;">${new Date(t.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</span>
          </div>
          <span class="badge badge-${t.status.toLowerCase()}">${t.status}</span>
        </div>
        <div class="order-card-body">
          <div class="order-detail-row">
            <span style="color:var(--text-muted)">Total Amount</span>
            <strong>₹${t.totalAmount}</strong>
          </div>
          <div class="order-detail-row">
            <span style="color:var(--text-muted)">Items</span>
            <span>${t.items.length} item${t.items.length!==1?"s":""}</span>
          </div>
          <div class="order-timeline" style="display: flex; justify-content: space-between; align-items: center; margin: 16px 0; font-size: 12px; color: var(--text-muted);">
            <div style="text-align: center; color: var(--primary-color);">
              <div style="width: 12px; height: 12px; border-radius: 50%; background: var(--primary-color); margin: 0 auto 4px;"></div>
              Placed
            </div>
            <div style="flex: 1; height: 2px; background: ${t.status==="CONFIRMED"||t.status==="SHIPPED"||t.status==="DELIVERED"?"var(--primary-color)":"#e2e8f0"}; margin: 0 8px 16px;"></div>
            <div style="text-align: center; color: ${t.status==="CONFIRMED"||t.status==="SHIPPED"||t.status==="DELIVERED"?"var(--primary-color)":"var(--text-muted)"};">
              <div style="width: 12px; height: 12px; border-radius: 50%; background: ${t.status==="CONFIRMED"||t.status==="SHIPPED"||t.status==="DELIVERED"?"var(--primary-color)":"#e2e8f0"}; margin: 0 auto 4px;"></div>
              Confirmed
            </div>
            <div style="flex: 1; height: 2px; background: ${t.status==="SHIPPED"||t.status==="DELIVERED"?"var(--primary-color)":"#e2e8f0"}; margin: 0 8px 16px;"></div>
            <div style="text-align: center; color: ${t.status==="SHIPPED"||t.status==="DELIVERED"?"var(--primary-color)":"var(--text-muted)"};">
              <div style="width: 12px; height: 12px; border-radius: 50%; background: ${t.status==="SHIPPED"||t.status==="DELIVERED"?"var(--primary-color)":"#e2e8f0"}; margin: 0 auto 4px;"></div>
              Shipped
            </div>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="order-items-toggle btn btn-outline" style="flex: 1;" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
              View items
            </button>
            <div class="order-items-list" style="display:none; flex-basis: 100%;">
              ${t.items.map(s=>v(s)).join("")}
            </div>
            <button class="btn btn-primary reorder-btn" style="flex: 1;" data-order-id="${t.orderId}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px;"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              Reorder
            </button>
          </div>
        </div>
      </div>`).join("");d.innerHTML=`
    <div class="section-header" data-reveal>
      <div>
        <h2 class="section-title">My Orders</h2>
        <p class="section-subtitle">Track and manage your orders</p>
      </div>
    </div>
    <input id="searchInput" class="form-input" placeholder="Search by order ID or status..." style="margin-bottom:16px;" />
    <div class="orders-list">${r}</div>
  `,p(),m()}function p(){o=document.getElementById("searchInput"),o&&o.addEventListener("input",()=>{const e=w(o.value),r=d.querySelector(".orders-list");r&&(e.length===0?r.innerHTML=`
        <div class="empty-state">
          <p style="color:var(--text-muted);padding:20px 0;">No matching orders found.</p>
        </div>`:(r.innerHTML=e.map(t=>`
          <div class="order-card">
            <div class="order-card-header">
              <div>
                <span class="order-id">Order #${t.orderId||""}</span>
                <span class="order-date" style="margin-left:12px;">${new Date(t.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</span>
              </div>
              <span class="badge badge-${t.status.toLowerCase()}">${t.status}</span>
            </div>
            <div class="order-card-body">
              <div class="order-detail-row">
                <span style="color:var(--text-muted)">Total Amount</span>
                <strong>₹${t.totalAmount}</strong>
              </div>
              <div class="order-detail-row">
                <span style="color:var(--text-muted)">Items</span>
                <span>${t.items.length} item${t.items.length!==1?"s":""}</span>
              </div>
              <div class="order-timeline" style="display: flex; justify-content: space-between; align-items: center; margin: 16px 0; font-size: 12px; color: var(--text-muted);">
                <div style="text-align: center; color: var(--primary-color);">
                  <div style="width: 12px; height: 12px; border-radius: 50%; background: var(--primary-color); margin: 0 auto 4px;"></div>
                  Placed
                </div>
                <div style="flex: 1; height: 2px; background: ${t.status==="CONFIRMED"||t.status==="SHIPPED"||t.status==="DELIVERED"?"var(--primary-color)":"#e2e8f0"}; margin: 0 8px 16px;"></div>
                <div style="text-align: center; color: ${t.status==="CONFIRMED"||t.status==="SHIPPED"||t.status==="DELIVERED"?"var(--primary-color)":"var(--text-muted)"};">
                  <div style="width: 12px; height: 12px; border-radius: 50%; background: ${t.status==="CONFIRMED"||t.status==="SHIPPED"||t.status==="DELIVERED"?"var(--primary-color)":"#e2e8f0"}; margin: 0 auto 4px;"></div>
                  Confirmed
                </div>
                <div style="flex: 1; height: 2px; background: ${t.status==="SHIPPED"||t.status==="DELIVERED"?"var(--primary-color)":"#e2e8f0"}; margin: 0 8px 16px;"></div>
                <div style="text-align: center; color: ${t.status==="SHIPPED"||t.status==="DELIVERED"?"var(--primary-color)":"var(--text-muted)"};">
                  <div style="width: 12px; height: 12px; border-radius: 50%; background: ${t.status==="SHIPPED"||t.status==="DELIVERED"?"var(--primary-color)":"#e2e8f0"}; margin: 0 auto 4px;"></div>
                  Shipped
                </div>
              </div>
              <div style="display: flex; gap: 8px;">
                <button class="order-items-toggle btn btn-outline" style="flex: 1;" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                  View items
                </button>
                <div class="order-items-list" style="display:none; flex-basis: 100%;">
                  ${t.items.map(s=>v(s)).join("")}
                </div>
                <button class="btn btn-primary reorder-btn" style="flex: 1;" data-order-id="${t.orderId}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 4px;"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                  Reorder
                </button>
              </div>
            </div>
          </div>`).join(""),m()))})}function m(){document.querySelectorAll(".reorder-btn").forEach(e=>{e.addEventListener("click",async r=>{const t=r.currentTarget.dataset.orderId,s=i.find(n=>n.orderId===t);if(s){r.currentTarget.disabled=!0,r.currentTarget.textContent="Adding...";try{for(const n of s.items)await u.post("/cart",{productId:n.productId,quantity:n.quantity});window.location.href="/cart.html"}catch{alert("Failed to reorder items"),r.currentTarget.disabled=!1,r.currentTarget.textContent="Reorder"}}})})}function w(e){const r=e.toLowerCase().trim();return r?i.filter(t=>(t.orderId||"").toLowerCase().includes(r)||(t.status||"").toLowerCase().includes(r)):i}const[,,l]=await Promise.all([g(),h("navbar"),u.get("/orders").catch(e=>e)]);await I();l instanceof Error||l?.isAxiosError?l.response?.status===404?(i=[],c([])):(d.style.display="none",x.textContent="Failed to load orders — check console."):(i=(l.data||[]).sort((e,r)=>new Date(r.createdAt)-new Date(e.createdAt)),c(i));
