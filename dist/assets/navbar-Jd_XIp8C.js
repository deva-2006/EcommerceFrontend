import{i as I,c as B,g as m,t as p,h as S,d as T}from"./theme-CNesWBlK.js";import{g as y}from"./api--UuVRaDx.js";I();async function D(n){const a=document.getElementById(n);if(!await B()){a.innerHTML=`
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
            <li><button id="mobileThemeToggle" class="btn btn-ghost btn-sm mobile-theme-btn">${m()==="dark"?"Light":"Dark"}</button></li>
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
            <button id="themeToggle" class="btn btn-ghost btn-sm">${m()==="dark"?"Light":"Dark"}</button>
            <a href="/login.html" class="btn btn-ghost btn-sm">Sign In</a>
            <a href="/signup.html" class="btn btn-primary btn-sm">Sign Up</a>
          </nav>
        </div>
      </header>`,f(),b(),w();const o=document.getElementById("mobileMenuBtn"),c=document.getElementById("navLinks");o&&c&&o.addEventListener("click",()=>{c.classList.toggle("open")});const h=document.getElementById("mobileThemeToggle");h&&h.addEventListener("click",()=>{const v=p();h.textContent=v==="dark"?"Light":"Dark";const g=document.getElementById("themeToggle");g&&(g.textContent=v==="dark"?"Light":"Dark")});return}let i="";try{i=(await S()).email||""}catch(o){console.error("Could not fetch user attributes:",o)}const s=i?i.charAt(0).toUpperCase():"?",r=window.location.pathname;a.innerHTML=`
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
          <li><a href="/home.html" ${r==="/home.html"?'class="active"':""}>Home</a></li>
          <li><a href="/orders.html" ${r==="/orders.html"?'class="active"':""}>Orders</a></li>
          <li><a href="/profile.html" ${r==="/profile.html"?'class="active"':""}>Profile</a></li>
          <li><button id="mobileThemeToggle" class="btn btn-ghost btn-sm mobile-theme-btn">${m()==="dark"?"Light":"Dark"}</button></li>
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
            <span class="nav-user-email">${i}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm">${m()==="dark"?"Light":"Dark"}</button>
        </nav>
      </div>
    </header>`,document.getElementById("logoutBtn").addEventListener("click",async()=>{await T(),window.location.href="/login.html"});const d=document.getElementById("mobileMenuBtn"),e=document.getElementById("navLinks");d&&e&&d.addEventListener("click",()=>{e.classList.toggle("open")});const t=document.getElementById("mobileThemeToggle");t&&t.addEventListener("click",()=>{const o=p();t.textContent=o==="dark"?"Light":"Dark";const c=document.getElementById("themeToggle");c&&(c.textContent=o==="dark"?"Light":"Dark")}),f(),b(),w(),x()}function f(){const n=document.getElementById("themeToggle");n&&n.addEventListener("click",()=>{const a=p();n.textContent=a==="dark"?"Light":"Dark"})}function k(n,a){let l;return(...i)=>{clearTimeout(l),l=setTimeout(()=>n(...i),a)}}async function L(){try{return((await y()).data||[]).filter(Boolean)}catch{return[]}}function E(n,a,l){if(!n.length){l.innerHTML='<div class="autocomplete-empty">No products found</div>';return}l.innerHTML=n.slice(0,8).map((i,s)=>`
    <div class="autocomplete-item" data-index="${s}" data-id="${i.productId}">
      <img src="${i.imageUrl||"/placeholder.svg"}" alt="${i.name||""}" onerror="this.src='/placeholder.svg'" />
      <div class="autocomplete-item-info">
        <div class="autocomplete-item-name">${i.name||""}</div>
        <div class="autocomplete-item-id">₹${i.price||0}</div>
      </div>
    </div>
  `).join("")}function u(n){n&&(window.location.href=`/product.html?id=${encodeURIComponent(n)}`)}function x(){const n=document.getElementById("mobileNavSearchInput"),a=document.getElementById("mobileSearchAutocomplete");if(!n||!a)return;let l=[],i=-1;L().then(e=>{l=e});const s=()=>{a.classList.remove("open"),i=-1},r=()=>{const e=n.value.trim();e&&(s(),document.getElementById("mobileMenuBtn")?.click(),window.location.href=`/home.html?q=${encodeURIComponent(e)}`)},d=k(()=>{const e=n.value.trim().toLowerCase();if(!e||!l.length){s();return}const t=l.filter(o=>(o.name||"").toLowerCase().includes(e)||(o.category||"").toLowerCase().includes(e));if(!t.length){a.innerHTML='<div class="autocomplete-empty">No products found</div>',a.classList.add("open"),i=-1;return}E(t,n,a),i=-1,a.classList.add("open")},200);n.addEventListener("input",d),n.addEventListener("keydown",e=>{const t=a.querySelectorAll(".autocomplete-item");if(e.key==="Enter"){if(i>=0&&t[i]){e.preventDefault();const o=t[i].dataset.id;s(),document.getElementById("mobileMenuBtn")?.click(),u(o)}else r();return}if(!(!a.classList.contains("open")||!t.length)){if(e.key==="ArrowDown")e.preventDefault(),i=Math.min(i+1,t.length-1);else if(e.key==="ArrowUp")e.preventDefault(),i=Math.max(i-1,0);else if(e.key==="Escape"){s(),n.blur();return}else return;t.forEach((o,c)=>{o.classList.toggle("highlighted",c===i)}),i>=0&&t[i]&&t[i].scrollIntoView({block:"nearest"})}}),a.addEventListener("mousedown",e=>{const t=e.target.closest(".autocomplete-item");if(t){e.preventDefault();const o=t.dataset.id;s(),document.getElementById("mobileMenuBtn")?.click(),u(o)}}),document.addEventListener("click",e=>{e.target.closest("#mobileSearchAutocomplete, #mobileNavSearchInput")||s()})}function b(){const n=document.getElementById("navSearchInput"),a=document.getElementById("searchAutocomplete");if(!n||!a)return;const l=window.location.pathname==="/home.html";l?(n.value=new URLSearchParams(window.location.search).get("q")||"",n.addEventListener("input",()=>{const e=n.value.trim(),t=e?`/home.html?q=${encodeURIComponent(e)}`:"/home.html";window.history.replaceState(null,"",t),window.dispatchEvent(new CustomEvent("search",{detail:e}))})):n.addEventListener("keydown",e=>{if(e.key==="Enter"&&!a.classList.contains("open")){const t=n.value.trim();t&&(window.location.href=`/home.html?q=${encodeURIComponent(t)}`)}});let i=[],s=-1;L().then(e=>{i=e});const r=()=>{a.classList.remove("open"),s=-1},d=k(()=>{const e=n.value.trim().toLowerCase();if(!e||!i.length){r();return}const t=i.filter(o=>(o.name||"").toLowerCase().includes(e)||(o.category||"").toLowerCase().includes(e));if(!t.length){a.innerHTML='<div class="autocomplete-empty">No products found</div>',a.classList.add("open"),s=-1;return}E(t,n,a),s=-1,a.classList.add("open")},200);n.addEventListener("input",d),n.addEventListener("keydown",e=>{const t=a.querySelectorAll(".autocomplete-item");if(!a.classList.contains("open")||!t.length){if(e.key==="Enter"&&!l){const o=n.value.trim();o&&(window.location.href=`/home.html?q=${encodeURIComponent(o)}`)}return}if(e.key==="ArrowDown")e.preventDefault(),s=Math.min(s+1,t.length-1);else if(e.key==="ArrowUp")e.preventDefault(),s=Math.max(s-1,0);else if(e.key==="Enter"||e.key==="Tab"){if(s>=0&&t[s]){e.preventDefault();const o=t[s].dataset.id;u(o)}else if(e.key==="Enter"&&!l){const o=n.value.trim();o&&(window.location.href=`/home.html?q=${encodeURIComponent(o)}`)}return}else if(e.key==="Escape"){r(),n.blur();return}else return;t.forEach((o,c)=>{o.classList.toggle("highlighted",c===s)}),s>=0&&t[s]&&t[s].scrollIntoView({block:"nearest"})}),a.addEventListener("mousedown",e=>{const t=e.target.closest(".autocomplete-item");if(t){e.preventDefault();const o=t.dataset.id;u(o)}}),document.addEventListener("click",e=>{e.target.closest(".product-autocomplete")||r()})}async function w(){const n=document.getElementById("subNav");n&&n.remove();let a=[];try{const t=((await y()).data||[]).filter(Boolean),o=new Set;for(const c of t)c.category&&o.add(c.category);a=Array.from(o).sort()}catch{a=[]}const l=window.location.pathname==="/home.html",s=new URLSearchParams(window.location.search).get("category")||"";let r=`<a href="/home.html" class="sub-nav-link${s?"":" active"}">For You</a>`;for(const e of a){const t=encodeURIComponent(e),o=s===e?" active":"",c=l?`?category=${t}`:`/home.html?category=${t}`;r+=`<a href="${c}" class="sub-nav-link${o}">${e}</a>`}const d=document.createElement("nav");d.className="sub-nav",d.id="subNav",d.innerHTML=`<div class="sub-nav-inner">${r}</div>`,document.body.prepend(d)}export{D as r};
