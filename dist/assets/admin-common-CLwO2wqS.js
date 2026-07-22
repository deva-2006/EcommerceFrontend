import{i as u,g as c,t as v,d as m,r as b}from"./theme-CTJ2Kx7C.js";import{a as d}from"./api-0-2fa9mm.js";function y(e){const n=document.getElementById(e);n.innerHTML=""}u();const i=window.location.pathname;function k(){const e=document.getElementById("adminThemeToggle");e&&e.addEventListener("click",()=>{const n=v();e.textContent=n==="dark"?"Light":"Dark"})}function g(){const e=document.getElementById("adminSidebar"),n=document.getElementById("adminSidebarBackdrop");e&&e.classList.remove("open"),n&&n.classList.remove("open")}const h=document.getElementById("navbar");if(h){h.innerHTML=`
    <header class="header">
      <div class="header-inner">
        <a href="/admin/dashboard.html" class="nav-brand">
          <span class="nav-brand-icon">S</span>
          ShopVibe Admin
        </a>
        <nav class="nav-actions">
          <button id="adminThemeToggle" class="btn btn-ghost btn-sm">${c()==="dark"?"Light":"Dark"}</button>
          <span class="nav-user-avatar" id="adminProfileTrigger">A</span>
          <button id="adminLogoutBtn" class="btn btn-ghost btn-sm sign-out-desktop">Sign Out</button>
        </nav>
      </div>
    </header>

    <div class="mobile-profile-dropdown" id="adminMobileProfileDropdown">
      <div class="mobile-profile-dropdown-item" style="pointer-events:none;opacity:0.6;font-weight:600;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        Admin
      </div>
      <button id="adminMobileThemeToggle" class="mobile-profile-dropdown-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
        ${c()==="dark"?"Light Mode":"Dark Mode"}
      </button>
      <a href="/home.html" class="mobile-profile-dropdown-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        View Store
      </a>
      <button id="adminMobileLogoutBtn" class="mobile-profile-dropdown-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        Sign Out
      </button>
    </div>

    <nav class="mobile-bottom-nav admin-bottom-nav">
      <a href="/admin/dashboard.html" class="mobile-bottom-nav-item${i==="/admin/dashboard.html"?" active":""}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
        <span>Dashboard</span>
      </a>
      <a href="/admin/products.html" class="mobile-bottom-nav-item${i==="/admin/products.html"?" active":""}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/></svg>
        <span>Products</span>
      </a>
      <a href="/admin/inventory.html" class="mobile-bottom-nav-item${i==="/admin/inventory.html"?" active":""}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
        <span>Inventory</span>
      </a>
      <a href="/admin/orders.html" class="mobile-bottom-nav-item${i==="/admin/orders.html"?" active":""}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        <span>Orders</span>
      </a>
    </nav>
    <div class="site-credit">Deva S</div>`,k();const e=document.getElementById("adminMobileThemeToggle");e&&e.addEventListener("click",()=>{const t=v();e.childNodes[e.childNodes.length-1].textContent=t==="dark"?"Light Mode":"Dark Mode";const s=document.getElementById("adminThemeToggle");s&&(s.textContent=t==="dark"?"Light":"Dark")}),document.getElementById("adminLogoutBtn").addEventListener("click",async()=>{await m(),window.location.href="/login.html"});const n=document.getElementById("adminMobileLogoutBtn");n&&n.addEventListener("click",async()=>{await m(),window.location.href="/login.html"});const r=document.getElementById("adminProfileTrigger"),o=document.getElementById("adminMobileProfileDropdown");r&&o&&(r.addEventListener("click",t=>{t.preventDefault(),t.stopPropagation(),o.classList.toggle("open")}),document.addEventListener("click",t=>{!o.contains(t.target)&&!r.contains(t.target)&&o.classList.remove("open")}))}b().then(e=>{e&&(y("loader"),d&&typeof d.warmUpLambdas=="function"&&d.warmUpLambdas())});const p=document.getElementById("adminSidebarToggle"),l=document.getElementById("adminSidebar"),a=document.getElementById("adminSidebarBackdrop");p&&l&&(p.addEventListener("click",()=>{l.classList.toggle("open"),a&&a.classList.toggle("open")}),a&&a.addEventListener("click",g),l.querySelectorAll("a").forEach(e=>{e.addEventListener("click",g)}));
