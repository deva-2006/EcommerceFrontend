import{a as l}from"./theme-ChtXooD_.js";import{r as d}from"./navbar-Sj1wPsMs.js";import{s as p,h as c}from"./loader-CCdczoS0.js";import{a as m}from"./api-C_GceKnI.js";import"./reveal-B9sycOXA.js";p("loader");const o=document.getElementById("ordersList"),u=document.getElementById("msg"),i=document.getElementById("searchInput");let n=[];function a(t){if(t.length===0){o.innerHTML=`
      <div class="text-center py-16 px-5 text-[var(--text-muted)]">
        <div class="w-16 h-16 rounded-full bg-[var(--surface-2)] flex items-center justify-center mx-auto mb-4 text-[28px]">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <h3 class="text-lg font-bold text-[var(--text)] mb-1.5">No orders yet</h3>
        <p class="text-sm mb-5">When you place an order, it will appear here.</p>
        <a href="/home.html" class="btn btn-primary">Start Shopping</a>
      </div>`;return}o.innerHTML=t.map(e=>`
      <div class="bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden mb-4">
        <div class="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-[var(--surface-2)] border-b border-[var(--border-light)]">
          <div class="flex flex-wrap items-center gap-2 sm:gap-3">
            <span class="font-bold text-sm text-[var(--text)]">Order #${e.orderId||""}</span>
            <span class="text-xs text-[var(--text-muted)]">${new Date(e.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</span>
          </div>
          <span class="badge badge-${e.status.toLowerCase()}">${e.status}</span>
        </div>
        <div class="px-4 sm:px-5 py-4">
          <div class="flex justify-between py-1.5 text-sm">
            <span class="text-[var(--text-muted)]">Total Amount</span>
            <strong>₹${e.totalAmount}</strong>
          </div>
          <div class="flex justify-between py-1.5 text-sm">
            <span class="text-[var(--text-muted)]">Items</span>
            <span>${e.items.length} item${e.items.length!==1?"s":""}</span>
          </div>
          <button class="flex items-center gap-1.5 text-[13px] text-[var(--text-muted)] cursor-pointer mt-2 py-1.5 bg-none border-none font-[inherit]" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display === 'none' ? 'block' : 'none'">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            View items
          </button>
          <div class="mt-2 p-3 bg-[var(--surface-2)] rounded-lg" style="display:none;">
            ${e.items.map(s=>`
              <div class="flex justify-between py-1 text-[13px] text-[var(--text-secondary)]">
                <span>${s.productName} × ${s.quantity}</span>
                <span>₹${s.price}</span>
              </div>`).join("")}
          </div>
        </div>
      </div>`).join("")}function x(t){const e=t.toLowerCase().trim();return e?n.filter(s=>(s.orderId||"").toLowerCase().includes(e)||(s.status||"").toLowerCase().includes(e)):n}i?.addEventListener("input",()=>{a(x(i.value))});const[,,r]=await Promise.all([l(),d("navbar"),m.get("/orders").catch(t=>t)]);c("loader");r instanceof Error||r?.isAxiosError?r.response?.status===404?a([]):u.textContent="Failed to load orders — check console.":(n=r.data||[],a(n));
