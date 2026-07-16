import{i as x,c as C,g as p,t as y,h as $,d as M}from"./theme-BXJ1IU17.js";import{g as I}from"./api-DtN6GyGU.js";x();async function U(n){const o=document.getElementById(n);if(!await C()){o.innerHTML=`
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
            <li class="mobile-search-row">
              <div class="product-autocomplete">
                <input class="nav-search" id="mobileNavSearchInput" placeholder="Search products..." autocomplete="off" />
                <div class="autocomplete-dropdown" id="mobileSearchAutocomplete"></div>
              </div>
            </li>
            <li><a href="/home.html">Home</a></li>
            <li><button id="mobileThemeToggle" class="btn btn-ghost btn-sm mobile-theme-btn">${p()==="dark"?"Light":"Dark"}</button></li>
            <li><a href="/login.html" class="btn btn-ghost btn-sm">Sign In</a></li>
            <li><a href="/signup.html" class="btn btn-primary btn-sm">Sign Up</a></li>
          </ul>

          <div class="nav-search-wrapper">
            <div class="product-autocomplete">
              <input class="nav-search" id="navSearchInput" placeholder="Search products..." autocomplete="off" />
              <div class="autocomplete-dropdown" id="searchAutocomplete"></div>
            </div>
          </div>

          <nav class="nav-actions">
            <button id="themeToggle" class="btn btn-ghost btn-sm">${p()==="dark"?"Light":"Dark"}</button>
            <a href="/login.html" class="btn btn-ghost btn-sm">Sign In</a>
            <a href="/signup.html" class="btn btn-primary btn-sm">Sign Up</a>
          </nav>
        </div>
      </header>`,w(),L(),E();const m=document.getElementById("navLinks"),u=()=>{m&&m.classList.toggle("open")},g=document.getElementById("mobileMenuBtn");g&&g.addEventListener("click",u);const k=o.querySelector(".header-inner");k&&g&&k.addEventListener("click",h=>{h.target.closest("#mobileMenuBtn, .mobile-menu-btn")&&u()});const f=document.getElementById("mobileThemeToggle");f&&f.addEventListener("click",()=>{const h=y();f.textContent=h==="dark"?"Light":"Dark";const b=document.getElementById("themeToggle");b&&(b.textContent=h==="dark"?"Light":"Dark")});return}let a="";try{a=(await $()).email||""}catch(m){console.error("Could not fetch user attributes:",m)}const s=a?a.charAt(0).toUpperCase():"?",c=window.location.pathname;o.innerHTML=`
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
          <li class="mobile-search-row">
            <div class="product-autocomplete">
              <input class="nav-search" id="mobileNavSearchInput" placeholder="Search products..." autocomplete="off" />
              <div class="autocomplete-dropdown" id="mobileSearchAutocomplete"></div>
            </div>
          </li>
          <li><a href="/home.html" ${c==="/home.html"?'class="active"':""}>Home</a></li>
          <li><a href="/orders.html" ${c==="/orders.html"?'class="active"':""}>Orders</a></li>
          <li><a href="/profile.html" ${c==="/profile.html"?'class="active"':""}>Profile</a></li>
          <li><button id="mobileThemeToggle" class="btn btn-ghost btn-sm mobile-theme-btn">${p()==="dark"?"Light":"Dark"}</button></li>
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
            <span class="nav-user-avatar">${s}</span>
            <span class="nav-user-email">${a}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm">${p()==="dark"?"Light":"Dark"}</button>
        </nav>
      </div>
    </header>`,document.getElementById("logoutBtn").addEventListener("click",async()=>{await M(),window.location.href="/login.html"});const d=document.getElementById("navLinks"),e=()=>{d&&d.classList.toggle("open")},t=document.getElementById("mobileMenuBtn");t&&t.addEventListener("click",e);const i=o.querySelector(".header-inner");i&&t&&i.addEventListener("click",m=>{m.target.closest("#mobileMenuBtn, .mobile-menu-btn")&&e()});const r=document.getElementById("mobileThemeToggle");r&&r.addEventListener("click",()=>{const m=y();r.textContent=m==="dark"?"Light":"Dark";const u=document.getElementById("themeToggle");u&&(u.textContent=m==="dark"?"Light":"Dark")}),w(),L(),E(),D()}function w(){const n=document.getElementById("themeToggle");n&&n.addEventListener("click",()=>{const o=y();n.textContent=o==="dark"?"Light":"Dark"})}function B(n,o){let l;return(...a)=>{clearTimeout(l),l=setTimeout(()=>n(...a),o)}}async function S(){try{return((await I()).data||[]).filter(Boolean)}catch{return[]}}function T(n,o,l){if(!n.length){l.innerHTML='<div class="autocomplete-empty">No products found</div>';return}l.innerHTML=n.slice(0,8).map((a,s)=>`
    <div class="autocomplete-item" data-index="${s}" data-id="${a.productId}">
      <img src="${a.imageUrl||"/placeholder.svg"}" alt="${a.name||""}" onerror="this.src='/placeholder.svg'" />
      <div class="autocomplete-item-info">
        <div class="autocomplete-item-name">${a.name||""}</div>
        <div class="autocomplete-item-id">₹${a.price||0}</div>
      </div>
    </div>
  `).join("")}function v(n){n&&(window.location.href=`/product.html?id=${encodeURIComponent(n)}`)}function D(){const n=document.getElementById("mobileNavSearchInput"),o=document.getElementById("mobileSearchAutocomplete");if(!n||!o)return;let l=[],a=-1;S().then(e=>{l=e});const s=()=>{o.classList.remove("open"),a=-1},c=()=>{const e=n.value.trim();e&&(s(),document.getElementById("mobileMenuBtn")?.click(),window.location.href=`/home.html?q=${encodeURIComponent(e)}`)},d=B(()=>{const e=n.value.trim().toLowerCase();if(!e||!l.length){s();return}const t=l.filter(i=>(i.name||"").toLowerCase().includes(e)||(i.category||"").toLowerCase().includes(e));if(!t.length){o.innerHTML='<div class="autocomplete-empty">No products found</div>',o.classList.add("open"),a=-1;return}T(t,n,o),a=-1,o.classList.add("open")},200);n.addEventListener("input",d),n.addEventListener("keydown",e=>{const t=o.querySelectorAll(".autocomplete-item");if(e.key==="Enter"){if(a>=0&&t[a]){e.preventDefault();const i=t[a].dataset.id;s(),document.getElementById("mobileMenuBtn")?.click(),v(i)}else c();return}if(!(!o.classList.contains("open")||!t.length)){if(e.key==="ArrowDown")e.preventDefault(),a=Math.min(a+1,t.length-1);else if(e.key==="ArrowUp")e.preventDefault(),a=Math.max(a-1,0);else if(e.key==="Escape"){s(),n.blur();return}else return;t.forEach((i,r)=>{i.classList.toggle("highlighted",r===a)}),a>=0&&t[a]&&t[a].scrollIntoView({block:"nearest"})}}),o.addEventListener("mousedown",e=>{const t=e.target.closest(".autocomplete-item");if(t){e.preventDefault();const i=t.dataset.id;s(),document.getElementById("mobileMenuBtn")?.click(),v(i)}}),document.addEventListener("click",e=>{e.target.closest("#mobileSearchAutocomplete, #mobileNavSearchInput")||s()})}function L(){const n=document.getElementById("navSearchInput"),o=document.getElementById("searchAutocomplete");if(!n||!o)return;const l=window.location.pathname==="/home.html";l?(n.value=new URLSearchParams(window.location.search).get("q")||"",n.addEventListener("input",()=>{const e=n.value.trim(),t=e?`/home.html?q=${encodeURIComponent(e)}`:"/home.html";window.history.replaceState(null,"",t),window.dispatchEvent(new CustomEvent("search",{detail:e}))})):n.addEventListener("keydown",e=>{if(e.key==="Enter"&&!o.classList.contains("open")){const t=n.value.trim();t&&(window.location.href=`/home.html?q=${encodeURIComponent(t)}`)}});let a=[],s=-1;S().then(e=>{a=e});const c=()=>{o.classList.remove("open"),s=-1},d=B(()=>{const e=n.value.trim().toLowerCase();if(!e||!a.length){c();return}const t=a.filter(i=>(i.name||"").toLowerCase().includes(e)||(i.category||"").toLowerCase().includes(e));if(!t.length){o.innerHTML='<div class="autocomplete-empty">No products found</div>',o.classList.add("open"),s=-1;return}T(t,n,o),s=-1,o.classList.add("open")},200);n.addEventListener("input",d),n.addEventListener("keydown",e=>{const t=o.querySelectorAll(".autocomplete-item");if(!o.classList.contains("open")||!t.length){if(e.key==="Enter"&&!l){const i=n.value.trim();i&&(window.location.href=`/home.html?q=${encodeURIComponent(i)}`)}return}if(e.key==="ArrowDown")e.preventDefault(),s=Math.min(s+1,t.length-1);else if(e.key==="ArrowUp")e.preventDefault(),s=Math.max(s-1,0);else if(e.key==="Enter"||e.key==="Tab"){if(s>=0&&t[s]){e.preventDefault();const i=t[s].dataset.id;v(i)}else if(e.key==="Enter"&&!l){const i=n.value.trim();i&&(window.location.href=`/home.html?q=${encodeURIComponent(i)}`)}return}else if(e.key==="Escape"){c(),n.blur();return}else return;t.forEach((i,r)=>{i.classList.toggle("highlighted",r===s)}),s>=0&&t[s]&&t[s].scrollIntoView({block:"nearest"})}),o.addEventListener("mousedown",e=>{const t=e.target.closest(".autocomplete-item");if(t){e.preventDefault();const i=t.dataset.id;v(i)}}),document.addEventListener("click",e=>{e.target.closest(".product-autocomplete")||c()})}async function E(){const n=document.getElementById("subNav");n&&n.remove();let o=[];try{const t=((await I()).data||[]).filter(Boolean),i=new Set;for(const r of t)r.category&&i.add(r.category);o=Array.from(i).sort()}catch{o=[]}const l=window.location.pathname==="/home.html",s=new URLSearchParams(window.location.search).get("category")||"";let c=`<a href="/home.html" class="sub-nav-link${s?"":" active"}">For You</a>`;for(const e of o){const t=encodeURIComponent(e),i=s===e?" active":"",r=l?`?category=${t}`:`/home.html?category=${t}`;c+=`<a href="${r}" class="sub-nav-link${i}">${e}</a>`}const d=document.createElement("nav");d.className="sub-nav",d.id="subNav",d.innerHTML=`<div class="sub-nav-inner">${c}</div>`,document.body.prepend(d)}export{U as r};
