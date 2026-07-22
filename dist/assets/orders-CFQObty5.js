import{a as m}from"./theme-CUIVG31D.js";import"./bg-effects-CAZEL-uF.js";import{r as u}from"./navbar-CdjFGaDm.js";import{a as v,g as h}from"./api-N1SJr4cC.js";import"./reveal-B9sycOXA.js";const n=document.getElementById("ordersContent"),g=document.getElementById("msg");let i=[],o=null,a=null;const y='<div class="skeleton skeleton-order-stat"></div>',f='<div class="skeleton skeleton-order-card"></div>',w=`
  <div class="skeleton-order-stats">${y.repeat(3)}</div>
  <div class="skeleton-order-list">${f.repeat(3)}</div>
`;n.innerHTML=w;n.style.display="";async function k(){if(a)return a;try{const s=((await h()).data||[]).filter(Boolean),t=new Map;for(const r of s)r.productId&&r.imageUrl&&t.set(r.productId,r.imageUrl);a=t}catch{a=new Map}return a}function b(e){return a&&e&&a.get(e)||"/placeholder.svg"}function p(e){const s=b(e.productId);return`
    <div class="order-item-row">
      <div class="order-item-left">
        <a href="/product.html?id=${e.productId}" class="order-item-img-link">
          <img src="${s}" alt="${e.productName}" class="order-item-img" onerror="this.src='/placeholder.svg'" />
        </a>
        <div class="order-item-details">
          <a href="/product.html?id=${e.productId}" class="order-item-name">${e.productName}</a>
          <span class="order-item-qty">× ${e.quantity}</span>
        </div>
      </div>
      <span class="order-item-price">₹${e.price}</span>
    </div>`}function l(e){if(e.length===0){n.innerHTML=`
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
      </div>`,c();return}const s=e.map(t=>`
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
          <button class="order-items-toggle" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            View items
          </button>
          <div class="order-items-list" style="display:none;">
            ${t.items.map(r=>p(r)).join("")}
          </div>
        </div>
      </div>`).join("");n.innerHTML=`
    <div class="section-header" data-reveal>
      <div>
        <h2 class="section-title">My Orders</h2>
        <p class="section-subtitle">Track and manage your orders</p>
      </div>
    </div>
    <input id="searchInput" class="form-input" placeholder="Search by order ID or status..." style="margin-bottom:16px;" />
    <div class="orders-list">${s}</div>
  `,c()}function c(){o=document.getElementById("searchInput"),o&&o.addEventListener("input",()=>{const e=$(o.value),s=n.querySelector(".orders-list");s&&(e.length===0?s.innerHTML=`
        <div class="empty-state">
          <p style="color:var(--text-muted);padding:20px 0;">No matching orders found.</p>
        </div>`:s.innerHTML=e.map(t=>`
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
              <button class="order-items-toggle" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                View items
              </button>
              <div class="order-items-list" style="display:none;">
                ${t.items.map(r=>p(r)).join("")}
              </div>
            </div>
          </div>`).join(""))})}function $(e){const s=e.toLowerCase().trim();return s?i.filter(t=>(t.orderId||"").toLowerCase().includes(s)||(t.status||"").toLowerCase().includes(s)):i}const[,,d]=await Promise.all([m(),u("navbar"),v.get("/orders").catch(e=>e)]);await k();d instanceof Error||d?.isAxiosError?d.response?.status===404?(i=[],l([])):(n.style.display="none",g.textContent="Failed to load orders — check console."):(i=(d.data||[]).sort((e,s)=>new Date(s.createdAt)-new Date(e.createdAt)),l(i));
