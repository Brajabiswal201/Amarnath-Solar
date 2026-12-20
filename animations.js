// ================= ZERO-LAG 60FPS SCROLL & TAB-SAFE REVEAL (v15) =================
(function () {
  let ticking = false;
  let cachedMaxScroll = 1;

  function recalcMaxScroll() {
    cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  function updateProgress() {
    const progressEl = document.getElementById("scrollProgress");
    if (progressEl) {
      const scrolled = window.scrollY || window.pageYOffset || 0;
      const ratio = Math.min(1, Math.max(0, scrolled / cachedMaxScroll));
      progressEl.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }
    ticking = false;
  }

  window.addEventListener("load", recalcMaxScroll, { passive: true });
  window.addEventListener("resize", () => {
    window.requestAnimationFrame(recalcMaxScroll);
  }, { passive: true });

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    }
  }, { passive: true });

  recalcMaxScroll();
})();

let enterObserver = null;
let solarStageObserver = null;

function initScrollAnimations() {
  if (enterObserver) enterObserver.disconnect();
  if (solarStageObserver) solarStageObserver.disconnect();

  enterObserver = new IntersectionObserver((entries, obs) => {
    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target); // Stop observing once revealed -> zero scroll overhead
      }
    }
  }, {
    threshold: 0.04,
    rootMargin: "0px 0px -10px 0px"
  });

  const vh = window.innerHeight || 800;
  document.querySelectorAll(".reveal, .hero-anim").forEach(el => {
    if (el.classList.contains("visible")) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < vh && rect.bottom > 0) {
      el.classList.add("visible");
    } else {
      enterObserver.observe(el);
    }
  });

  const solarStages = document.querySelectorAll(".solar-stage");
  if (solarStages.length) {
    solarStageObserver = new IntersectionObserver((entries) => {
      for (let i = 0; i < entries.length; i++) {
        entries[i].target.classList.toggle("in-view", entries[i].isIntersecting);
      }
    }, { threshold: 0.05 });
    solarStages.forEach(st => solarStageObserver.observe(st));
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
