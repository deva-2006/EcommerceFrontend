import{i as o,g as s,d as c,r,t as m}from"./theme-BCgSOEBZ.js";function l(e){const n=document.getElementById(e);n.innerHTML=""}o();function g(){const e=document.getElementById("adminThemeToggle");e&&e.addEventListener("click",()=>{const n=m();e.textContent=n==="dark"?"Light":"Dark"})}const a=document.getElementById("navbar");a&&(a.innerHTML=`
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
    </header>`,g(),document.getElementById("adminLogoutBtn").addEventListener("click",async()=>{await c(),window.location.href="/login.html"}));r().then(e=>{e&&l("loader")});const d=document.getElementById("adminSidebarToggle"),t=document.getElementById("adminSidebar"),i=document.getElementById("adminSidebarBackdrop");if(d&&t){const e=()=>t.classList.remove("open");d.addEventListener("click",()=>{t.classList.toggle("open")}),i&&i.addEventListener("click",e)}
