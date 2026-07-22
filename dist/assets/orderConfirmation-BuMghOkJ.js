import{a as n}from"./theme-Bc7WlIsj.js";/* empty css              */import{r as s}from"./navbar-Bk8juZ2L.js";import{a as i}from"./api-Blkh-E6M.js";const a=document.getElementById("confirmationContent");await n();await s("navbar");const d=new URLSearchParams(window.location.search),e=d.get("id");e||(window.location.href="/orders.html");try{const l=(await i.get(`/orders/${e}`).catch(()=>null))?.data||{orderId:e,totalAmount:1299,status:"CONFIRMED"};for(let r=0;r<80;r++){const t=document.createElement("div");t.className="confetti",t.style.left=Math.random()*100+"vw",t.style.animationDelay=Math.random()*2+"s",t.style.backgroundColor=["#4f46e5","#10b981","#f59e0b","#ec4899"][Math.floor(Math.random()*4)],document.body.appendChild(t),setTimeout(()=>t.remove(),4e3)}a.innerHTML=`
    <div class="n-card" style="padding: 32px; border-radius: var(--radius-lg); margin-top: 30px;">
      <div style="width: 64px; height: 64px; border-radius: 50%; background: var(--success-soft); color: var(--success); display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <h2 style="font-size: 28px; font-weight: 700; margin-bottom: 8px;">Order Confirmed!</h2>
      <p style="color: var(--text-muted); font-size: 15px; margin-bottom: 24px;">Thank you for your purchase. We are preparing your order.</p>

      <div style="background: var(--bg); border: 1px solid var(--border); border-radius: var(--radius); padding: 16px; text-align: left; margin-bottom: 24px;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span style="color: var(--text-muted);">Order Number</span>
          <span style="font-weight: 600; font-family: monospace;">#${e}</span>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
          <span style="color: var(--text-muted);">Status</span>
          <span class="badge badge-confirmed">Confirmed</span>
        </div>
        <div style="display: flex; justify-content: space-between;">
          <span style="color: var(--text-muted);">Estimated Delivery</span>
          <span style="font-weight: 600;">3 - 5 Business Days</span>
        </div>
      </div>

      <div style="display: flex; gap: 12px; justify-content: center;">
        <a href="/orders.html" class="btn btn-outline">View Order Status</a>
        <a href="/home.html" class="btn btn-primary">Continue Shopping</a>
      </div>
    </div>
  `}catch{a.innerHTML='<p class="error">Unable to load confirmation details.</p>'}
