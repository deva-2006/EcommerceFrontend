import{i as m,g as u,c as l,h as v,d as p,t as g}from"./theme-oY-VIKWx.js";m();async function w(e){const a=document.getElementById(e);if(!await u()){a.innerHTML=`
      <header class="header">
        <div class="header-inner">
          <a href="/home.html" class="nav-brand">
            <span class="nav-brand-icon">S</span>
            ShopVibe
          </a>
          <div class="nav-search-wrapper">
            <input class="nav-search" id="navSearchInput" placeholder="Search products..." />
          </div>
          <nav class="nav-actions">
            <button id="themeToggle" class="btn btn-ghost btn-sm">${l()==="dark"?"Light":"Dark"}</button>
            <a href="/login.html" class="btn btn-ghost btn-sm">Sign In</a>
            <a href="/signup.html" class="btn btn-primary btn-sm">Sign Up</a>
          </nav>
        </div>
      </header>`,c(),h();return}let t="";try{t=(await v()).email||""}catch(r){console.error("Could not fetch user attributes:",r)}const d=t?t.charAt(0).toUpperCase():"?",s=window.location.pathname;a.innerHTML=`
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
          <li><a href="/home.html" ${s==="/home.html"?'class="active"':""}>Home</a></li>
          <li><a href="/orders.html" ${s==="/orders.html"?'class="active"':""}>Orders</a></li>
          <li><a href="/profile.html" ${s==="/profile.html"?'class="active"':""}>Profile</a></li>
        </ul>

        <div class="nav-search-wrapper">
          <input class="nav-search" id="navSearchInput" placeholder="Search products..." />
        </div>

        <nav class="nav-actions">
          <a href="/cart.html" class="nav-cart-btn" title="Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </a>
          <div class="nav-user">
            <span class="nav-user-avatar">${d}</span>
            <span class="nav-user-email">${t}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm">${l()==="dark"?"Light":"Dark"}</button>
        </nav>
      </div>
    </header>`,document.getElementById("logoutBtn").addEventListener("click",async()=>{await p(),window.location.href="/login.html"});const o=document.getElementById("mobileMenuBtn"),i=document.getElementById("navLinks");o&&i&&o.addEventListener("click",()=>{i.classList.toggle("open")}),c(),h()}function c(){const e=document.getElementById("themeToggle");e&&e.addEventListener("click",()=>{const a=g();e.textContent=a==="dark"?"Light":"Dark"})}function h(){const e=document.getElementById("navSearchInput");if(!e)return;window.location.pathname==="/home.html"?(e.value=new URLSearchParams(window.location.search).get("q")||"",e.addEventListener("input",()=>{const n=e.value.trim(),t=n?`/home.html?q=${encodeURIComponent(n)}`:"/home.html";window.history.replaceState(null,"",t),window.dispatchEvent(new CustomEvent("search",{detail:n}))})):e.addEventListener("keydown",n=>{if(n.key==="Enter"){const t=e.value.trim();t&&(window.location.href=`/home.html?q=${encodeURIComponent(t)}`)}})}export{w as r};
