import{a as o,k as t}from"./theme-CUIVG31D.js";import"./bg-effects-CAZEL-uF.js";import{r}from"./navbar-CdjFGaDm.js";import"./api-N1SJr4cC.js";const i=document.getElementById("profileContent"),n=document.getElementById("msg"),d=`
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
`;i.innerHTML=d;i.style.display="";const[,,s]=await Promise.all([o(),r("navbar"),t().catch(()=>({failed:!0}))]);if(s.failed)i.style.display="none",n.textContent="Failed to load profile — check console.";else{const e=s.email||"N/A",l=e!=="N/A"?e.charAt(0).toUpperCase():"?",a=s.email_verified==="true";i.innerHTML=`
    <div class="mt-3 mb-3">
      <h2 class="section-title">My Profile</h2>
      <p class="section-subtitle">Your account information</p>
    </div>
    <div class="profile-card">
      <div class="profile-header">
        <div class="profile-avatar">${l}</div>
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
            <span class="badge ${a?"badge-delivered":"badge-pending"}">${a?"Verified":"Not Verified"}</span>
          </span>
        </div>
      </div>
    </div>`}
