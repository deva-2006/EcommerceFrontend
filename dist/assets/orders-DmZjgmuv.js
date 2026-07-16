import{a as d}from"./theme-oY-VIKWx.js";import{r as l}from"./navbar-BBhQwBCl.js";import{s as c,h as p}from"./loader-CCdczoS0.js";import{a as m}from"./api-Bv0y8CcI.js";import"./reveal-B9sycOXA.js";c("loader");const o=document.getElementById("ordersList"),u=document.getElementById("msg"),i=document.getElementById("searchInput");let a=[];function n(t){if(t.length===0){o.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <h3 class="empty-state-title">No orders yet</h3>
        <p class="empty-state-desc">When you place an order, it will appear here.</p>
        <a href="/home.html" class="btn btn-primary">Start Shopping</a>
      </div>`;return}o.innerHTML=t.map(e=>`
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
            ${e.items.map(s=>`
              <div class="order-item-row">
                <span>${s.productName} × ${s.quantity}</span>
                <span>₹${s.price}</span>
              </div>`).join("")}
          </div>
        </div>
      </div>`).join("")}function h(t){const e=t.toLowerCase().trim();return e?a.filter(s=>(s.orderId||"").toLowerCase().includes(e)||(s.status||"").toLowerCase().includes(e)):a}i?.addEventListener("input",()=>{n(h(i.value))});const[,,r]=await Promise.all([d(),l("navbar"),m.get("/orders").catch(t=>t)]);p("loader");r instanceof Error||r?.isAxiosError?r.response?.status===404?n([]):u.textContent="Failed to load orders — check console.":(a=r.data||[],n(a));
