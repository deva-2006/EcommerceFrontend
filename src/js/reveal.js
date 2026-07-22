const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.01, rootMargin: "300px 0px 300px 0px" }
);

function observeReveals() {
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    if (window.innerWidth <= 768) {
      el.classList.add("revealed");
    } else if (!el.classList.contains("revealed")) {
      observer.observe(el);
    }
  });
}

observeReveals();

new MutationObserver(() => observeReveals()).observe(document.body, { childList: true, subtree: true });

/* Track mouse for button glow effect */
document.addEventListener("mousemove", (e) => {
  const btns = document.querySelectorAll(".btn-primary");
  btns.forEach((btn) => {
    const rect = btn.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    btn.style.setProperty("--x", x + "%");
    btn.style.setProperty("--y", y + "%");
  });
});
