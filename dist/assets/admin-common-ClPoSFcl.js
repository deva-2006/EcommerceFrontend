import{i as a,d as o,r as s}from"./theme-DTBsSWHP.js";import{h as d}from"./loader-CCdczoS0.js";a();const t=document.getElementById("navbar");if(t){t.innerHTML=`
    <header class="header">
      <div class="header-inner">
        <button class="mobile-menu-btn" id="adminSidebarToggle" style="display:none;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
        <a href="/admin/dashboard.html" class="nav-brand">
          <span class="nav-brand-icon">S</span>
          ShopVibe Admin
        </a>
        <nav class="nav-actions">
          <button id="adminLogoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
        </nav>
      </div>
    </header>`;const n=document.getElementById("adminSidebarToggle"),e=document.querySelector(".admin-sidebar");n&&e&&(window.innerWidth<=768&&(n.style.display="flex"),window.addEventListener("resize",()=>{n.style.display=window.innerWidth<=768?"flex":"none"}),n.addEventListener("click",()=>{e.classList.toggle("open")}),document.addEventListener("click",i=>{e.classList.contains("open")&&!e.contains(i.target)&&!n.contains(i.target)&&e.classList.remove("open")})),document.getElementById("adminLogoutBtn").addEventListener("click",async()=>{await o(),window.location.href="/login.html"})}s().then(n=>{n&&d("loader")});
