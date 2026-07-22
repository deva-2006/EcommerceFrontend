const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);

function observeReveals() {
  document.querySelectorAll("[data-reveal]:not(.revealed)").forEach((el) => observer.observe(el));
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
