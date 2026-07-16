import"./theme-oY-VIKWx.js";import"./admin-common-BRcoIgwh.js";import{a as m}from"./api-Bv0y8CcI.js";import{s as D}from"./toast-BW1tHAZE.js";import"./loader-CCdczoS0.js";const v=["PENDING","CONFIRMED","SHIPPED","DELIVERED","CANCELLED","REFUNDED"],p={PENDING:"#f08c00",CONFIRMED:"#228be6",SHIPPED:"#7048e8",DELIVERED:"#2f9e44",CANCELLED:"#e03131",REFUNDED:"#868e96"},g=new Set(["CONFIRMED","SHIPPED","DELIVERED"]),S=10,w=3,I=document.getElementById("statSkeleton"),i=document.getElementById("statGrid"),f=document.getElementById("recentOrdersWrap"),E=document.getElementById("statusChart"),b=document.getElementById("lowStockList"),L=document.querySelector(".dash-grid");function k(e){return`₹${Math.round(e).toLocaleString("en-IN")}`}function M(e){return`badge badge-${e.toLowerCase()}`}function $(e,a,{prefix:n="",duration:t=900}={}){const o=performance.now();e.setAttribute("data-counting","true");function r(d){const c=Math.min(1,(d-o)/t),h=1-Math.pow(1-c,3),y=Math.round(0+(a-0)*h);e.textContent=n?`${n}${y.toLocaleString("en-IN")}`:y.toLocaleString("en-IN"),c<1?requestAnimationFrame(r):e.removeAttribute("data-counting")}requestAnimationFrame(r)}function l({id:e,label:a,target:n,color:t,iconPath:s,sub:o,isCurrency:r}){return`
    <div class="stat-card" style="--stat-color: ${t}">
      <div class="stat-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${s}</svg></div>
      <p class="stat-label">${a}</p>
      <p class="stat-value" id="${e}" data-target="${n}" data-currency="${r?1:0}">0</p>
      ${o?`<p class="stat-sub">${o}</p>`:""}
    </div>`}const u={revenue:'<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',pending:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',confirmed:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/>',products:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>'};async function C(){try{const[e,a,n]=await Promise.all([m.get("/orders/all").catch(()=>({data:[]})),m.get("/products").catch(()=>({data:[]})),m.get("/inventory").catch(()=>({data:[]}))]),t=e.data||[],s=a.data||[],o=n.data||[];N(t,s),T(t),R(t),O(o,s),L?.classList.add("animate-in")}catch{D("Failed to load dashboard data.","error")}}function N(e,a){const n=e.filter(r=>g.has(r.status)).reduce((r,d)=>r+(d.totalAmount||0),0),t=e.filter(r=>r.status==="PENDING").length,s=e.filter(r=>r.status==="CONFIRMED").length,o=e.filter(r=>g.has(r.status)).length;i.innerHTML=[l({id:"statRevenue",label:"Total Revenue",target:Math.round(n),color:p.DELIVERED,iconPath:u.revenue,sub:`from ${o} paid order${o===1?"":"s"}`,isCurrency:!0}),l({id:"statPending",label:"Orders Pending",target:t,color:p.PENDING,iconPath:u.pending,sub:t>0?"needs review":"all clear"}),l({id:"statConfirmed",label:"Orders Confirmed",target:s,color:p.CONFIRMED,iconPath:u.confirmed}),l({id:"statProducts",label:"Total Products",target:a.length,color:"#7048e8",iconPath:u.products})].join(""),I.style.display="none",i.style.display="grid",i.classList.remove("animate-in"),i.offsetWidth,i.classList.add("animate-in"),i.querySelectorAll(".stat-value").forEach((r,d)=>{const c=Number(r.dataset.target),h=r.dataset.currency==="1";setTimeout(()=>{$(r,c,{prefix:h?"₹":"",duration:900})},d*70+150)})}function T(e){const a={};v.forEach(t=>a[t]=0),e.forEach(t=>{a[t.status]!==void 0&&a[t.status]++});const n=Math.max(1,...Object.values(a));E.innerHTML=v.map(t=>`
    <div class="bar-row">
      <span class="bar-label">${t}</span>
      <div class="bar-track">
        <div class="bar-fill" style="--target-width:${a[t]/n*100}%; background:${p[t]}"></div>
      </div>
      <span class="bar-count">${a[t]}</span>
    </div>`).join(""),requestAnimationFrame(()=>{E.querySelectorAll(".bar-fill").forEach((t,s)=>{setTimeout(()=>t.classList.add("filled"),s*60)})})}function R(e){if(e.length===0){f.innerHTML=`
      <div class="empty-state" style="padding:32px;">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <h3 class="empty-state-title">No orders yet</h3>
        <p class="empty-state-desc">Orders will appear here once customers start buying.</p>
      </div>`;return}const a=[...e].sort((n,t)=>new Date(t.createdAt)-new Date(n.createdAt)).slice(0,6);f.innerHTML=`
    <div class="data-table-wrapper">
    <table class="data-table">
      <thead>
        <tr><th>Order</th><th>Total</th><th>Status</th><th>Placed</th></tr>
      </thead>
      <tbody>
        ${a.map(n=>`
          <tr>
            <td style="font-family:monospace;font-size:13px;word-break:break-all;">${n.orderId||""}</td>
            <td style="font-weight:600;">${k(n.totalAmount||0)}</td>
            <td><span class="${M(n.status)}">${n.status}</span></td>
            <td style="color:var(--text-muted);">${new Date(n.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}</td>
          </tr>`).join("")}
      </tbody>
    </table>
    </div>`}function O(e,a){const n=Object.fromEntries(a.map(s=>[s.productId,s.name])),t=e.filter(s=>s.quantity<=S).sort((s,o)=>s.quantity-o.quantity).slice(0,6);if(t.length===0){b.innerHTML=`
      <div class="empty-state" style="padding:32px;">
        <div class="empty-state-icon" style="background:var(--success-soft);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>
        </div>
        <h3 class="empty-state-title">All stock healthy</h3>
        <p class="empty-state-desc">No inventory alerts at this time.</p>
      </div>`;return}b.innerHTML=t.map(s=>`
    <div class="low-stock-item">
      <span>${n[s.productId]||s.productId.slice(0,8)}</span>
      <span class="stock-pill ${s.quantity<=w?"critical":""}">${s.quantity} left</span>
    </div>`).join("")}document.getElementById("refreshBtn").addEventListener("click",e=>{const a=e.currentTarget;a.disabled=!0,I.style.display="grid",i.style.display="none",L?.classList.remove("animate-in"),C().then(()=>{D("Dashboard refreshed.","success"),a.disabled=!1})});C();
