// Reusable styled confirm modal. Usage:
// import { confirmModal } from "../components/modal.js";
// const ok = await confirmModal("Delete this product?", "This can't be undone.");
// if (ok) { ...delete... }

export function confirmModal(title, description = "") {
  return new Promise((resolve) => {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
      <div class="modal-box">
        <h4>${title}</h4>
        ${description ? `<p>${description}</p>` : ""}
        <div class="modal-actions">
          <button class="secondary" id="modalCancelBtn">Cancel</button>
          <button id="modalConfirmBtn" style="background: var(--danger)">Delete</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);

    const cleanup = (result) => {
      overlay.remove();
      resolve(result);
    };

    overlay.querySelector("#modalCancelBtn").addEventListener("click", () => cleanup(false));
    overlay.querySelector("#modalConfirmBtn").addEventListener("click", () => cleanup(true));
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) cleanup(false);
    });
  });
}