import"./theme-fXopvvLg.js";import"./bg-effects-CAZEL-uF.js";import"./admin-common-Ba6FurEw.js";import{a as l}from"./api-BrmJk7Kx.js";import{s as c}from"./toast-BW1tHAZE.js";const o=document.getElementById("ordersList");document.getElementById("msg");const v=document.getElementById("searchInput"),f=["PENDING","CONFIRMED","SHIPPED","DELIVERED","CANCELLED","REFUNDED"];let d=[];function u(r){if(r.length===0){o.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <h3 class="empty-state-title">No orders found</h3>
        <p class="empty-state-desc">Orders from customers will appear here.</p>
      </div>`;return}o.innerHTML=r.map(e=>{const s=e._payment,a=e.items||[],t=e.shippingAddress||e.address||null;return`
        <div class="admin-item-card" data-order-id="${e.orderId}" style="grid-template-columns: 1fr;">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:12px;">
            <div style="flex:1;min-width:200px;">
              <div style="font-weight:700;font-size:15px;">Order <span style="font-family:monospace;word-break:break-all;">${e.orderId||""}</span></div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
                User: <span style="font-family:monospace;word-break:break-all;">${e.userId||""}</span>
              </div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">
                Placed: ${new Date(e.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})}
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

          ${a.length>0?`
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);">
            <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);margin-bottom:8px;">Items Ordered</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${a.map(n=>`
                <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:var(--surface-2);border-radius:var(--radius-sm);font-size:13px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span style="font-weight:600;">${n.productName||n.name||"Unknown Product"}</span>
                    <span style="color:var(--text-muted);">× ${n.quantity}</span>
                  </div>
                  <span style="font-weight:600;">₹${n.price}</span>
                </div>`).join("")}
            </div>
          </div>`:""}

          ${s?`
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);">
            <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);margin-bottom:8px;">Payment</div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <span style="font-family:monospace;font-size:12px;">${s.paymentId||""}</span>
              <span class="badge badge-${s.status==="SUCCESS"?"delivered":s.status==="FAILED"?"cancelled":"pending"}">${s.status||"UNKNOWN"}</span>
              <span style="color:var(--text-muted);font-size:13px;">${s.paymentMethod||""} — ₹${s.amount||e.totalAmount}</span>
              ${s.transactionId?`<span style="font-family:monospace;font-size:11px;color:var(--text-muted);">TXN: ${s.transactionId}</span>`:""}
            </div>
          </div>`:`
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);">
            <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);margin-bottom:8px;">Payment</div>
            <span style="font-size:13px;color:var(--text-muted);">No payment record found</span>
          </div>`}

          ${t?`
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);">
            <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);margin-bottom:8px;">Shipping Address</div>
            <div style="font-size:13px;line-height:1.6;color:var(--text-secondary);">
              ${typeof t=="string"?t:`
                ${t.name?`<div style="font-weight:600;">${t.name}</div>`:""}
                ${t.line1||t.street?`<div>${t.line1||t.street}</div>`:""}
                ${t.line2?`<div>${t.line2}</div>`:""}
                ${[t.city,t.state,t.pincode||t.zip||t.postalCode].filter(Boolean).join(", ")?`<div>${[t.city,t.state,t.pincode||t.zip||t.postalCode].filter(Boolean).join(", ")}</div>`:""}
                ${t.country?`<div>${t.country}</div>`:""}
                ${t.phone?`<div style="color:var(--text-muted);">Phone: ${t.phone}</div>`:""}
              `}
            </div>
          </div>`:""}

          <div style="display:flex;align-items:center;gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);flex-wrap:wrap;">
            <select class="form-select statusSelect" style="width:auto;padding:6px 12px;font-size:13px;">
              ${f.map(n=>`<option value="${n}" ${n===e.status?"selected":""}>${n}</option>`).join("")}
            </select>
            <button class="btn btn-primary btn-sm updateStatusBtn">Update Status</button>
            <button class="btn btn-outline btn-sm viewPaymentBtn">Refresh Payment</button>
            <div class="paymentInfo" style="width:100%;margin-top:8px;"></div>
          </div>
        </div>`}).join(""),o.querySelectorAll(".updateStatusBtn").forEach(e=>{e.addEventListener("click",async s=>{const a=s.target.closest(".admin-item-card"),t=a.dataset.orderId,n=a.querySelector(".statusSelect").value;try{await l.put(`/orders/${t}/status?status=${n}`),c("Order status updated.","success"),await y()}catch(p){c(p.response?.data?.message||"Update failed.","error")}})}),o.querySelectorAll(".viewPaymentBtn").forEach(e=>{e.addEventListener("click",async s=>{const a=s.target.closest(".admin-item-card"),t=a.dataset.orderId,n=a.querySelector(".paymentInfo");try{const m=(await l.get(`/payments/order/${t}`)).data||[];if(m.length===0){n.innerHTML='<span style="font-size:13px;color:var(--text-muted);">No payment found.</span>';return}n.innerHTML=m.map(i=>`
            <div style="padding:10px 12px;background:var(--surface-2);border-radius:var(--radius-sm);font-size:13px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-family:monospace;">${i.paymentId}</span>
              <span class="badge badge-${i.status==="SUCCESS"?"delivered":"pending"}">${i.status}</span>
              <span style="color:var(--text-muted);">${i.paymentMethod} — ₹${i.amount}</span>
              ${i.transactionId?`<span style="font-family:monospace;font-size:11px;color:var(--text-muted);">TXN: ${i.transactionId}</span>`:""}
            </div>`).join("")}catch{n.innerHTML='<span style="font-size:13px;color:var(--text-muted);">Failed to fetch payment info.</span>'}})})}function x(r){const e=r.toLowerCase().trim();return e?d.filter(s=>(s.orderId||"").toLowerCase().includes(e)||(s.userId||"").toLowerCase().includes(e)||(s.status||"").toLowerCase().includes(e)||(s.items||[]).some(a=>(a.productName||a.name||"").toLowerCase().includes(e))):d}v?.addEventListener("input",()=>{u(x(v.value))});async function y(){o.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{const e=(await l.get("/orders")).data||[];if(d=await Promise.all(e.map(async a=>{try{const t=await l.get(`/payments/order/${a.orderId}`);return{...a,_payment:(t.data||[])[0]||null}}catch{return{...a,_payment:null}}})),d.length===0){o.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <h3 class="empty-state-title">No orders found</h3>
          <p class="empty-state-desc">Orders from customers will appear here.</p>
        </div>`;return}u(d)}catch(r){r.response?.status===404?o.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
          </div>
          <h3 class="empty-state-title">No orders found</h3>
          <p class="empty-state-desc">Orders from customers will appear here.</p>
        </div>`:c("Failed to load orders.","error")}}y();
