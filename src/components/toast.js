// Reusable toast notifications. Usage: import { showToast } from "../components/toast.js";
// showToast("Product saved.", "success");
// showToast("Update failed.", "error");
// showToast("Loading more orders...");  // default/info

let container = null;

function getContainer() {
  if (container) return container;
  container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    document.body.appendChild(container);
  }
  return container;
}

export function showToast(message, type = "info", duration = 3200) {
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  getContainer().appendChild(el);

  setTimeout(() => {
    el.classList.add("leaving");
    setTimeout(() => el.remove(), 200);
  }, duration);
}