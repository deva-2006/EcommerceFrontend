import{a as c}from"./theme-B0SAcDWM.js";import{r as p}from"./navbar-CzCjlX-f.js";import{a as m}from"./api-BPw-NO7D.js";import"./reveal-B9sycOXA.js";const a=document.getElementById("ordersContent"),v=document.getElementById("msg");let n=[],i=null;const u='<div class="skeleton skeleton-order-stat"></div>',h='<div class="skeleton skeleton-order-card"></div>',y=`
  <div class="skeleton-order-stats">${u.repeat(3)}</div>
  <div class="skeleton-order-list">${h.repeat(3)}</div>
`;a.innerHTML=y;a.style.display="";function d(t){if(t.length===0){a.innerHTML=`
      <div class="section-header mt-3" data-reveal>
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
      </div>`,l();return}const s=t.map(e=>`
      <div class="order-card">
        <div class="order-card-header">
          <div>
            <span class="order-id">Order #${e.orderId||""}</span>
            <span class="order-date" style="margin-left:12px;">${new Date(e.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</span>
          </div>
          <span class="badge badge-${e.status.toLowerCase()}">${e.status}</span>
        </div>
        <div class="order-card-body">
          <div class="order-detail-row">
            <span style="color:var(--text-muted)">Total Amount</span>
            <strong>₹${e.totalAmount}</strong>
          </div>
          <div class="order-detail-row">
            <span style="color:var(--text-muted)">Items</span>
            <span>${e.items.length} item${e.items.length!==1?"s":""}</span>
          </div>
          <button class="order-items-toggle" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            View items
          </button>
          <div class="order-items-list" style="display:none;">
            ${e.items.map(r=>`
              <div class="order-item-row">
                <span>${r.productName} × ${r.quantity}</span>
                <span>₹${r.price}</span>
              </div>`).join("")}
          </div>
        </div>
      </div>`).join("");a.innerHTML=`
    <div class="section-header mt-3" data-reveal>
      <div>
        <h2 class="section-title">My Orders</h2>
        <p class="section-subtitle">Track and manage your orders</p>
      </div>
    </div>
    <input id="searchInput" class="form-input" placeholder="Search by order ID or status..." style="margin-bottom:16px;" />
    <div class="orders-list">${s}</div>
  `,l()}function l(){i=document.getElementById("searchInput"),i&&i.addEventListener("input",()=>{const t=g(i.value),s=a.querySelector(".orders-list");s&&(t.length===0?s.innerHTML=`
        <div class="empty-state">
          <p style="color:var(--text-muted);padding:20px 0;">No matching orders found.</p>
        </div>`:s.innerHTML=t.map(e=>`
          <div class="order-card">
            <div class="order-card-header">
              <div>
                <span class="order-id">Order #${e.orderId||""}</span>
                <span class="order-date" style="margin-left:12px;">${new Date(e.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</span>
              </div>
              <span class="badge badge-${e.status.toLowerCase()}">${e.status}</span>
            </div>
            <div class="order-card-body">
              <div class="order-detail-row">
                <span style="color:var(--text-muted)">Total Amount</span>
                <strong>₹${e.totalAmount}</strong>
              </div>
              <div class="order-detail-row">
                <span style="color:var(--text-muted)">Items</span>
                <span>${e.items.length} item${e.items.length!==1?"s":""}</span>
              </div>
              <button class="order-items-toggle" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                View items
              </button>
              <div class="order-items-list" style="display:none;">
                ${e.items.map(r=>`
                  <div class="order-item-row">
                    <span>${r.productName} × ${r.quantity}</span>
                    <span>₹${r.price}</span>
                  </div>`).join("")}
              </div>
            </div>
          </div>`).join(""))})}function g(t){const s=t.toLowerCase().trim();return s?n.filter(e=>(e.orderId||"").toLowerCase().includes(s)||(e.status||"").toLowerCase().includes(s)):n}const[,,o]=await Promise.all([c(),p("navbar"),m.get("/orders").catch(t=>t)]);o instanceof Error||o?.isAxiosError?o.response?.status===404?(n=[],d([])):(a.style.display="none",v.textContent="Failed to load orders — check console."):(n=o.data||[],d(n));
