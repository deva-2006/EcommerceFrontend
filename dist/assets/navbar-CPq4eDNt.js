import{i as L,h as E,g as h,k as S,d as u,t as x}from"./theme-fXopvvLg.js";import{g as w}from"./api-BrmJk7Kx.js";L();async function B(t){const n=document.getElementById(t);if(!await E()){n.innerHTML=`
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
      <div class="site-credit">Deva S</div>`,p(),f(),g(),v();return}let i="";try{i=(await S()).email||""}catch(a){console.error("Could not fetch user attributes:",a)}const s=i?i.charAt(0).toUpperCase():"?",l=window.location.pathname;n.innerHTML=`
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
          <a href="/cart.html" class="nav-cart-btn" title="Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <span class="nav-cart-badge" id="cartBadge" style="display:none;">0</span>
          </a>
          <div class="nav-user">
            <span class="nav-user-avatar" id="mobileProfileTrigger">${s}</span>
            <span class="nav-user-email">${i}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm">${h()==="dark"?"Light":"Dark"}</button>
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
    <div class="site-credit">Deva S</div>`,document.getElementById("logoutBtn").addEventListener("click",async()=>{await u(),window.location.href="/login.html"});const c=document.getElementById("mobileLogoutBtn");c&&c.addEventListener("click",async()=>{await u(),window.location.href="/login.html"});const e=document.getElementById("mobileProfileTrigger"),o=document.getElementById("mobileProfileDropdown");e&&o&&(e.addEventListener("click",a=>{a.stopPropagation(),o.classList.toggle("open")}),document.addEventListener("click",a=>{!o.contains(a.target)&&!e.contains(a.target)&&o.classList.remove("open")})),p(),f(),g(),v()}function p(){const t=document.getElementById("themeToggle");t&&t.addEventListener("click",()=>{const n=x();t.textContent=n==="dark"?"Light":"Dark"})}function b(t,n){let r;return(...i)=>{clearTimeout(r),r=setTimeout(()=>t(...i),n)}}async function y(){try{return((await w()).data||[]).filter(Boolean)}catch{return[]}}function k(t,n,r){if(!t.length){r.innerHTML='<div class="autocomplete-empty">No products found</div>';return}r.innerHTML=t.slice(0,8).map((i,s)=>`
    <div class="autocomplete-item" data-index="${s}" data-id="${i.productId}">
      <img src="${i.imageUrl||"/placeholder.svg"}" alt="${i.name||""}" onerror="this.src='/placeholder.svg'" />
      <div class="autocomplete-item-info">
        <div class="autocomplete-item-name">${i.name||""}</div>
        <div class="autocomplete-item-id">₹${i.price||0}</div>
      </div>
    </div>
  `).join("")}function m(t){t&&(window.location.href=`/product.html?id=${encodeURIComponent(t)}`)}function v(){const t=document.getElementById("mobileNavSearchInput"),n=document.getElementById("mobileSearchAutocomplete");if(!t||!n)return;let r=[],i=-1;y().then(e=>{r=e});const s=()=>{n.classList.remove("open"),i=-1},l=()=>{const e=t.value.trim();e&&(s(),window.location.href=`/home.html?q=${encodeURIComponent(e)}`)},c=b(()=>{const e=t.value.trim().toLowerCase();if(!e||!r.length){s();return}const o=r.filter(a=>(a.name||"").toLowerCase().includes(e)||(a.category||"").toLowerCase().includes(e));if(!o.length){n.innerHTML='<div class="autocomplete-empty">No products found</div>',n.classList.add("open"),i=-1;return}k(o,t,n),i=-1,n.classList.add("open")},200);t.addEventListener("input",c),t.addEventListener("keydown",e=>{const o=n.querySelectorAll(".autocomplete-item");if(e.key==="Enter"){if(i>=0&&o[i]){e.preventDefault();const a=o[i].dataset.id;s(),m(a)}else l();return}if(!(!n.classList.contains("open")||!o.length)){if(e.key==="ArrowDown")e.preventDefault(),i=Math.min(i+1,o.length-1);else if(e.key==="ArrowUp")e.preventDefault(),i=Math.max(i-1,0);else if(e.key==="Escape"){s(),t.blur();return}else return;o.forEach((a,d)=>{a.classList.toggle("highlighted",d===i)}),i>=0&&o[i]&&o[i].scrollIntoView({block:"nearest"})}}),n.addEventListener("mousedown",e=>{const o=e.target.closest(".autocomplete-item");if(o){e.preventDefault();const a=o.dataset.id;s(),m(a)}}),document.addEventListener("click",e=>{e.target.closest("#mobileSearchAutocomplete, #mobileNavSearchInput")||s()})}function f(){const t=document.getElementById("navSearchInput"),n=document.getElementById("searchAutocomplete");if(!t||!n)return;const r=window.location.pathname==="/home.html";r?(t.value=new URLSearchParams(window.location.search).get("q")||"",t.addEventListener("input",()=>{const e=t.value.trim(),o=e?`/home.html?q=${encodeURIComponent(e)}`:"/home.html";window.history.replaceState(null,"",o),window.dispatchEvent(new CustomEvent("search",{detail:e}))})):t.addEventListener("keydown",e=>{if(e.key==="Enter"&&!n.classList.contains("open")){const o=t.value.trim();o&&(window.location.href=`/home.html?q=${encodeURIComponent(o)}`)}});let i=[],s=-1;y().then(e=>{i=e});const l=()=>{n.classList.remove("open"),s=-1},c=b(()=>{const e=t.value.trim().toLowerCase();if(!e||!i.length){l();return}const o=i.filter(a=>(a.name||"").toLowerCase().includes(e)||(a.category||"").toLowerCase().includes(e));if(!o.length){n.innerHTML='<div class="autocomplete-empty">No products found</div>',n.classList.add("open"),s=-1;return}k(o,t,n),s=-1,n.classList.add("open")},200);t.addEventListener("input",c),t.addEventListener("keydown",e=>{const o=n.querySelectorAll(".autocomplete-item");if(!n.classList.contains("open")||!o.length){if(e.key==="Enter"&&!r){const a=t.value.trim();a&&(window.location.href=`/home.html?q=${encodeURIComponent(a)}`)}return}if(e.key==="ArrowDown")e.preventDefault(),s=Math.min(s+1,o.length-1);else if(e.key==="ArrowUp")e.preventDefault(),s=Math.max(s-1,0);else if(e.key==="Enter"||e.key==="Tab"){if(s>=0&&o[s]){e.preventDefault();const a=o[s].dataset.id;m(a)}else if(e.key==="Enter"&&!r){const a=t.value.trim();a&&(window.location.href=`/home.html?q=${encodeURIComponent(a)}`)}return}else if(e.key==="Escape"){l(),t.blur();return}else return;o.forEach((a,d)=>{a.classList.toggle("highlighted",d===s)}),s>=0&&o[s]&&o[s].scrollIntoView({block:"nearest"})}),n.addEventListener("mousedown",e=>{const o=e.target.closest(".autocomplete-item");if(o){e.preventDefault();const a=o.dataset.id;m(a)}}),document.addEventListener("click",e=>{e.target.closest(".product-autocomplete")||l()})}async function g(){const t=document.getElementById("subNav");t&&t.remove();let n=[];try{const o=((await w()).data||[]).filter(Boolean),a=new Set;for(const d of o)d.category&&a.add(d.category);n=Array.from(a).sort()}catch{n=[]}const r=window.location.pathname==="/home.html",s=new URLSearchParams(window.location.search).get("category")||"";let l=`<a href="/home.html" class="sub-nav-link${s?"":" active"}">For You</a>`;for(const e of n){const o=encodeURIComponent(e),a=s===e?" active":"",d=r?`?category=${o}`:`/home.html?category=${o}`;l+=`<a href="${d}" class="sub-nav-link${a}">${e}</a>`}const c=document.createElement("nav");c.className="sub-nav",c.id="subNav",c.innerHTML=`<div class="sub-nav-inner">${l}</div>`,document.body.prepend(c)}function $(t){const n=document.getElementById("cartBadge");n&&(t>0?(n.textContent=t,n.style.display="flex"):n.style.display="none")}export{B as r,$ as u};
