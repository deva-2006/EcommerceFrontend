import{i as e,d as t,r as i}from"./theme-DeBqlcx3.js";import{h as d}from"./loader-CCdczoS0.js";e();const n=document.getElementById("navbar");n&&(n.innerHTML=`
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
    </header>`,document.getElementById("adminLogoutBtn").addEventListener("click",async()=>{await t(),window.location.href="/login.html"}));i().then(a=>{a&&d("loader")});
