import{a as l,h as r}from"./theme-CN_cI6xh.js";import{r as o}from"./navbar-BUGyUUbM.js";import{s as d,h as n}from"./loader-CCdczoS0.js";d("loader");const t=document.getElementById("profileInfo"),p=document.getElementById("msg"),[,,a]=await Promise.all([l(),o("navbar"),r().catch(()=>({failed:!0}))]);n("loader");if(a.failed)p.textContent="Failed to load profile — check console.";else{const e=a.email||"N/A",i=e!=="N/A"?e.charAt(0).toUpperCase():"?",s=a.email_verified==="true";t.innerHTML=`
    <div class="profile-card">
      <div class="profile-header">
        <div class="profile-avatar">${i}</div>
        <h2 class="profile-name">${e}</h2>
      </div>
      <div class="profile-body">
        <div class="profile-row">
          <span class="profile-row-label">Email</span>
          <span class="profile-row-value">${e}</span>
        </div>
        <div class="profile-row">
          <span class="profile-row-label">User ID</span>
          <span class="profile-row-value" style="font-family:monospace;font-size:13px;">${a.sub||"N/A"}</span>
        </div>
        <div class="profile-row">
          <span class="profile-row-label">Email Verified</span>
          <span class="profile-row-value">
            <span class="badge ${s?"badge-delivered":"badge-pending"}">${s?"Verified":"Not Verified"}</span>
          </span>
        </div>
      </div>
    </div>`}
