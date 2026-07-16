import"./theme-DeBqlcx3.js";import"./admin-common-CH4cIgnM.js";import{a as p}from"./api-CMDwQVFu.js";import{s as c}from"./toast-BW1tHAZE.js";import"./loader-CCdczoS0.js";const a=document.getElementById("ordersList");document.getElementById("msg");const m=document.getElementById("searchInput"),y=["PENDING","CONFIRMED","SHIPPED","DELIVERED","CANCELLED","REFUNDED"];let o=[];function u(s){if(s.length===0){a.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <h3 class="empty-state-title">No orders found</h3>
        <p class="empty-state-desc">Orders from customers will appear here.</p>
      </div>`;return}a.innerHTML=s.map(e=>`
      <div class="admin-item-card" data-order-id="${e.orderId}" data-payment-id="${e.paymentId}" style="grid-template-columns: 1fr;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <div style="font-weight:700;font-size:15px;">Order <span style="font-family:monospace;word-break:break-all;">${e.orderId||""}</span></div>
            <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
              User: <span style="font-family:monospace;word-break:break-all;">${e.userId||""}</span>
              &middot; ${new Date(e.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="text-align:right;">
              <div style="font-size:12px;color:var(--text-muted);">Total</div>
              <div style="font-weight:700;font-size:16px;">₹${e.totalAmount}</div>
            </div>
            <span class="badge badge-${e.status.toLowerCase()}">${e.status}</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);flex-wrap:wrap;">
          <select class="form-select statusSelect" style="width:auto;padding:6px 12px;font-size:13px;">
            ${y.map(t=>`<option value="${t}" ${t===e.status?"selected":""}>${t}</option>`).join("")}
          </select>
          <button class="btn btn-primary btn-sm updateStatusBtn">Update Status</button>
          <button class="btn btn-outline btn-sm viewPaymentBtn">View Payment</button>
          <div class="paymentInfo" style="width:100%;margin-top:8px;"></div>
        </div>
      </div>`).join(""),a.querySelectorAll(".updateStatusBtn").forEach(e=>{e.addEventListener("click",async t=>{const r=t.target.closest(".admin-item-card"),l=r.dataset.orderId,i=r.querySelector(".statusSelect").value;try{await p.put(`/orders/${l}/status?status=${i}`),c("Order status updated.","success"),await v()}catch(d){c(d.response?.data?.message||"Update failed.","error")}})}),a.querySelectorAll(".viewPaymentBtn").forEach(e=>{e.addEventListener("click",async t=>{const r=t.target.closest(".admin-item-card"),l=r.dataset.orderId,i=r.querySelector(".paymentInfo");try{const d=await p.get(`/payments/order/${l}`);i.innerHTML=d.data.map(n=>`
            <div style="padding:10px 12px;background:var(--surface-2);border-radius:var(--radius-sm);font-size:13px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-family:monospace;">${n.paymentId}</span>
              <span class="badge badge-${n.status==="SUCCESS"?"delivered":"pending"}">${n.status}</span>
              <span style="color:var(--text-muted);">${n.paymentMethod} — ₹${n.amount}</span>
            </div>`).join("")}catch{i.innerHTML='<span style="font-size:13px;color:var(--text-muted);">No payment found for this order.</span>'}})})}function f(s){const e=s.toLowerCase().trim();return e?o.filter(t=>(t.orderId||"").toLowerCase().includes(e)||(t.userId||"").toLowerCase().includes(e)||(t.status||"").toLowerCase().includes(e)):o}m?.addEventListener("input",()=>{u(f(m.value))});async function v(){a.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{if(o=(await p.get("/orders")).data||[],o.length===0){a.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <h3 class="empty-state-title">No orders found</h3>
          <p class="empty-state-desc">Orders from customers will appear here.</p>
        </div>`;return}u(o)}catch(s){s.response?.status===404?a.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
          </div>
          <h3 class="empty-state-title">No orders found</h3>
          <p class="empty-state-desc">Orders from customers will appear here.</p>
        </div>`:c("Failed to load orders.","error")}}v();
