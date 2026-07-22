const THEME_KEY = "theme-preference";

export function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "light";
  document.documentElement.setAttribute("data-theme", saved);
  applyTimeTint();
}

export function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
  return next;
}

export function getTheme() {
  return document.documentElement.getAttribute("data-theme") || "light";
}

function applyTimeTint() {
  const h = new Date().getHours();
  let hue, sat, light;
  if (h >= 6 && h < 12) {
    hue = 30; sat = 15; light = 97;
  } else if (h >= 12 && h < 17) {
    hue = 200; sat = 10; light = 98;
  } else if (h >= 17 && h < 21) {
    hue = 270; sat = 12; light = 96;
  } else {
    hue = 220; sat = 8; light = 95;
  }
  document.documentElement.style.setProperty("--ambient-bg", `hsl(${hue}, ${sat}%, ${light}%)`);
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then((registration) => {
      console.log('ServiceWorker registration successful');
    }).catch((err) => {
      console.log('ServiceWorker registration failed: ', err);
    });
  });
}
