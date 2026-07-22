import"./theme-CUIVG31D.js";import"./bg-effects-CAZEL-uF.js";import"./admin-common-BQOIVUIx.js";import{a as h}from"./api-N1SJr4cC.js";import{s as D}from"./toast-BW1tHAZE.js";const y=["PENDING","CONFIRMED","SHIPPED","DELIVERED","CANCELLED","REFUNDED"],u={PENDING:"#f08c00",CONFIRMED:"#228be6",SHIPPED:"#7048e8",DELIVERED:"#2f9e44",CANCELLED:"#e03131",REFUNDED:"#868e96"},f=new Set(["CONFIRMED","SHIPPED","DELIVERED"]),w=10,T=3,k=document.getElementById("statSkeleton"),m=document.getElementById("statGrid"),v=document.getElementById("recentOrdersWrap"),E=document.getElementById("statusChart"),b=document.getElementById("lowStockList"),$=document.querySelector(".dash-grid");function N(t){return`₹${Math.round(t).toLocaleString("en-IN")}`}function R(t){return`badge badge-${t.toLowerCase()}`}function O(t,e,{prefix:s="",duration:a=900}={}){const o=performance.now();t.setAttribute("data-counting","true");function r(i){const c=Math.min(1,(i-o)/a),p=1-Math.pow(1-c,3),g=Math.round(0+(e-0)*p);t.textContent=s?`${s}${g.toLocaleString("en-IN")}`:g.toLocaleString("en-IN"),c<1?requestAnimationFrame(r):t.removeAttribute("data-counting")}requestAnimationFrame(r)}function d({id:t,label:e,target:s,color:a,iconPath:n,sub:o,isCurrency:r}){return`
    <div class="stat-card" style="--stat-color: ${a}">
      <div class="stat-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${n}</svg></div>
      <p class="stat-label">${e}</p>
      <p class="stat-value" id="${t}" data-target="${s}" data-currency="${r?1:0}">0</p>
      ${o?`<p class="stat-sub">${o}</p>`:""}
    </div>`}const l={revenue:'<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',pending:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',confirmed:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/>',products:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>'};async function L(t=!1){try{const[e,s,a]=await Promise.all([h.get("/orders/all").catch(()=>({data:[]})),h.get("/products").catch(()=>({data:[]})),h.get("/inventory").catch(()=>({data:[]}))]),n=e.data||[],o=s.data||[],r=a.data||[];t?A(n,o,r):(I(n,o),C(n),S(n),M(r,o),$?.classList.add("animate-in"))}catch{D("Failed to load dashboard data.","error")}}function A(t,e,s){I(t,e),C(t),S(t),M(s,e)}function I(t,e){const s=t.filter(r=>f.has(r.status)).reduce((r,i)=>r+(i.totalAmount||0),0),a=t.filter(r=>r.status==="PENDING").length,n=t.filter(r=>r.status==="CONFIRMED").length,o=t.filter(r=>f.has(r.status)).length;m.innerHTML=[d({id:"statRevenue",label:"Total Revenue",target:Math.round(s),color:u.DELIVERED,iconPath:l.revenue,sub:`from ${o} paid order${o===1?"":"s"}`,isCurrency:!0}),d({id:"statPending",label:"Orders Pending",target:a,color:u.PENDING,iconPath:l.pending,sub:a>0?"needs review":"all clear"}),d({id:"statConfirmed",label:"Orders Confirmed",target:n,color:u.CONFIRMED,iconPath:l.confirmed}),d({id:"statProducts",label:"Total Products",target:e.length,color:"#7048e8",iconPath:l.products})].join(""),k.style.display="none",m.style.display="grid",m.querySelectorAll(".stat-value").forEach((r,i)=>{const c=Number(r.dataset.target),p=r.dataset.currency==="1";setTimeout(()=>{O(r,c,{prefix:p?"₹":"",duration:900})},i*70+150)})}function C(t){const e={};y.forEach(a=>e[a]=0),t.forEach(a=>{e[a.status]!==void 0&&e[a.status]++});const s=Math.max(1,...Object.values(e));E.innerHTML=y.map(a=>`
    <div class="bar-row">
      <span class="bar-label">${a}</span>
      <div class="bar-track">
        <div class="bar-fill" style="--target-width:${e[a]/s*100}%; background:${u[a]}"></div>
      </div>
      <span class="bar-count">${e[a]}</span>
    </div>`).join(""),requestAnimationFrame(()=>{E.querySelectorAll(".bar-fill").forEach((a,n)=>{setTimeout(()=>a.classList.add("filled"),n*60)})})}function S(t){if(t.length===0){v.innerHTML=`
      <div class="empty-state" style="padding:32px;">
        <div class="empty-state-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <h3 class="empty-state-title">No orders yet</h3>
        <p class="empty-state-desc">Orders will appear here once customers start buying.</p>
      </div>`;return}const e=[...t].sort((s,a)=>new Date(a.createdAt)-new Date(s.createdAt)).slice(0,6);v.innerHTML=`
    <div class="data-table-wrapper">
    <table class="data-table">
      <thead>
        <tr><th>Order</th><th>Total</th><th>Status</th><th>Placed</th></tr>
      </thead>
      <tbody>
        ${e.map(s=>`
          <tr>
            <td style="font-family:monospace;font-size:13px;word-break:break-all;">${s.orderId||""}</td>
            <td style="font-weight:600;">${N(s.totalAmount||0)}</td>
            <td><span class="${R(s.status)}">${s.status}</span></td>
            <td style="color:var(--text-muted);">${new Date(s.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short"})}</td>
          </tr>`).join("")}
      </tbody>
    </table>
    </div>`}function M(t,e){const s=Object.fromEntries(e.map(n=>[n.productId,n.name])),a=t.filter(n=>n.quantity<=w).sort((n,o)=>n.quantity-o.quantity).slice(0,6);if(a.length===0){b.innerHTML=`
      <div class="empty-state" style="padding:32px;">
        <div class="empty-state-icon" style="background:var(--success-soft);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--success)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>
        </div>
        <h3 class="empty-state-title">All stock healthy</h3>
        <p class="empty-state-desc">No inventory alerts at this time.</p>
      </div>`;return}b.innerHTML=a.map(n=>`
    <div class="low-stock-item">
      <span>${s[n.productId]||n.productId.slice(0,8)}</span>
      <span class="stock-pill ${n.quantity<=T?"critical":""}">${n.quantity} left</span>
    </div>`).join("")}document.getElementById("refreshBtn").addEventListener("click",async t=>{const e=t.currentTarget,s=document.querySelector(".admin-content"),a=e.innerHTML;e.disabled=!0,e.innerHTML='<span class="dash-loading-spinner"></span> Refreshing...',s?.classList.add("dash-loading"),await L(!0),requestAnimationFrame(()=>{s?.classList.remove("dash-loading"),e.disabled=!1,e.innerHTML=a,D("Dashboard refreshed.","success")})});L();
