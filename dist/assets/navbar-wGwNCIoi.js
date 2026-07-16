import{i as g,c as w,g as m,h as b,d as y,t as k}from"./theme-DZl3oiOr.js";import{g as f}from"./api-qUVh-7XT.js";g();async function C(t){const o=document.getElementById(t);if(!await w()){o.innerHTML=`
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
            <button id="themeToggle" class="btn btn-ghost btn-sm">${m()==="dark"?"Light":"Dark"}</button>
            <a href="/login.html" class="btn btn-ghost btn-sm">Sign In</a>
            <a href="/signup.html" class="btn btn-primary btn-sm">Sign Up</a>
          </nav>
        </div>
      </header>`,u(),v(),p();return}let i="";try{i=(await b()).email||""}catch(n){console.error("Could not fetch user attributes:",n)}const a=i?i.charAt(0).toUpperCase():"?",c=window.location.pathname;o.innerHTML=`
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
            <span class="nav-user-email">${i}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm">${m()==="dark"?"Light":"Dark"}</button>
        </nav>
      </div>
    </header>`,document.getElementById("logoutBtn").addEventListener("click",async()=>{await y(),window.location.href="/login.html"});const l=document.getElementById("mobileMenuBtn"),e=document.getElementById("navLinks");l&&e&&l.addEventListener("click",()=>{e.classList.toggle("open")}),u(),v(),p()}function u(){const t=document.getElementById("themeToggle");t&&t.addEventListener("click",()=>{const o=k();t.textContent=o==="dark"?"Light":"Dark"})}function L(t,o){let r;return(...i)=>{clearTimeout(r),r=setTimeout(()=>t(...i),o)}}async function E(){try{return((await f()).data||[]).filter(Boolean)}catch{return[]}}function $(t,o,r){if(!t.length){r.innerHTML='<div class="autocomplete-empty">No products found</div>';return}r.innerHTML=t.slice(0,8).map((i,a)=>`
    <div class="autocomplete-item" data-index="${a}" data-id="${i.productId}">
      <img src="${i.imageUrl||"/placeholder.svg"}" alt="${i.name||""}" onerror="this.src='/placeholder.svg'" />
      <div class="autocomplete-item-info">
        <div class="autocomplete-item-name">${i.name||""}</div>
        <div class="autocomplete-item-id">₹${i.price||0}</div>
      </div>
    </div>
  `).join("")}function h(t){t&&(window.location.href=`/product.html?id=${encodeURIComponent(t)}`)}function v(){const t=document.getElementById("navSearchInput"),o=document.getElementById("searchAutocomplete");if(!t||!o)return;const r=window.location.pathname==="/home.html";r?(t.value=new URLSearchParams(window.location.search).get("q")||"",t.addEventListener("input",()=>{const e=t.value.trim(),n=e?`/home.html?q=${encodeURIComponent(e)}`:"/home.html";window.history.replaceState(null,"",n),window.dispatchEvent(new CustomEvent("search",{detail:e}))})):t.addEventListener("keydown",e=>{if(e.key==="Enter"&&!o.classList.contains("open")){const n=t.value.trim();n&&(window.location.href=`/home.html?q=${encodeURIComponent(n)}`)}});let i=[],a=-1;E().then(e=>{i=e});const c=()=>{o.classList.remove("open"),a=-1},l=L(()=>{const e=t.value.trim().toLowerCase();if(!e||!i.length){c();return}const n=i.filter(s=>(s.name||"").toLowerCase().includes(e)||(s.category||"").toLowerCase().includes(e));if(!n.length){o.innerHTML='<div class="autocomplete-empty">No products found</div>',o.classList.add("open"),a=-1;return}$(n,t,o),a=-1,o.classList.add("open")},200);t.addEventListener("input",l),t.addEventListener("keydown",e=>{const n=o.querySelectorAll(".autocomplete-item");if(!o.classList.contains("open")||!n.length){if(e.key==="Enter"&&!r){const s=t.value.trim();s&&(window.location.href=`/home.html?q=${encodeURIComponent(s)}`)}return}if(e.key==="ArrowDown")e.preventDefault(),a=Math.min(a+1,n.length-1);else if(e.key==="ArrowUp")e.preventDefault(),a=Math.max(a-1,0);else if(e.key==="Enter"||e.key==="Tab"){if(a>=0&&n[a]){e.preventDefault();const s=n[a].dataset.id;h(s)}else if(e.key==="Enter"&&!r){const s=t.value.trim();s&&(window.location.href=`/home.html?q=${encodeURIComponent(s)}`)}return}else if(e.key==="Escape"){c(),t.blur();return}else return;n.forEach((s,d)=>{s.classList.toggle("highlighted",d===a)}),a>=0&&n[a]&&n[a].scrollIntoView({block:"nearest"})}),o.addEventListener("mousedown",e=>{const n=e.target.closest(".autocomplete-item");if(n){e.preventDefault();const s=n.dataset.id;h(s)}}),document.addEventListener("click",e=>{e.target.closest(".product-autocomplete")||c()})}async function p(){const t=document.getElementById("subNav");t&&t.remove();let o=[];try{const n=((await f()).data||[]).filter(Boolean),s=new Set;for(const d of n)d.category&&s.add(d.category);o=Array.from(s).sort()}catch{o=[]}const r=window.location.pathname==="/home.html",a=new URLSearchParams(window.location.search).get("category")||"";let c=`<a href="/home.html" class="sub-nav-link${a?"":" active"}">For You</a>`;for(const e of o){const n=encodeURIComponent(e),s=a===e?" active":"",d=r?`?category=${n}`:`/home.html?category=${n}`;c+=`<a href="${d}" class="sub-nav-link${s}">${e}</a>`}const l=document.createElement("nav");l.className="sub-nav",l.id="subNav",l.innerHTML=`<div class="sub-nav-inner">${c}</div>`,document.body.prepend(l)}export{C as r};
