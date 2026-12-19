// ================= SMOOTH 60FPS SCROLL & TAB-SAFE REVEAL =================
(function () {
  let ticking = false;
  function updateProgress() {
    const progressEl = document.getElementById("scrollProgress");
    const scrolled = window.scrollY || window.pageYOffset;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrolled / maxScroll)) : 0;
    if (progressEl) {
      progressEl.style.transform = "scaleX(" + ratio + ")";
    }
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
})();

let enterObserver = null;
let solarStageObserver = null;

function initScrollAnimations() {
  if (enterObserver) enterObserver.disconnect();
  if (solarStageObserver) solarStageObserver.disconnect();

  enterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, {
    threshold: 0.04,
    rootMargin: "0px 0px -20px 0px"
  });

  document.querySelectorAll(".reveal, .hero-anim").forEach(el => {
    enterObserver.observe(el);
    // Immediately reveal elements already visible in viewport
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add("visible");
    }
  });

  const solarStage = document.querySelector(".solar-stage");
  if (solarStage) {
    solarStageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        solarStage.classList.toggle("in-view", entry.isIntersecting);
      });
    }, { threshold: 0.05 });
    solarStageObserver.observe(solarStage);
  }
}

document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute("href");
  if (!id || id === "#") return;
  const target = document.querySelector(id);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
