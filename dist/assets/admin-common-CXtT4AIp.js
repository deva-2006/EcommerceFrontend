import{i as o,g as s,d as r,r as c,t as m}from"./theme-cKrYFr-y.js";import{h as l}from"./api-BuWrtEBW.js";o();function g(){const e=document.getElementById("adminThemeToggle");e&&e.addEventListener("click",()=>{const i=m();e.textContent=i==="dark"?"Light":"Dark"})}const t=document.getElementById("navbar");t&&(t.innerHTML=`
    <header class="header">
      <div class="header-inner">
        <a href="/admin/dashboard.html" class="nav-brand">
          <span class="nav-brand-icon">S</span>
          ShopVibe Admin
        </a>
        <nav class="nav-actions">
          <button id="adminThemeToggle" class="btn btn-ghost btn-sm">${s()==="dark"?"Light":"Dark"}</button>
          <button id="adminLogoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
        </nav>
      </div>
    </header>`,g(),document.getElementById("adminLogoutBtn").addEventListener("click",async()=>{await r(),window.location.href="/login.html"}));c().then(e=>{e&&l("loader")});const a=document.getElementById("adminSidebarToggle"),n=document.getElementById("adminSidebar"),d=document.getElementById("adminSidebarBackdrop");if(a&&n){const e=()=>n.classList.remove("open");a.addEventListener("click",()=>{n.classList.toggle("open")}),d&&d.addEventListener("click",e)}
