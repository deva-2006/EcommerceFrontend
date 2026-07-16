import{a,h as d}from"./theme-DTBsSWHP.js";import{r as i}from"./navbar-DOCIOlkY.js";import{s as o,h as l}from"./loader-CCdczoS0.js";o("loader");const n=document.getElementById("profileInfo"),m=document.getElementById("msg"),[,,t]=await Promise.all([a(),i("navbar"),d().catch(()=>({failed:!0}))]);l("loader");if(t.failed)m.textContent="Failed to load profile — check console.";else{const e=t.email||"N/A",s=e!=="N/A"?e.charAt(0).toUpperCase():"?",r=t.email_verified==="true";n.innerHTML=`
    <div class="bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden">
      <div class="px-6 py-8 text-center bg-gradient-to-br from-[var(--accent-soft)] to-[var(--surface)] border-b border-[var(--border-light)]">
        <div class="w-[72px] h-[72px] rounded-full bg-[var(--accent)] text-white flex items-center justify-center text-[28px] font-extrabold mx-auto mb-3">${s}</div>
        <h2 class="text-xl font-bold">${e}</h2>
      </div>
      <div class="p-5 sm:p-6">
        <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 py-3.5 border-b border-[var(--border-light)] last:border-b-0">
          <span class="text-[13px] text-[var(--text-muted)] font-medium uppercase tracking-wider">Email</span>
          <span class="text-sm font-medium text-[var(--text)]">${e}</span>
        </div>
        <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 py-3.5 border-b border-[var(--border-light)] last:border-b-0">
          <span class="text-[13px] text-[var(--text-muted)] font-medium uppercase tracking-wider">User ID</span>
          <span class="text-sm font-medium text-[var(--text)]" style="font-family:monospace;font-size:13px;">${t.sub||"N/A"}</span>
        </div>
        <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 py-3.5 border-b border-[var(--border-light)] last:border-b-0">
          <span class="text-[13px] text-[var(--text-muted)] font-medium uppercase tracking-wider">Email Verified</span>
          <span class="text-sm font-medium">
            <span class="badge ${r?"badge-delivered":"badge-pending"}">${r?"Verified":"Not Verified"}</span>
          </span>
        </div>
      </div>
    </div>`}
