import{a as c,k as p}from"./theme-fXopvvLg.js";import"./bg-effects-CAZEL-uF.js";import{r as v}from"./navbar-CPq4eDNt.js";import{a as f}from"./api-BrmJk7Kx.js";const a=document.getElementById("profileContent"),m=document.getElementById("msg"),u=`
  <div class="mt-3 mb-3">
    <h2 class="section-title">My Profile</h2>
    <p class="section-subtitle">Your account information</p>
  </div>
  <div class="skeleton-profile-card">
    <div class="skeleton skeleton-profile-avatar"></div>
    <div class="skeleton"></div>
    <div class="skeleton"></div>
    <div class="skeleton"></div>
  </div>
`;a.innerHTML=u;a.style.display="";const[,,s,g]=await Promise.all([c(),v("navbar"),p().catch(()=>({failed:!0})),f.get("/orders").catch(()=>({data:[]}))]);if(s.failed)a.style.display="none",m.textContent="Failed to load profile — check console.";else{const e=s.email||"N/A",t=e!=="N/A"?e.charAt(0).toUpperCase():"?",i=s.email_verified==="true",o=g.data||[],r=o.length,l=o.reduce((d,n)=>d+(n.totalAmount||0),0);a.innerHTML=`
    <div class="mt-3 mb-3">
      <h2 class="section-title">My Profile</h2>
      <p class="section-subtitle">Your account information</p>
    </div>
    <div style="display: flex; gap: 16px; margin-bottom: 24px;">
      <div style="flex: 1; background: var(--bg-card); padding: 16px; border-radius: var(--radius-md); box-shadow: var(--shadow-sm); text-align: center;">
        <div style="font-size: 24px; font-weight: 600; color: var(--primary-color);">${r}</div>
        <div style="font-size: 14px; color: var(--text-muted);">Total Orders</div>
      </div>
      <div style="flex: 1; background: var(--bg-card); padding: 16px; border-radius: var(--radius-md); box-shadow: var(--shadow-sm); text-align: center;">
        <div style="font-size: 24px; font-weight: 600; color: var(--primary-color);">₹${l.toLocaleString("en-IN",{minimumFractionDigits:2})}</div>
        <div style="font-size: 14px; color: var(--text-muted);">Total Spent</div>
      </div>
    </div>
    <div class="profile-card">
      <div class="profile-header">
        <div class="profile-avatar">${t}</div>
        <h2 class="profile-name">${e}</h2>
      </div>
      <div class="profile-body">
        <div class="profile-row">
          <span class="profile-row-label">Email</span>
          <span class="profile-row-value">${e}</span>
        </div>
        <div class="profile-row">
          <span class="profile-row-label">User ID</span>
          <span class="profile-row-value" style="font-family:monospace;font-size:13px;">${s.sub||"N/A"}</span>
        </div>
        <div class="profile-row">
          <span class="profile-row-label">Email Verified</span>
          <span class="profile-row-value">
            <span class="badge ${i?"badge-delivered":"badge-pending"}">${i?"Verified":"Not Verified"}</span>
          </span>
        </div>
      </div>
    </div>`}
