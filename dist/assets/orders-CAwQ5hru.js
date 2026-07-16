import{a}from"./theme-DceSQqNL.js";import{r as o}from"./navbar-DhlOPAD4.js";import{s as i,h as n}from"./loader-CCdczoS0.js";import{a as d}from"./api-MJXhU_F_.js";import"./reveal-B9sycOXA.js";i("loader");const r=document.getElementById("ordersList"),l=document.getElementById("msg"),[,,t]=await Promise.all([a(),o("navbar"),d.get("/orders").catch(e=>e)]);n("loader");t instanceof Error||t?.isAxiosError?t.response?.status===404?r.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <h3 class="empty-state-title">No orders yet</h3>
        <p class="empty-state-desc">When you place an order, it will appear here.</p>
        <a href="/home.html" class="btn btn-primary">Start Shopping</a>
      </div>`:l.textContent="Failed to load orders — check console.":r.innerHTML=t.data.map(e=>`
      <div class="order-card">
        <div class="order-card-header">
          <div>
            <span class="order-id">Order #${(e.orderId||"").slice(0,8)}...</span>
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
            ${e.items.map(s=>`
              <div class="order-item-row">
                <span>${s.productName} × ${s.quantity}</span>
                <span>₹${s.price}</span>
              </div>`).join("")}
          </div>
        </div>
      </div>`).join("");
