import{i as h,g as d,c as r,h as m,d as g,t as u}from"./theme-DeBqlcx3.js";h();async function p(t){const e=document.getElementById(t);if(!await d()){e.innerHTML=`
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
      </header>`,l();return}let n="";try{n=(await m()).email||""}catch(i){console.error("Could not fetch user attributes:",i)}const c=n?n.charAt(0).toUpperCase():"?",a=window.location.pathname;e.innerHTML=`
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
          <li><a href="/home.html" ${a==="/home.html"?'class="active"':""}>Home</a></li>
          <li><a href="/orders.html" ${a==="/orders.html"?'class="active"':""}>Orders</a></li>
          <li><a href="/profile.html" ${a==="/profile.html"?'class="active"':""}>Profile</a></li>
        </ul>

        <nav class="nav-actions">
          <a href="/cart.html" class="nav-cart-btn" title="Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </a>
          <div class="nav-user">
            <span class="nav-user-avatar">${c}</span>
            <span class="nav-user-email">${n}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm">${r()==="dark"?"Light":"Dark"}</button>
        </nav>
      </div>
    </header>`,document.getElementById("logoutBtn").addEventListener("click",async()=>{await g(),window.location.href="/login.html"});const s=document.getElementById("mobileMenuBtn"),o=document.getElementById("navLinks");s&&o&&s.addEventListener("click",()=>{o.classList.toggle("open")}),l()}function l(){const t=document.getElementById("themeToggle");t&&t.addEventListener("click",()=>{const e=u();t.textContent=e==="dark"?"Light":"Dark"})}export{p as r};
