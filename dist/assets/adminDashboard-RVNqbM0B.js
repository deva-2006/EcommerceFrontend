import"./theme-CTJ2Kx7C.js";import"./bg-effects-CAZEL-uF.js";import"./admin-common-CLwO2wqS.js";import{a as m}from"./api-0-2fa9mm.js";import{s as I}from"./toast-BW1tHAZE.js";const f=["PENDING","CONFIRMED","SHIPPED","DELIVERED","CANCELLED","REFUNDED"],u={PENDING:"#f08c00",CONFIRMED:"#228be6",SHIPPED:"#7048e8",DELIVERED:"#2f9e44",CANCELLED:"#e03131",REFUNDED:"#868e96"},y=new Set(["CONFIRMED","SHIPPED","DELIVERED"]),k=10,$=3,N=document.getElementById("statSkeleton"),h=document.getElementById("statGrid"),v=document.getElementById("recentOrdersWrap"),E=document.getElementById("statusChart"),b=document.getElementById("lowStockList"),L=document.querySelector(".dash-grid");function O(e){return`₹${Math.round(e).toLocaleString("en-IN")}`}function P(e){return`badge badge-${e.toLowerCase()}`}function R(e,a,{prefix:n="",duration:s=900}={}){const o=performance.now();e.setAttribute("data-counting","true");function t(i){const c=Math.min(1,(i-o)/s),p=1-Math.pow(1-c,3),g=Math.round(0+(a-0)*p);e.textContent=n?`${n}${g.toLocaleString("en-IN")}`:g.toLocaleString("en-IN"),c<1?requestAnimationFrame(t):e.removeAttribute("data-counting")}requestAnimationFrame(t)}function d({id:e,label:a,target:n,color:s,iconPath:r,sub:o,isCurrency:t}){return`
    <div class="stat-card" style="--stat-color: ${s}">
      <div class="stat-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${r}</svg></div>
      <p class="stat-label">${a}</p>
      <p class="stat-value" id="${e}" data-target="${n}" data-currency="${t?1:0}">0</p>
      ${o?`<p class="stat-sub">${o}</p>`:""}
    </div>`}const l={revenue:'<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',pending:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',confirmed:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/>',products:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>'};async function D(e=!1){try{const[a,n,s]=await Promise.all([m.get("/orders/all").catch(()=>({data:[]})),m.get("/products").catch(()=>({data:[]})),m.get("/inventory").catch(()=>({data:[]}))]),r=a.data||[],o=n.data||[],t=s.data||[];e?H(r,o,t):(T(r,o),C(r),M(r),S(t,o),w(r,o),L?.classList.add("animate-in"))}catch{I("Failed to load dashboard data.","error")}}function H(e,a,n){T(e,a),C(e),M(e),S(n,a),w(e,a)}function T(e,a){const n=e.filter(t=>y.has(t.status)).reduce((t,i)=>t+(i.totalAmount||0),0),s=e.filter(t=>t.status==="PENDING").length,r=e.filter(t=>t.status==="CONFIRMED").length,o=e.filter(t=>y.has(t.status)).length;h.innerHTML=[d({id:"statRevenue",label:"Total Revenue",target:Math.round(n),color:u.DELIVERED,iconPath:l.revenue,sub:`from ${o} paid order${o===1?"":"s"}`,isCurrency:!0}),d({id:"statPending",label:"Orders Pending",target:s,color:u.PENDING,iconPath:l.pending,sub:s>0?"needs review":"all clear"}),d({id:"statConfirmed",label:"Orders Confirmed",target:r,color:u.CONFIRMED,iconPath:l.confirmed}),d({id:"statProducts",label:"Total Products",target:a.length,color:"#7048e8",iconPath:l.products})].join(""),N.style.display="none",h.style.display="grid",h.querySelectorAll(".stat-value").forEach((t,i)=>{const c=Number(t.dataset.target),p=t.dataset.currency==="1";setTimeout(()=>{R(t,c,{prefix:p?"₹":"",duration:900})},i*70+150)})}function C(e){const a={};f.forEach(s=>a[s]=0),e.forEach(s=>{a[s.status]!==void 0&&a[s.status]++});const n=Math.max(1,...Object.values(a));E.innerHTML=f.map(s=>`
    <div class="bar-row">
      <span class="bar-label">${s}</span>
      <div class="bar-track">
        <div class="bar-fill" style="--target-width:${a[s]/n*100}%; background:${u[s]}"></div>
      </div>
      <span class="bar-count">${a[s]}</span>
    </div>`).join(""),requestAnimationFrame(()=>{E.querySelectorAll(".bar-fill").forEach((s,r)=>{setTimeout(()=>s.classList.add("filled"),r*60)})})}function M(e){if(e.length===0){v.innerHTML=`
      <div class="empty-state" style="padding:32px;">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <h3 class="empty-state-title">No orders yet</h3>
        <p class="empty-state-desc">Orders will appear here once customers start buying.</p>
      </div>`;return}const a=[...e].sort((n,s)=>new Date(s.createdAt)-new Date(n.createdAt)).slice(0,6);v.innerHTML=`
    <div class="data-table-wrapper">
    <table class="data-table">
      <thead>
        <tr><th>Order</th><th>Total</th><th>Status</th><th>Placed</th></tr>
      </thead>
      <tbody>
        ${a.map(n=>`
          <tr>
            <td style="font-family:monospace;font-size:13px;word-break:break-all;">${n.orderId||""}</td>
            <td style="font-weight:600;">${O(n.totalAmount||0)}</td>
            <td><span class="${P(n.status)}">${n.status}</span></td>
            <td style="color:var(--text-muted);">${new Date(n.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}</td>
          </tr>`).join("")}
      </tbody>
    </table>
    </div>`}function S(e,a){const n=Object.fromEntries(a.map(r=>[r.productId,r.name])),s=e.filter(r=>r.quantity<=k).sort((r,o)=>r.quantity-o.quantity).slice(0,6);if(s.length===0){b.innerHTML=`
      <div class="empty-state" style="padding:32px;">
        <div class="empty-state-icon" style="background:var(--success-soft);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>
        </div>
        <h3 class="empty-state-title">All stock healthy</h3>
        <p class="empty-state-desc">No inventory alerts at this time.</p>
      </div>`;return}b.innerHTML=s.map(r=>`
    <div class="low-stock-item">
      <span>${n[r.productId]||r.productId.slice(0,8)}</span>
      <span class="stock-pill ${r.quantity<=$?"critical":""}">${r.quantity} left</span>
    </div>`).join("")}function w(e,a){let n=document.getElementById("topProductsWrap");if(!n){const t=document.createElement("div");t.className="panel",t.style.marginTop="20px",t.innerHTML=`
      <h3 class="panel-title" style="margin-bottom:16px;">Top Selling Products</h3>
      <div id="topProductsWrap"></div>
    `;const i=L.children[1];i&&i.appendChild(t),n=document.getElementById("topProductsWrap")}const s={};e.forEach(t=>{y.has(t.status)&&t.items&&t.items.forEach(i=>{s[i.productId]=(s[i.productId]||0)+(i.quantity||1)})});const r=Object.entries(s).sort((t,i)=>i[1]-t[1]).slice(0,5),o=Object.fromEntries(a.map(t=>[t.productId,t.name]));if(r.length===0){n.innerHTML=`
      <div class="empty-state" style="padding:16px;">
        <p class="empty-state-desc">No sales data yet.</p>
      </div>`;return}n.innerHTML=r.map(([t,i])=>`
    <div class="low-stock-item">
      <span>${o[t]||t.slice(0,8)}</span>
      <span class="stock-pill" style="background:var(--primary-soft);color:var(--primary);">${i} sold</span>
    </div>`).join("")}document.getElementById("refreshBtn").addEventListener("click",async e=>{const a=e.currentTarget,n=document.querySelector(".admin-content"),s=a.innerHTML;a.disabled=!0,a.innerHTML='<span class="dash-loading-spinner"></span> Refreshing...',n?.classList.add("dash-loading"),await D(!0),requestAnimationFrame(()=>{n?.classList.remove("dash-loading"),a.disabled=!1,a.innerHTML=s,I("Dashboard refreshed.","success")})});D();
