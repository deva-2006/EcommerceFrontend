function u(s,l=""){return new Promise(r=>{const e=document.createElement("div");e.className="modal-overlay",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby","modalTitleId"),e.innerHTML=`
      <div class="modal-box">
        <h4 id="modalTitleId">${s}</h4>
        ${l?`<p>${l}</p>`:""}
        <div class="modal-actions">
          <button class="btn btn-outline" id="modalCancelBtn">Cancel</button>
          <button class="btn btn-danger" id="modalConfirmBtn">Delete</button>
        </div>
      </div>`,document.body.appendChild(e);const a=e.querySelector("#modalCancelBtn"),n=e.querySelector("#modalConfirmBtn");n.focus();const o=t=>{document.removeEventListener("keydown",d),e.remove(),r(t)},d=t=>{if(t.key==="Escape")o(!1);else if(t.key==="Tab"){const c=[a,n],i=c.indexOf(document.activeElement);t.shiftKey&&i===0?(t.preventDefault(),n.focus()):!t.shiftKey&&i===c.length-1&&(t.preventDefault(),a.focus())}};document.addEventListener("keydown",d),a.addEventListener("click",()=>o(!1)),n.addEventListener("click",()=>o(!0)),e.addEventListener("click",t=>{t.target===e&&o(!1)})})}export{u as c};
