import{i as L,h as S,g as h,k as E,d as p,t as x}from"./theme-Bc7WlIsj.js";import{g as b}from"./api-Blkh-E6M.js";L();async function B(t){const n=document.getElementById(t);if(!await S()){n.innerHTML=`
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
            <button id="themeToggle" class="btn btn-ghost btn-sm" aria-label="Toggle Theme">${h()==="dark"?"Light":"Dark"}</button>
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
      <div class="site-credit">Deva S</div>`,u(),g(),f(),v();return}let a="";try{a=(await E()).email||""}catch(l){console.error("Could not fetch user attributes:",l)}const i=a?a.charAt(0).toUpperCase():"?",c=window.location.pathname;if(c.includes("/admin/")){n.innerHTML=`
    <header class="header admin-header">
      <div class="header-inner">
        <div style="display:flex; align-items:center; gap:12px;">
          <a href="/admin/dashboard.html" class="nav-brand">
            <span class="nav-brand-icon" style="background:var(--purple);">A</span>
            ShopVibe Admin
          </a>
        </div>
        <nav class="nav-actions">
          <a href="/home.html" class="btn btn-outline btn-sm">&larr; Back to Store</a>
          <div class="nav-user">
            <span class="nav-user-avatar" style="background:var(--purple); color:white;">${i}</span>
            <span class="nav-user-email">${a}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm" aria-label="Toggle Theme">${h()==="dark"?"Light":"Dark"}</button>
        </nav>
      </div>
    </header>
    <div class="site-credit">Deva S</div>`,u(),wireLogout();return}n.innerHTML=`
    <header class="header">
      <div class="header-inner">
        <a href="/home.html" class="nav-brand">
          <span class="nav-brand-icon">S</span>
          ShopVibe
        </a>

        <ul class="nav-links">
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
          <a href="/cart.html" class="nav-cart-btn" title="Cart" aria-label="Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <span class="nav-cart-badge" id="cartBadge" style="display:none;">0</span>
          </a>
          <div class="nav-user">
            <span class="nav-user-avatar" id="mobileProfileTrigger">${i}</span>
            <span class="nav-user-email">${a}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm" aria-label="Toggle Theme">${h()==="dark"?"Light":"Dark"}</button>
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
      <a href="/home.html" class="mobile-bottom-nav-item${c==="/home.html"?" active":""}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
        <span>Home</span>
      </a>
      <a href="/orders.html" class="mobile-bottom-nav-item${c==="/orders.html"?" active":""}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <span>Orders</span>
      </a>
      <a href="/cart.html" class="mobile-bottom-nav-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
        <span>Cart</span>
      </a>
    </nav>
    <div class="site-credit">Deva S</div>`,document.getElementById("logoutBtn").addEventListener("click",async()=>{await p(),window.location.href="/login.html"});const e=document.getElementById("mobileLogoutBtn");e&&e.addEventListener("click",async()=>{await p(),window.location.href="/login.html"});const o=document.getElementById("mobileProfileTrigger"),s=document.getElementById("mobileProfileDropdown");o&&s&&(o.addEventListener("click",l=>{l.stopPropagation(),s.classList.toggle("open")}),document.addEventListener("click",l=>{!s.contains(l.target)&&!o.contains(l.target)&&s.classList.remove("open")})),u(),g(),f(),v()}function u(){const t=document.getElementById("themeToggle");t&&t.addEventListener("click",()=>{const n=x();t.textContent=n==="dark"?"Light":"Dark"})}function w(t,n){let r;return(...a)=>{clearTimeout(r),r=setTimeout(()=>t(...a),n)}}async function y(){try{return((await b()).data||[]).filter(Boolean)}catch{return[]}}function k(t,n,r){if(!t.length){r.innerHTML='<div class="autocomplete-empty">No products found</div>';return}r.innerHTML=t.slice(0,8).map((a,i)=>`
    <div class="autocomplete-item" data-index="${i}" data-id="${a.productId}">
      <img src="${a.imageUrl||"/placeholder.svg"}" alt="${a.name||""}" onerror="this.src='/placeholder.svg'" />
      <div class="autocomplete-item-info">
        <div class="autocomplete-item-name">${a.name||""}</div>
        <div class="autocomplete-item-id">₹${a.price||0}</div>
      </div>
    </div>
  `).join("")}function m(t){t&&(window.location.href=`/product.html?id=${encodeURIComponent(t)}`)}function v(){const t=document.getElementById("mobileNavSearchInput"),n=document.getElementById("mobileSearchAutocomplete");if(!t||!n)return;let r=[],a=-1;y().then(e=>{r=e});const i=()=>{n.classList.remove("open"),a=-1},c=()=>{const e=t.value.trim();e&&(i(),window.location.href=`/home.html?q=${encodeURIComponent(e)}`)},d=w(()=>{const e=t.value.trim().toLowerCase();if(!e||!r.length){i();return}const o=r.filter(s=>(s.name||"").toLowerCase().includes(e)||(s.category||"").toLowerCase().includes(e));if(!o.length){n.innerHTML='<div class="autocomplete-empty">No products found</div>',n.classList.add("open"),a=-1;return}k(o,t,n),a=-1,n.classList.add("open")},200);t.addEventListener("input",d),t.addEventListener("keydown",e=>{const o=n.querySelectorAll(".autocomplete-item");if(e.key==="Enter"){if(a>=0&&o[a]){e.preventDefault();const s=o[a].dataset.id;i(),m(s)}else c();return}if(!(!n.classList.contains("open")||!o.length)){if(e.key==="ArrowDown")e.preventDefault(),a=Math.min(a+1,o.length-1);else if(e.key==="ArrowUp")e.preventDefault(),a=Math.max(a-1,0);else if(e.key==="Escape"){i(),t.blur();return}else return;o.forEach((s,l)=>{s.classList.toggle("highlighted",l===a)}),a>=0&&o[a]&&o[a].scrollIntoView({block:"nearest"})}}),n.addEventListener("mousedown",e=>{const o=e.target.closest(".autocomplete-item");if(o){e.preventDefault();const s=o.dataset.id;i(),m(s)}}),document.addEventListener("click",e=>{e.target.closest("#mobileSearchAutocomplete, #mobileNavSearchInput")||i()})}function g(){const t=document.getElementById("navSearchInput"),n=document.getElementById("searchAutocomplete");if(!t||!n)return;const r=window.location.pathname==="/home.html";r?(t.value=new URLSearchParams(window.location.search).get("q")||"",t.addEventListener("input",()=>{const e=t.value.trim(),o=e?`/home.html?q=${encodeURIComponent(e)}`:"/home.html";window.history.replaceState(null,"",o),window.dispatchEvent(new CustomEvent("search",{detail:e}))})):t.addEventListener("keydown",e=>{if(e.key==="Enter"&&!n.classList.contains("open")){const o=t.value.trim();o&&(window.location.href=`/home.html?q=${encodeURIComponent(o)}`)}});let a=[],i=-1;y().then(e=>{a=e});const c=()=>{n.classList.remove("open"),i=-1},d=w(()=>{const e=t.value.trim().toLowerCase();if(!e||!a.length){c();return}const o=a.filter(s=>(s.name||"").toLowerCase().includes(e)||(s.category||"").toLowerCase().includes(e));if(!o.length){n.innerHTML='<div class="autocomplete-empty">No products found</div>',n.classList.add("open"),i=-1;return}k(o,t,n),i=-1,n.classList.add("open")},200);t.addEventListener("input",d),t.addEventListener("keydown",e=>{const o=n.querySelectorAll(".autocomplete-item");if(!n.classList.contains("open")||!o.length){if(e.key==="Enter"&&!r){const s=t.value.trim();s&&(window.location.href=`/home.html?q=${encodeURIComponent(s)}`)}return}if(e.key==="ArrowDown")e.preventDefault(),i=Math.min(i+1,o.length-1);else if(e.key==="ArrowUp")e.preventDefault(),i=Math.max(i-1,0);else if(e.key==="Enter"||e.key==="Tab"){if(i>=0&&o[i]){e.preventDefault();const s=o[i].dataset.id;m(s)}else if(e.key==="Enter"&&!r){const s=t.value.trim();s&&(window.location.href=`/home.html?q=${encodeURIComponent(s)}`)}return}else if(e.key==="Escape"){c(),t.blur();return}else return;o.forEach((s,l)=>{s.classList.toggle("highlighted",l===i)}),i>=0&&o[i]&&o[i].scrollIntoView({block:"nearest"})}),n.addEventListener("mousedown",e=>{const o=e.target.closest(".autocomplete-item");if(o){e.preventDefault();const s=o.dataset.id;m(s)}}),document.addEventListener("click",e=>{e.target.closest(".product-autocomplete")||c()})}async function f(){const t=document.getElementById("subNav");t&&t.remove();let n=[];try{const o=((await b()).data||[]).filter(Boolean),s=new Set;for(const l of o)l.category&&s.add(l.category);n=Array.from(s).sort()}catch{n=[]}const r=window.location.pathname==="/home.html",i=new URLSearchParams(window.location.search).get("category")||"";let c=`<a href="/home.html" class="sub-nav-link${i?"":" active"}">For You</a>`;for(const e of n){const o=encodeURIComponent(e),s=i===e?" active":"",l=r?`?category=${o}`:`/home.html?category=${o}`;c+=`<a href="${l}" class="sub-nav-link${s}">${e}</a>`}const d=document.createElement("nav");d.className="sub-nav",d.id="subNav",d.innerHTML=`<div class="sub-nav-inner">${c}</div>`,document.body.prepend(d)}function T(t){const n=document.getElementById("cartBadge");n&&(t>0?(n.textContent=t,n.style.display="flex"):n.style.display="none")}export{B as r,T as u};
