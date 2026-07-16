import"./theme-Dx3vJTUg.js";import"./admin-common-DvMsAxov.js";import{a as l}from"./api-DPWiTLUh.js";import{s as p}from"./toast-BW1tHAZE.js";import"./loader-CCdczoS0.js";const s=document.getElementById("ordersList");document.getElementById("msg");const m=["PENDING","CONFIRMED","SHIPPED","DELIVERED","CANCELLED","REFUNDED"];async function c(){s.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{const n=await l.get("/orders");if(n.data.length===0){s.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <h3 class="empty-state-title">No orders found</h3>
          <p class="empty-state-desc">Orders from customers will appear here.</p>
        </div>`;return}s.innerHTML=n.data.map(t=>`
        <div class="admin-item-card" data-order-id="${t.orderId}" data-payment-id="${t.paymentId}" style="grid-template-columns: 1fr;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
            <div>
              <div style="font-weight:700;font-size:15px;">Order <span style="font-family:monospace;">${(t.orderId||"").slice(0,8)}...</span></div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
                User: <span style="font-family:monospace;">${(t.userId||"").slice(0,12)}...</span>
                &middot; ${new Date(t.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="text-align:right;">
                <div style="font-size:12px;color:var(--text-muted);">Total</div>
                <div style="font-weight:700;font-size:16px;">₹${t.totalAmount}</div>
              </div>
              <span class="badge badge-${t.status.toLowerCase()}">${t.status}</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);flex-wrap:wrap;">
            <select class="form-select statusSelect" style="width:auto;padding:6px 12px;font-size:13px;">
              ${m.map(e=>`<option value="${e}" ${e===t.status?"selected":""}>${e}</option>`).join("")}
            </select>
            <button class="btn btn-primary btn-sm updateStatusBtn">Update Status</button>
            <button class="btn btn-outline btn-sm viewPaymentBtn">View Payment</button>
            <div class="paymentInfo" style="width:100%;margin-top:8px;"></div>
          </div>
        </div>`).join(""),s.querySelectorAll(".updateStatusBtn").forEach(t=>{t.addEventListener("click",async e=>{const a=e.target.closest(".admin-item-card"),d=a.dataset.orderId,i=a.querySelector(".statusSelect").value;try{await l.put(`/orders/${d}/status?status=${i}`),p("Order status updated.","success"),await c()}catch(o){p(o.response?.data?.message||"Update failed.","error")}})}),s.querySelectorAll(".viewPaymentBtn").forEach(t=>{t.addEventListener("click",async e=>{const a=e.target.closest(".admin-item-card"),d=a.dataset.orderId,i=a.querySelector(".paymentInfo");try{const o=await l.get(`/payments/order/${d}`);i.innerHTML=o.data.map(r=>`
              <div style="padding:10px 12px;background:var(--surface-2);border-radius:var(--radius-sm);font-size:13px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span style="font-family:monospace;">${r.paymentId}</span>
                <span class="badge badge-${r.status==="SUCCESS"?"delivered":"pending"}">${r.status}</span>
                <span style="color:var(--text-muted);">${r.paymentMethod} — ₹${r.amount}</span>
              </div>`).join("")}catch{i.innerHTML='<span style="font-size:13px;color:var(--text-muted);">No payment found for this order.</span>'}})})}catch(n){n.response?.status===404?s.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
          </div>
          <h3 class="empty-state-title">No orders found</h3>
          <p class="empty-state-desc">Orders from customers will appear here.</p>
        </div>`:p("Failed to load orders.","error")}}c();
