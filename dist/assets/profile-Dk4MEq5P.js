import{a as v,k as u}from"./theme-Bc7WlIsj.js";/* empty css              */import"./bg-effects-CAZEL-uF.js";import{r as b}from"./navbar-CUOhotpl.js";import{s as g}from"./toast-gioryfAq.js";import{a as x}from"./api-Blkh-E6M.js";const l=document.getElementById("profileContent"),y=document.getElementById("msg");async function h(){await v(),await b("navbar");const[e,d]=await Promise.all([u().catch(()=>({failed:!0})),x.get("/orders").catch(()=>({data:[]}))]);if(e.failed)l.style.display="none",y.textContent="Failed to load profile — check console.";else{const a=e.email||"N/A",n=a!=="N/A"?a.charAt(0).toUpperCase():"?",i=e.email_verified==="true",r=d.data||[],p=r.length,c=r.reduce((o,t)=>o+(t.totalAmount||0),0),s=localStorage.getItem("user_profile_name")||e.name||"Customer",m=localStorage.getItem("user_profile_phone")||e.phone_number||"+1 555-0192";l.innerHTML=`
      <div class="mt-3 mb-3">
        <h2 class="section-title">My Profile</h2>
        <p class="section-subtitle">Manage your account information and preferences</p>
      </div>

      <div style="display: flex; gap: 16px; margin-bottom: 24px;">
        <div style="flex: 1; background: var(--surface); border: 1px solid var(--border); padding: 16px; border-radius: var(--radius-md); box-shadow: var(--shadow-sm); text-align: center;">
          <div style="font-size: 24px; font-weight: 700; color: var(--accent);">${p}</div>
          <div style="font-size: 13px; color: var(--text-muted);">Total Orders</div>
        </div>
        <div style="flex: 1; background: var(--surface); border: 1px solid var(--border); padding: 16px; border-radius: var(--radius-md); box-shadow: var(--shadow-sm); text-align: center;">
          <div style="font-size: 24px; font-weight: 700; color: var(--accent);">₹${c.toLocaleString("en-IN",{minimumFractionDigits:2})}</div>
          <div style="font-size: 13px; color: var(--text-muted);">Total Spent</div>
        </div>
      </div>

      <div class="profile-card">
        <div class="profile-header">
          <div class="profile-avatar">${n}</div>
          <div>
            <h2 class="profile-name" id="dispName">${s}</h2>
            <p style="color: var(--text-muted); font-size: 14px;">${a}</p>
          </div>
        </div>
        
        <div class="profile-body">
          <form id="profileEditForm" style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 24px;">
            <div class="form-group">
              <label class="form-label" for="editName">Full Name</label>
              <input type="text" id="editName" class="form-input" value="${s}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="editPhone">Phone Number</label>
              <input type="tel" id="editPhone" class="form-input" value="${m}" required />
            </div>
            <button type="submit" class="btn btn-primary" style="align-self: flex-start;">Save Profile Updates</button>
          </form>

          <div style="border-top: 1px solid var(--border); padding-top: 16px;">
            <div class="profile-row">
              <span class="profile-row-label">User ID</span>
              <span class="profile-row-value" style="font-family:monospace;font-size:13px;">${e.sub||"N/A"}</span>
            </div>
            <div class="profile-row">
              <span class="profile-row-label">Email Verified</span>
              <span class="profile-row-value">
                <span class="badge ${i?"badge-confirmed":"badge-pending"}">
                  ${i?"Verified":"Unverified"}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>`,document.getElementById("profileEditForm").addEventListener("submit",o=>{o.preventDefault();const t=document.getElementById("editName").value.trim(),f=document.getElementById("editPhone").value.trim();localStorage.setItem("user_profile_name",t),localStorage.setItem("user_profile_phone",f),document.getElementById("dispName").textContent=t,g("Profile details updated successfully!","success")})}}h();
