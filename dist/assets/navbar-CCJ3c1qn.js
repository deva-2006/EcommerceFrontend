import{i as v,c as f,g as d,h as g,d as w,t as b}from"./theme-CyAsUbbk.js";import{g as k}from"./api-DdKRkKQE.js";v();async function $(t){const o=document.getElementById(t);if(!await f()){o.innerHTML=`
      <header class="header">
        <div class="header-inner">
          <a href="/home.html" class="nav-brand">
            <span class="nav-brand-icon">S</span>
            ShopVibe
          </a>
          <div class="nav-search-wrapper">
            <div class="product-autocomplete">
              <input class="nav-search" id="navSearchInput" placeholder="Search products..." autocomplete="off" />
              <div class="autocomplete-dropdown" id="searchAutocomplete"></div>
            </div>
          </div>
          <nav class="nav-actions">
            <button id="themeToggle" class="btn btn-ghost btn-sm">${d()==="dark"?"Light":"Dark"}</button>
            <a href="/login.html" class="btn btn-ghost btn-sm">Sign In</a>
            <a href="/signup.html" class="btn btn-primary btn-sm">Sign Up</a>
          </nav>
        </div>
      </header>`,m(),h();return}let s="";try{s=(await g()).email||""}catch(n){console.error("Could not fetch user attributes:",n)}const a=s?s.charAt(0).toUpperCase():"?",c=window.location.pathname;o.innerHTML=`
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
          <li><a href="/home.html" ${c==="/home.html"?'class="active"':""}>Home</a></li>
          <li><a href="/orders.html" ${c==="/orders.html"?'class="active"':""}>Orders</a></li>
          <li><a href="/profile.html" ${c==="/profile.html"?'class="active"':""}>Profile</a></li>
        </ul>

        <div class="nav-search-wrapper">
          <div class="product-autocomplete">
            <input class="nav-search" id="navSearchInput" placeholder="Search products..." autocomplete="off" />
            <div class="autocomplete-dropdown" id="searchAutocomplete"></div>
          </div>
        </div>

        <nav class="nav-actions">
          <a href="/cart.html" class="nav-cart-btn" title="Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </a>
          <div class="nav-user">
            <span class="nav-user-avatar">${a}</span>
            <span class="nav-user-email">${s}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm">${d()==="dark"?"Light":"Dark"}</button>
        </nav>
      </div>
    </header>`,document.getElementById("logoutBtn").addEventListener("click",async()=>{await w(),window.location.href="/login.html"});const l=document.getElementById("mobileMenuBtn"),e=document.getElementById("navLinks");l&&e&&l.addEventListener("click",()=>{e.classList.toggle("open")}),m(),h()}function m(){const t=document.getElementById("themeToggle");t&&t.addEventListener("click",()=>{const o=b();t.textContent=o==="dark"?"Light":"Dark"})}function y(t,o){let r;return(...s)=>{clearTimeout(r),r=setTimeout(()=>t(...s),o)}}async function L(){try{return((await k()).data||[]).filter(Boolean)}catch{return[]}}function E(t,o,r){if(!t.length){r.innerHTML='<div class="autocomplete-empty">No products found</div>';return}r.innerHTML=t.slice(0,8).map((s,a)=>`
    <div class="autocomplete-item" data-index="${a}" data-id="${s.productId}">
      <img src="${s.imageUrl||"/placeholder.svg"}" alt="${s.name||""}" onerror="this.src='/placeholder.svg'" />
      <div class="autocomplete-item-info">
        <div class="autocomplete-item-name">${s.name||""}</div>
        <div class="autocomplete-item-id">₹${s.price||0}</div>
      </div>
    </div>
  `).join("")}function u(t){t&&(window.location.href=`/product.html?id=${encodeURIComponent(t)}`)}function h(){const t=document.getElementById("navSearchInput"),o=document.getElementById("searchAutocomplete");if(!t||!o)return;const r=window.location.pathname==="/home.html";r?(t.value=new URLSearchParams(window.location.search).get("q")||"",t.addEventListener("input",()=>{const e=t.value.trim(),n=e?`/home.html?q=${encodeURIComponent(e)}`:"/home.html";window.history.replaceState(null,"",n),window.dispatchEvent(new CustomEvent("search",{detail:e}))})):t.addEventListener("keydown",e=>{if(e.key==="Enter"&&!o.classList.contains("open")){const n=t.value.trim();n&&(window.location.href=`/home.html?q=${encodeURIComponent(n)}`)}});let s=[],a=-1;L().then(e=>{s=e});const c=()=>{o.classList.remove("open"),a=-1},l=y(()=>{const e=t.value.trim().toLowerCase();if(!e||!s.length){c();return}const n=s.filter(i=>(i.name||"").toLowerCase().includes(e)||(i.category||"").toLowerCase().includes(e));if(!n.length){o.innerHTML='<div class="autocomplete-empty">No products found</div>',o.classList.add("open"),a=-1;return}E(n,t,o),a=-1,o.classList.add("open")},200);t.addEventListener("input",l),t.addEventListener("keydown",e=>{const n=o.querySelectorAll(".autocomplete-item");if(!o.classList.contains("open")||!n.length){if(e.key==="Enter"&&!r){const i=t.value.trim();i&&(window.location.href=`/home.html?q=${encodeURIComponent(i)}`)}return}if(e.key==="ArrowDown")e.preventDefault(),a=Math.min(a+1,n.length-1);else if(e.key==="ArrowUp")e.preventDefault(),a=Math.max(a-1,0);else if(e.key==="Enter"||e.key==="Tab"){if(a>=0&&n[a]){e.preventDefault();const i=n[a].dataset.id;u(i)}else if(e.key==="Enter"&&!r){const i=t.value.trim();i&&(window.location.href=`/home.html?q=${encodeURIComponent(i)}`)}return}else if(e.key==="Escape"){c(),t.blur();return}else return;n.forEach((i,p)=>{i.classList.toggle("highlighted",p===a)}),a>=0&&n[a]&&n[a].scrollIntoView({block:"nearest"})}),o.addEventListener("mousedown",e=>{const n=e.target.closest(".autocomplete-item");if(n){e.preventDefault();const i=n.dataset.id;u(i)}}),document.addEventListener("click",e=>{e.target.closest(".product-autocomplete")||c()})}export{$ as r};
