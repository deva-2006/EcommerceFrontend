import{i,d as o,r as s}from"./theme-DjYmNXUa.js";import{h as r}from"./loader-CCdczoS0.js";i();const a=document.getElementById("navbar");a&&(a.innerHTML=`
    <header class="header">
      <div class="header-inner">
        <a href="/admin/dashboard.html" class="nav-brand">
          <span class="nav-brand-icon">S</span>
          ShopVibe Admin
        </a>
        <nav class="nav-actions">
          <button id="adminLogoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
        </nav>
      </div>
    </header>`,document.getElementById("adminLogoutBtn").addEventListener("click",async()=>{await o(),window.location.href="/login.html"}));s().then(e=>{e&&r("loader")});const t=document.getElementById("adminSidebarToggle"),n=document.getElementById("adminSidebar"),d=document.getElementById("adminSidebarBackdrop");if(t&&n){const e=()=>n.classList.remove("open");t.addEventListener("click",()=>{n.classList.toggle("open")}),d&&d.addEventListener("click",e)}
