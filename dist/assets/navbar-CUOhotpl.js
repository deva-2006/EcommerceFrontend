import{i as L,h as S,g as u,k as E,t as B,d as C}from"./theme-Bc7WlIsj.js";import{g as y}from"./api-Blkh-E6M.js";L();async function $(t){const o=document.getElementById(t);if(!await S()){o.innerHTML=`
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
            <button id="themeToggle" class="btn btn-ghost btn-sm" aria-label="Toggle Theme">${u()==="dark"?"Light":"Dark"}</button>
            <a href="/login.html" class="btn btn-ghost btn-sm">Sign In</a>
            <a href="/signup.html" class="btn btn-primary btn-sm">Sign Up</a>
          </nav>
        </div>
      </header>

      <div class="mobile-search-area">
        <div class="product-autocomplete">
          <input class="nav-search" id="mobileNavSearchInput" placeholder="Search products..." autocomplete="off" />
          <div class="autocomplete-dropdown" id="mobileSearchAutocomplete"></div>
        </div>
      </div>

      <nav class="mobile-bottom-nav">
        <a href="/home.html" class="mobile-bottom-nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span>Home</span>
        </a>
        <a href="/login.html" class="mobile-bottom-nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
          <span>Sign In</span>
        </a>
        <a href="/signup.html" class="mobile-bottom-nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
          <span>Sign Up</span>
        </a>
      </nav>
      <div class="site-credit">Deva S</div>`,h(),f(),b(),g();return}let a="";try{a=(await E()).email||""}catch(e){console.error("Could not fetch user attributes:",e)}const i=a?a.charAt(0).toUpperCase():"?",l=window.location.pathname;if(l.includes("/admin/")){o.innerHTML=`
    <header class="header admin-header">
      <div class="header-inner">
        <div style="display:flex; align-items:center; gap:12px;">
          <a href="/admin/dashboard.html" class="nav-brand">
            <span class="nav-brand-icon" style="background:var(--purple);">A</span>
            ShopVibe Admin
          </a>
        </div>
        <nav class="nav-actions">
          <a href="/home.html" class="btn btn-outline btn-sm admin-desktop-only">&larr; Back to Store</a>
          <div class="nav-user">
            <span class="nav-user-avatar" id="mobileProfileTrigger" style="background:var(--purple); color:white; cursor:pointer;" title="Account menu">${i}</span>
            <span class="nav-user-email admin-desktop-only">${a}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm admin-desktop-only">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm admin-desktop-only" aria-label="Toggle Theme">${u()==="dark"?"Light":"Dark"}</button>
        </nav>
      </div>
    </header>

    <div class="mobile-profile-dropdown" id="mobileProfileDropdown">
      <a href="/home.html" class="mobile-profile-dropdown-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        Back to Store
      </a>
      <button id="mobileThemeBtn" class="mobile-profile-dropdown-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
        Toggle Theme
      </button>
      <button id="mobileLogoutBtn" class="mobile-profile-dropdown-item" style="color:var(--danger);">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        Sign Out
      </button>
    </div>
    <div class="site-credit">Deva S</div>`,h(),p(),v();return}o.innerHTML=`
    <header class="header">
      <div class="header-inner">
        <a href="/home.html" class="nav-brand">
          <span class="nav-brand-icon">S</span>
          ShopVibe
        </a>

        <ul class="nav-links">
          <li><a href="/home.html" ${l==="/home.html"?'class="active"':""}>Home</a></li>
          <li><a href="/orders.html" ${l==="/orders.html"?'class="active"':""}>Orders</a></li>
          <li><a href="/profile.html" ${l==="/profile.html"?'class="active"':""}>Profile</a></li>
        </ul>

        <div class="nav-search-wrapper">
          <div class="product-autocomplete">
            <input class="nav-search" id="navSearchInput" placeholder="Search products..." autocomplete="off" />
            <div class="autocomplete-dropdown" id="searchAutocomplete"></div>
          </div>
        </div>

        <nav class="nav-actions">
          <a href="/cart.html" class="nav-cart-btn" title="Cart" aria-label="Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <span class="nav-cart-badge" id="cartBadge" style="display:none;">0</span>
          </a>
          <div class="nav-user">
            <span class="nav-user-avatar" id="mobileProfileTrigger">${i}</span>
            <span class="nav-user-email">${a}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm" aria-label="Toggle Theme">${u()==="dark"?"Light":"Dark"}</button>
        </nav>
      </div>
    </header>

    <div class="mobile-profile-dropdown" id="mobileProfileDropdown">
      <a href="/profile.html" class="mobile-profile-dropdown-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        Profile
      </a>
      <button id="mobileLogoutBtn" class="mobile-profile-dropdown-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        Sign Out
      </button>
    </div>

    <div class="mobile-search-area">
      <div class="product-autocomplete">
        <input class="nav-search" id="mobileNavSearchInput" placeholder="Search products..." autocomplete="off" />
        <div class="autocomplete-dropdown" id="mobileSearchAutocomplete"></div>
      </div>
    </div>

    <nav class="mobile-bottom-nav">
      <a href="/home.html" class="mobile-bottom-nav-item${l==="/home.html"?" active":""}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        <span>Home</span>
      </a>
      <a href="/orders.html" class="mobile-bottom-nav-item${l==="/orders.html"?" active":""}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <span>Orders</span>
      </a>
      <a href="/cart.html" class="mobile-bottom-nav-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        <span>Cart</span>
      </a>
    </nav>
    <div class="site-credit">Deva S</div>`,h(),p(),v(),f(),b(),g()}function p(){const t=async()=>{await C(),window.location.href="/login.html"};document.getElementById("logoutBtn")?.addEventListener("click",t),document.getElementById("mobileLogoutBtn")?.addEventListener("click",t)}function h(){const t=()=>{const o=B(),r=document.getElementById("themeToggle");r&&(r.textContent=o==="dark"?"Light":"Dark")};document.getElementById("themeToggle")?.addEventListener("click",t),document.getElementById("mobileThemeBtn")?.addEventListener("click",t)}function v(){const t=document.getElementById("mobileProfileTrigger"),o=document.getElementById("mobileProfileDropdown");t&&o&&(t.addEventListener("click",r=>{r.stopPropagation(),o.classList.toggle("open")}),document.addEventListener("click",r=>{!o.contains(r.target)&&!t.contains(r.target)&&o.classList.remove("open")}))}function w(t,o){let r;return(...a)=>{clearTimeout(r),r=setTimeout(()=>t(...a),o)}}async function k(){try{return((await y()).data||[]).filter(Boolean)}catch{return[]}}function x(t,o,r){if(!t.length){r.innerHTML='<div class="autocomplete-empty">No products found</div>';return}r.innerHTML=t.slice(0,8).map((a,i)=>`
    <div class="autocomplete-item" data-index="${i}" data-id="${a.productId}">
      <img src="${a.imageUrl||"/placeholder.svg"}" alt="${a.name||""}" onerror="this.src='/placeholder.svg'" />
      <div class="autocomplete-item-info">
        <div class="autocomplete-item-name">${a.name||""}</div>
        <div class="autocomplete-item-id">₹${a.price||0}</div>
      </div>
    </div>
  `).join("")}function m(t){t&&(window.location.href=`/product.html?id=${encodeURIComponent(t)}`)}function g(){const t=document.getElementById("mobileNavSearchInput"),o=document.getElementById("mobileSearchAutocomplete");if(!t||!o)return;let r=[],a=-1;k().then(e=>{r=e});const i=()=>{o.classList.remove("open"),a=-1},l=()=>{const e=t.value.trim();e&&(i(),window.location.href=`/home.html?q=${encodeURIComponent(e)}`)},c=w(()=>{const e=t.value.trim().toLowerCase();if(!e||!r.length){i();return}const n=r.filter(s=>(s.name||"").toLowerCase().includes(e)||(s.category||"").toLowerCase().includes(e));if(!n.length){o.innerHTML='<div class="autocomplete-empty">No products found</div>',o.classList.add("open"),a=-1;return}x(n,t,o),a=-1,o.classList.add("open")},200);t.addEventListener("input",c),t.addEventListener("keydown",e=>{const n=o.querySelectorAll(".autocomplete-item");if(e.key==="Enter"){if(a>=0&&n[a]){e.preventDefault();const s=n[a].dataset.id;i(),m(s)}else l();return}if(!(!o.classList.contains("open")||!n.length)){if(e.key==="ArrowDown")e.preventDefault(),a=Math.min(a+1,n.length-1);else if(e.key==="ArrowUp")e.preventDefault(),a=Math.max(a-1,0);else if(e.key==="Escape"){i(),t.blur();return}else return;n.forEach((s,d)=>{s.classList.toggle("highlighted",d===a)}),a>=0&&n[a]&&n[a].scrollIntoView({block:"nearest"})}}),o.addEventListener("mousedown",e=>{const n=e.target.closest(".autocomplete-item");if(n){e.preventDefault();const s=n.dataset.id;i(),m(s)}}),document.addEventListener("click",e=>{e.target.closest("#mobileSearchAutocomplete, #mobileNavSearchInput")||i()})}function f(){const t=document.getElementById("navSearchInput"),o=document.getElementById("searchAutocomplete");if(!t||!o)return;const r=window.location.pathname==="/home.html";r?(t.value=new URLSearchParams(window.location.search).get("q")||"",t.addEventListener("input",()=>{const e=t.value.trim(),n=e?`/home.html?q=${encodeURIComponent(e)}`:"/home.html";window.history.replaceState(null,"",n),window.dispatchEvent(new CustomEvent("search",{detail:e}))})):t.addEventListener("keydown",e=>{if(e.key==="Enter"&&!o.classList.contains("open")){const n=t.value.trim();n&&(window.location.href=`/home.html?q=${encodeURIComponent(n)}`)}});let a=[],i=-1;k().then(e=>{a=e});const l=()=>{o.classList.remove("open"),i=-1},c=w(()=>{const e=t.value.trim().toLowerCase();if(!e||!a.length){l();return}const n=a.filter(s=>(s.name||"").toLowerCase().includes(e)||(s.category||"").toLowerCase().includes(e));if(!n.length){o.innerHTML='<div class="autocomplete-empty">No products found</div>',o.classList.add("open"),i=-1;return}x(n,t,o),i=-1,o.classList.add("open")},200);t.addEventListener("input",c),t.addEventListener("keydown",e=>{const n=o.querySelectorAll(".autocomplete-item");if(!o.classList.contains("open")||!n.length){if(e.key==="Enter"&&!r){const s=t.value.trim();s&&(window.location.href=`/home.html?q=${encodeURIComponent(s)}`)}return}if(e.key==="ArrowDown")e.preventDefault(),i=Math.min(i+1,n.length-1);else if(e.key==="ArrowUp")e.preventDefault(),i=Math.max(i-1,0);else if(e.key==="Enter"||e.key==="Tab"){if(i>=0&&n[i]){e.preventDefault();const s=n[i].dataset.id;m(s)}else if(e.key==="Enter"&&!r){const s=t.value.trim();s&&(window.location.href=`/home.html?q=${encodeURIComponent(s)}`)}return}else if(e.key==="Escape"){l(),t.blur();return}else return;n.forEach((s,d)=>{s.classList.toggle("highlighted",d===i)}),i>=0&&n[i]&&n[i].scrollIntoView({block:"nearest"})}),o.addEventListener("mousedown",e=>{const n=e.target.closest(".autocomplete-item");if(n){e.preventDefault();const s=n.dataset.id;m(s)}}),document.addEventListener("click",e=>{e.target.closest(".product-autocomplete")||l()})}async function b(){const t=document.getElementById("subNav");t&&t.remove();let o=[];try{const n=((await y()).data||[]).filter(Boolean),s=new Set;for(const d of n)d.category&&s.add(d.category);o=Array.from(s).sort()}catch{o=[]}const r=window.location.pathname==="/home.html",i=new URLSearchParams(window.location.search).get("category")||"";let l=`<a href="/home.html" class="sub-nav-link${i?"":" active"}">For You</a>`;for(const e of o){const n=encodeURIComponent(e),s=i===e?" active":"",d=r?`?category=${n}`:`/home.html?category=${n}`;l+=`<a href="${d}" class="sub-nav-link${s}">${e}</a>`}const c=document.createElement("nav");c.className="sub-nav",c.id="subNav",c.innerHTML=`<div class="sub-nav-inner">${l}</div>`,document.body.prepend(c)}function M(t){const o=document.getElementById("cartBadge");o&&(t>0?(o.textContent=t,o.style.display="flex"):o.style.display="none")}export{$ as r,M as u};
