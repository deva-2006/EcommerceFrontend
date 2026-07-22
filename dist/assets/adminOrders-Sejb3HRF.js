import"./theme-Bc7WlIsj.js";/* empty css              */import"./bg-effects-CAZEL-uF.js";import"./admin-common-BOwMNBwR.js";import{a as p}from"./api-Blkh-E6M.js";import{s as l}from"./toast-gioryfAq.js";const i=document.getElementById("ordersList");document.getElementById("msg");const u=document.getElementById("searchInput"),f=["PENDING","CONFIRMED","SHIPPED","DELIVERED","CANCELLED","REFUNDED"];let d=[];function v(n){if(n.length===0){i.innerHTML=`
      <div class="empty-state">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <h3 class="empty-state-title">No orders found</h3>
        <p class="empty-state-desc">Orders from customers will appear here.</p>
      </div>`;return}i.innerHTML=n.map(e=>{const a=e._payment,r=e.items||[],t=e.shippingAddress||e.address||null;return`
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

          ${r.length>0?`
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);">
            <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);margin-bottom:8px;">Items Ordered</div>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${r.map(s=>`
                <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 12px;background:var(--surface-2);border-radius:var(--radius-sm);font-size:13px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span style="font-weight:600;">${s.productName||s.name||"Unknown Product"}</span>
                    <span style="color:var(--text-muted);">× ${s.quantity}</span>
                  </div>
                  <span style="font-weight:600;">₹${s.price}</span>
                </div>`).join("")}
            </div>
          </div>`:""}

          ${a?`
          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light);">
            <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--text-muted);margin-bottom:8px;">Payment</div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <span style="font-family:monospace;font-size:12px;">${a.paymentId||""}</span>
              <span class="badge badge-${a.status==="SUCCESS"?"delivered":a.status==="FAILED"?"cancelled":"pending"}">${a.status||"UNKNOWN"}</span>
              <span style="color:var(--text-muted);font-size:13px;">${a.paymentMethod||""} — ₹${a.amount||e.totalAmount}</span>
              ${a.transactionId?`<span style="font-family:monospace;font-size:11px;color:var(--text-muted);">TXN: ${a.transactionId}</span>`:""}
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
              ${f.map(s=>`<option value="${s}" ${s===e.status?"selected":""}>${s}</option>`).join("")}
            </select>
            <button class="btn btn-primary btn-sm updateStatusBtn">Update Status</button>
            <button class="btn btn-outline btn-sm viewPaymentBtn">Refresh Payment</button>
            <div class="paymentInfo" style="width:100%;margin-top:8px;"></div>
          </div>
        </div>`}).join(""),i.querySelectorAll(".updateStatusBtn").forEach(e=>{e.addEventListener("click",async a=>{const r=a.target.closest(".admin-item-card"),t=r.dataset.orderId,s=r.querySelector(".statusSelect").value;try{await p.put(`/orders/${t}/status?status=${s}`),l("Order status updated.","success"),await y()}catch(c){l(c.response?.data?.message||"Update failed.","error")}})}),i.querySelectorAll(".viewPaymentBtn").forEach(e=>{e.addEventListener("click",async a=>{const r=a.target.closest(".admin-item-card"),t=r.dataset.orderId,s=r.querySelector(".paymentInfo");try{const m=(await p.get(`/payments/order/${t}`)).data||[];if(m.length===0){s.innerHTML='<span style="font-size:13px;color:var(--text-muted);">No payment found.</span>';return}s.innerHTML=m.map(o=>`
            <div style="padding:10px 12px;background:var(--surface-2);border-radius:var(--radius-sm);font-size:13px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-family:monospace;">${o.paymentId}</span>
              <span class="badge badge-${o.status==="SUCCESS"?"delivered":"pending"}">${o.status}</span>
              <span style="color:var(--text-muted);">${o.paymentMethod} — ₹${o.amount}</span>
              ${o.transactionId?`<span style="font-family:monospace;font-size:11px;color:var(--text-muted);">TXN: ${o.transactionId}</span>`:""}
            </div>`).join("")}catch{s.innerHTML='<span style="font-size:13px;color:var(--text-muted);">Failed to fetch payment info.</span>'}})})}function x(n){const e=n.toLowerCase().trim();return e?d.filter(a=>(a.orderId||"").toLowerCase().includes(e)||(a.userId||"").toLowerCase().includes(e)||(a.status||"").toLowerCase().includes(e)||(a.items||[]).some(r=>(r.productName||r.name||"").toLowerCase().includes(e))):d}u?.addEventListener("input",()=>{v(x(u.value))});async function y(){i.innerHTML=`
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>
    <div class="skeleton skeleton-row"></div>`;try{const e=(await p.get("/orders")).data||[];if(d=await Promise.all(e.map(async r=>{try{const t=await p.get(`/payments/order/${r.orderId}`);return{...r,_payment:(t.data||[])[0]||null}}catch{return{...r,_payment:null}}})),d.length===0){i.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <h3 class="empty-state-title">No orders found</h3>
          <p class="empty-state-desc">Orders from customers will appear here.</p>
        </div>`;return}v(d)}catch(n){n.response?.status===404?i.innerHTML=`
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg>
          </div>
          <h3 class="empty-state-title">No orders found</h3>
          <p class="empty-state-desc">Orders from customers will appear here.</p>
        </div>`:l("Failed to load orders.","error")}}y();document.getElementById("exportCsvBtn")?.addEventListener("click",()=>{if(!d.length){l("No orders available to export.","error");return}const n=["Order ID","User ID","Total Amount","Status","Created At"],e=d.map(s=>[`"${s.orderId||""}"`,`"${s.userId||""}"`,s.totalAmount||0,`"${s.status||""}"`,`"${new Date(s.createdAt).toISOString()}"`]),a="data:text/csv;charset=utf-8,"+[n.join(","),...e.map(s=>s.join(","))].join(`
`),r=encodeURI(a),t=document.createElement("a");t.setAttribute("href",r),t.setAttribute("download",`shopvibe_orders_${new Date().toISOString().slice(0,10)}.csv`),document.body.appendChild(t),t.click(),t.remove(),l("Orders exported to CSV!","success")});
