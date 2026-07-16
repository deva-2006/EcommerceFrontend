import{i as h,g as m,c as r,h as g,d as u,t as v}from"./theme-DtpThC1i.js";h();async function y(e){const s=document.getElementById(e);if(!await m()){s.innerHTML=`
      <header class="header">
        <div class="header-inner">
          <a href="/home.html" class="nav-brand">
            <span class="nav-brand-icon">S</span>
            ShopVibe
          </a>
          <nav class="nav-actions">
            <button id="themeToggle" class="btn btn-ghost btn-sm">${r()==="dark"?"Light":"Dark"}</button>
            <a href="/login.html" class="btn btn-ghost btn-sm">Sign In</a>
            <a href="/signup.html" class="btn btn-primary btn-sm">Sign Up</a>
          </nav>
        </div>
      </header>`,c();return}let o="";try{o=(await g()).email||""}catch(a){console.error("Could not fetch user attributes:",a)}const d=o?o.charAt(0).toUpperCase():"?",i=window.location.pathname;s.innerHTML=`
    <header class="header">
      <div class="header-inner">
        <a href="/home.html" class="nav-brand">
          <span class="nav-brand-icon">S</span>
          ShopVibe
        </a>

        <button class="mobile-menu-btn" id="mobileMenuBtn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>

        <ul class="nav-links" id="navLinks">
          <li style="display:none"><button class="nav-close-btn" id="navCloseBtn" style="display:none;background:none;border:none;padding:12px;color:var(--text);font-size:24px;cursor:pointer;min-width:44px;min-height:44px;position:absolute;top:16px;right:16px;">&times;</button></li>
          <li><a href="/home.html" ${i==="/home.html"?'class="active"':""}>Home</a></li>
          <li><a href="/orders.html" ${i==="/orders.html"?'class="active"':""}>Orders</a></li>
          <li><a href="/profile.html" ${i==="/profile.html"?'class="active"':""}>Profile</a></li>
        </ul>

        <nav class="nav-actions">
          <a href="/cart.html" class="nav-cart-btn" title="Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </a>
          <div class="nav-user">
            <span class="nav-user-avatar">${d}</span>
            <span class="nav-user-email">${o}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm">${r()==="dark"?"Light":"Dark"}</button>
        </nav>
      </div>
    </header>`,document.getElementById("logoutBtn").addEventListener("click",async()=>{await u(),window.location.href="/login.html"});const l=document.getElementById("mobileMenuBtn"),t=document.getElementById("navLinks"),n=document.getElementById("navCloseBtn");l&&t&&(l.addEventListener("click",()=>{t.classList.toggle("open"),n&&(n.style.display=t.classList.contains("open")?"flex":"none")}),n&&n.addEventListener("click",()=>{t.classList.remove("open"),n.style.display="none"}),document.addEventListener("click",a=>{t.classList.contains("open")&&!t.contains(a.target)&&!l.contains(a.target)&&(t.classList.remove("open"),n&&(n.style.display="none"))})),c()}function c(){const e=document.getElementById("themeToggle");e&&e.addEventListener("click",()=>{const s=v();e.textContent=s==="dark"?"Light":"Dark"})}export{y as r};
