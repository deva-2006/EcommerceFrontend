import{i as g,g as p,c as s,h as y,d as u,t as v}from"./theme-DTBsSWHP.js";g();async function B(e){const t=document.getElementById(e);if(!await p()){t.innerHTML=`
      <header class="fixed top-0 left-0 right-0 h-16 bg-[var(--surface)] border-b border-[var(--border)] z-50 backdrop-blur-xl bg-[color-mix(in_srgb,var(--surface)_85%,transparent)]">
        <div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-8">
          <a href="/home.html" class="text-xl font-extrabold text-[var(--text)] no-underline flex items-center gap-2 shrink-0 hover:text-[var(--accent)] hover:no-underline">
            <span class="w-8 h-8 bg-[var(--accent)] rounded-lg flex items-center justify-center text-white text-sm font-extrabold">S</span>
            ShopVibe
          </a>
          <nav class="flex items-center gap-2">
            <button id="themeToggle" class="btn btn-ghost btn-sm">${s()==="dark"?"Light":"Dark"}</button>
            <a href="/login.html" class="btn btn-ghost btn-sm">Sign In</a>
            <a href="/signup.html" class="btn btn-primary btn-sm">Sign Up</a>
          </nav>
        </div>
      </header>`,f();return}let o="";try{o=(await y()).email||""}catch(h){console.error("Could not fetch user attributes:",h)}const l=o?o.charAt(0).toUpperCase():"?",r=window.location.pathname;t.innerHTML=`
    <header class="fixed top-0 left-0 right-0 h-16 bg-[var(--surface)] border-b border-[var(--border)] z-50 backdrop-blur-xl bg-[color-mix(in_srgb,var(--surface)_85%,transparent)]">
      <div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center gap-4 sm:gap-8">
        <button class="sm:hidden flex items-center justify-center w-11 h-11 text-[var(--text)] cursor-pointer bg-none border-none p-2" id="mobileMenuBtn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>

        <a href="/home.html" class="text-xl font-extrabold text-[var(--text)] no-underline flex items-center gap-2 shrink-0 hover:text-[var(--accent)] hover:no-underline">
          <span class="w-8 h-8 bg-[var(--accent)] rounded-lg flex items-center justify-center text-white text-sm font-extrabold">S</span>
          ShopVibe
        </a>

        <ul class="hidden sm:flex items-center gap-1 list-none ml-4" id="navLinks">
          <li><a href="/home.html" class="px-3.5 py-2 rounded-lg text-[var(--text-secondary)] text-sm font-medium no-underline whitespace-nowrap hover:bg-[var(--surface-hover)] hover:text-[var(--text)] ${r==="/home.html"?"bg-[var(--accent-soft)] text-[var(--accent)] font-semibold":""}">Home</a></li>
          <li><a href="/orders.html" class="px-3.5 py-2 rounded-lg text-[var(--text-secondary)] text-sm font-medium no-underline whitespace-nowrap hover:bg-[var(--surface-hover)] hover:text-[var(--text)] ${r==="/orders.html"?"bg-[var(--accent-soft)] text-[var(--accent)] font-semibold":""}">Orders</a></li>
          <li><a href="/profile.html" class="px-3.5 py-2 rounded-lg text-[var(--text-secondary)] text-sm font-medium no-underline whitespace-nowrap hover:bg-[var(--surface-hover)] hover:text-[var(--text)] ${r==="/profile.html"?"bg-[var(--accent-soft)] text-[var(--accent)] font-semibold":""}">Profile</a></li>
        </ul>

        <nav class="flex items-center gap-2 ml-auto">
          <a href="/cart.html" class="relative flex items-center justify-center w-11 h-11 rounded-lg text-[var(--text-secondary)] cursor-pointer hover:bg-[var(--surface-hover)] hover:text-[var(--text)] transition-all" title="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </a>
          <div class="hidden sm:flex items-center gap-2">
            <span class="w-8 h-8 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center text-[13px] font-bold shrink-0">${l}</span>
            <span class="text-[13px] text-[var(--text-muted)] max-w-[160px] overflow-hidden text-ellipsis whitespace-nowrap hidden md:inline">${o}</span>
          </div>
          <button id="logoutBtn" class="btn btn-ghost btn-sm hidden sm:inline-flex">Sign Out</button>
          <button id="themeToggle" class="btn btn-ghost btn-sm hidden sm:inline-flex">${s()==="dark"?"Light":"Dark"}</button>
        </nav>
      </div>
    </header>

    <div id="mobileMenuOverlay" class="hidden fixed inset-0 bg-black/50 z-[99] sm:hidden"></div>
    <div id="mobileMenuPanel" class="fixed top-0 left-0 bottom-0 w-[280px] bg-[var(--surface)] z-[100] transform -translate-x-full transition-transform duration-300 sm:hidden shadow-xl">
      <div class="flex items-center justify-between p-4 border-b border-[var(--border)]">
        <a href="/home.html" class="text-lg font-extrabold text-[var(--text)] no-underline flex items-center gap-2">
          <span class="w-8 h-8 bg-[var(--accent)] rounded-lg flex items-center justify-center text-white text-sm font-extrabold">S</span>
          ShopVibe
        </a>
        <button id="mobileMenuClose" class="flex items-center justify-center w-11 h-11 text-[var(--text)] cursor-pointer bg-none border-none rounded-lg hover:bg-[var(--surface-hover)]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="flex flex-col gap-1 p-4">
        <a href="/home.html" class="flex items-center gap-3 px-4 py-3 rounded-lg text-[var(--text-secondary)] text-[15px] font-medium no-underline min-h-[48px] hover:bg-[var(--surface-hover)] hover:text-[var(--text)] ${r==="/home.html"?"bg-[var(--accent-soft)] text-[var(--accent)] font-semibold":""}">Home</a>
        <a href="/orders.html" class="flex items-center gap-3 px-4 py-3 rounded-lg text-[var(--text-secondary)] text-[15px] font-medium no-underline min-h-[48px] hover:bg-[var(--surface-hover)] hover:text-[var(--text)] ${r==="/orders.html"?"bg-[var(--accent-soft)] text-[var(--accent)] font-semibold":""}">Orders</a>
        <a href="/profile.html" class="flex items-center gap-3 px-4 py-3 rounded-lg text-[var(--text-secondary)] text-[15px] font-medium no-underline min-h-[48px] hover:bg-[var(--surface-hover)] hover:text-[var(--text)] ${r==="/profile.html"?"bg-[var(--accent-soft)] text-[var(--accent)] font-semibold":""}">Profile</a>
      </div>
      <div class="border-t border-[var(--border)] p-4 flex flex-col gap-2">
        <div class="flex items-center gap-2 px-4 py-2">
          <span class="w-8 h-8 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center text-[13px] font-bold shrink-0">${l}</span>
          <span class="text-[13px] text-[var(--text-muted)] truncate">${o}</span>
        </div>
        <button id="mobileLogoutBtn" class="btn btn-ghost w-full justify-start">Sign Out</button>
        <button id="mobileThemeToggle" class="btn btn-ghost w-full justify-start">${s()==="dark"?"Light":"Dark"} Theme</button>
      </div>
    </div>`,document.getElementById("logoutBtn").addEventListener("click",async()=>{await u(),window.location.href="/login.html"});const i=document.getElementById("mobileMenuBtn"),c=document.getElementById("mobileMenuPanel"),a=document.getElementById("mobileMenuOverlay"),d=document.getElementById("mobileMenuClose"),m=document.getElementById("mobileLogoutBtn");function b(){c.style.transform="translateX(0)",a.classList.remove("hidden"),document.body.style.overflow="hidden"}function x(){c.style.transform="",a.classList.add("hidden"),document.body.style.overflow=""}i&&i.addEventListener("click",b),d&&d.addEventListener("click",x),a&&a.addEventListener("click",x),m&&m.addEventListener("click",async()=>{await u(),window.location.href="/login.html"}),f(),w()}function f(){const e=document.getElementById("themeToggle");e&&e.addEventListener("click",()=>{const t=v();e.textContent=t==="dark"?"Light":"Dark";const n=document.getElementById("mobileThemeToggle");n&&(n.textContent=t==="dark"?"Light":"Dark Theme")})}function w(){const e=document.getElementById("mobileThemeToggle");e&&e.addEventListener("click",()=>{const t=v();e.textContent=t==="dark"?"Light":"Dark Theme";const n=document.getElementById("themeToggle");n&&(n.textContent=t==="dark"?"Light":"Dark")})}export{B as r};
