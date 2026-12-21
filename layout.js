// ================= SHARED MULTI-PAGE HEADER, FOOTER, LANGUAGE TOGGLE, PWA & MOBILE BAR (v7) =================
(function () {
  let deferredInstallPrompt = null;

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById("pwaInstallBtn");
    if (btn) btn.style.display = "inline-flex";
  });

  window.triggerPwaInstall = function () {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.finally(() => {
        deferredInstallPrompt = null;
        const btn = document.getElementById("pwaInstallBtn");
        if (btn) btn.style.display = "none";
      });
    } else {
      alert("To install M/S. Amarnath Solar as an App: open browser menu (⋮) and tap 'Add to Home Screen' / 'Install App'.");
    }
  };

  function tr(key, fallback) {
    return typeof window.t === "function" ? window.t(key) : fallback;
  }

  function renderSharedLayout() {
    const s = getSettings();
    const activePage = document.body.getAttribute("data-page") || "home";
    const isAdminPage = activePage === "admin";
    const primaryPhone = s.phones[0] || "+91 63706 27825";
    const waNum = cleanPhoneForWA(primaryPhone);
    const curLang = typeof window.getCurrentLang === "function" ? window.getCurrentLang() : "en";

    const navItems = [
      { id: "home", label: tr("nav_home", "Home"), href: "index.html" },
      { id: "about", label: tr("nav_about", "About Us"), href: "about.html" },
      { id: "services", label: tr("nav_services", "Services & Calc"), href: "services.html" },
      { id: "projects", label: tr("nav_projects", "Projects & Track"), href: "projects.html" },
      { id: "gallery", label: tr("nav_gallery", "Gallery & Videos"), href: "gallery.html" },
      { id: "careers", label: tr("nav_careers", "Careers & Updates"), href: "careers.html" }
    ];

    const langSwitcherHtml = `
      <div class="lang-switcher" role="group" aria-label="Language Switcher">
        <button type="button" class="lang-btn ${curLang === "en" ? "active" : ""}" data-lang="en" onclick="setSiteLang('en')">EN</button>
        <button type="button" class="lang-btn ${curLang === "or" ? "active" : ""}" data-lang="or" onclick="setSiteLang('or')">ଓଡ଼ିଆ</button>
        <button type="button" class="lang-btn ${curLang === "hi" ? "active" : ""}" data-lang="hi" onclick="setSiteLang('hi')">हिं</button>
      </div>
    `;

    const headerMount = document.getElementById("siteHeader");
    if (headerMount) {
      headerMount.innerHTML = `
        <div id="scrollProgress"></div>
        <div class="top-bar">
          <div class="top-bar-inner">
            <div id="siteAnnouncement">${esc(s.announcement)}</div>
            <div class="top-bar-meta">
              ${s.phones.slice(0, 2).map(p => `<a href="tel:${esc(p)}" style="color:#fde68a;text-decoration:none;font-weight:600;">📞 ${esc(p)}</a>`).join("")}
              <span>GSTIN: ${esc(s.gstin)}</span>
              ${langSwitcherHtml}
              <button type="button" id="pwaInstallBtn" class="pwa-pill" onclick="triggerPwaInstall()" style="display:${deferredInstallPrompt ? "inline-flex" : "none"};">📲 ${tr("mob_install", "Install App")}</button>
            </div>
          </div>
        </div>
        <header>
          <div class="nav-container">
            <a href="index.html" class="brand">
              <img src="logo.png" alt="${esc(s.companyName)} Logo" width="38" height="38" />
              <div class="brand-text">
                <strong>${esc(s.companyName)}</strong>
                <small>${esc(s.tagline)}</small>
              </div>
            </a>
            <nav class="nav-links" aria-label="Primary Navigation">
              ${navItems.map(item => `
                <a href="${item.href}" class="${activePage === item.id ? "active-page" : ""}">${esc(item.label)}</a>
              `).join("")}
              <a href="contact.html" class="btn">${esc(tr("nav_cta", "Free Site Survey"))}</a>
            </nav>
            <div class="header-right-actions">
              <div class="three-dot-wrap" id="threeDotWrap">
                <button type="button" class="three-dot-btn" id="threeDotBtn" aria-label="Staff & Admin Menu" aria-haspopup="true" aria-expanded="false">⋮</button>
                <div class="three-dot-menu" id="threeDotMenu" role="menu">
                  <a href="employees.html" role="menuitem">Employees Corner</a>
                  <a href="duty-roster.html" role="menuitem">Tomorrow's Duty Roster</a>
                  <a href="attendant.html" role="menuitem">Attendant Portal</a>
                  <a href="hr.html" role="menuitem">HR Portal</a>
                  <a href="accountant.html" role="menuitem">Accountant Portal</a>
                  <a href="admin.html" role="menuitem">Admin Console</a>
                </div>
              </div>
              <button class="menu-toggle" id="menuToggle" aria-label="Open Navigation Menu">☰</button>
            </div>
          </div>
          <div class="mobile-nav" id="mobileNav">
            <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;border-bottom:1px solid var(--border);margin-bottom:6px;">
              <span style="font-size:0.8rem;font-weight:700;color:var(--primary);">Language / ଭାଷା:</span>
              ${langSwitcherHtml}
            </div>
            ${navItems.map(item => `
              <a href="${item.href}" class="${activePage === item.id ? "active-page" : ""}">${esc(item.label)}</a>
            `).join("")}
            <a href="contact.html" class="btn">${esc(tr("nav_cta", "Free Site Survey"))}</a>
          </div>
        </header>
      `;

      const menuToggle = document.getElementById("menuToggle");
      const mobileNav = document.getElementById("mobileNav");
      if (menuToggle && mobileNav) {
        menuToggle.addEventListener("click", () => {
          mobileNav.classList.toggle("open");
          const tdMenu = document.getElementById("threeDotMenu");
          if (tdMenu) tdMenu.classList.remove("open");
        });
      }
      const tdBtn = document.getElementById("threeDotBtn");
      const tdMenu = document.getElementById("threeDotMenu");
      if (tdBtn && tdMenu) {
        tdBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const willOpen = !tdMenu.classList.contains("open");
          tdMenu.classList.toggle("open", willOpen);
          tdBtn.setAttribute("aria-expanded", String(willOpen));
          if (willOpen && mobileNav) mobileNav.classList.remove("open");
        });
        document.addEventListener("click", (e) => {
          if (!e.target.closest("#threeDotWrap")) {
            tdMenu.classList.remove("open");
            tdBtn.setAttribute("aria-expanded", "false");
          }
        });
      }
    }

    const footerMount = document.getElementById("siteFooter");
    if (footerMount) {
      footerMount.innerHTML = `
        <footer>
          <div class="footer-grid">
            <div>
              <h4>${esc(s.companyName)}</h4>
              <p style="margin-bottom:10px;">Turnkey rooftop solar EPC company led by CEO ${esc(s.ceoName)} (${esc(s.firmSubtitle)}), operating from ${esc(s.address)} with ${esc(s.workforceCount)} workforce & ${esc(s.fieldTeamsCount)} field teams.</p>
              <div style="font-size:0.8rem;color:#fde68a;font-weight:600;">GSTIN: ${esc(s.gstin)}</div>
            </div>
            <div>
              <h4>Quick Pages</h4>
              <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us & CEO</a></li>
                <li><a href="services.html">Services, Quotation, AMC & Refer</a></li>
                <li><a href="projects.html">Projects & Live Status Tracker</a></li>
                <li><a href="gallery.html">Photo & Video Gallery</a></li>
              </ul>
            </div>
            <div>
              <h4>People & Portals</h4>
              <ul>
                <li><a href="employees.html">Employees Corner</a></li>
                <li><a href="careers.html">Careers & Partner Program</a></li>
                <li><a href="contact.html">Contact & Free Site Survey</a></li>
                <li><a onclick="openLegalModal('privacy')">Privacy Policy</a></li>
                <li><a onclick="openLegalModal('terms')">Terms & Warranty Policy</a></li>
              </ul>
            </div>
            <div>
              <h4>Basta Head Office Helplines</h4>
              <p style="margin-bottom:8px;">📍 ${esc(s.address)}</p>
              ${s.phones.map(p => `<p>📞 <a href="tel:${esc(p)}">${esc(p)}</a></p>`).join("")}
              <p style="margin-top:6px;">✉️ <a href="mailto:${esc(s.email)}">${esc(s.email)}</a></p>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© 2026 ${esc(s.companyName)} (${esc(s.address)}). All Rights Reserved.</span>
            <span>Serving TPNODL • TPCODL • TPWODL • TPSODL</span>
          </div>
        </footer>

        <div class="admin-overlay" id="legalOverlay">
          <div class="admin-shell" style="max-width:680px;">
            <div class="admin-header">
              <strong id="legalTitle">Policy</strong>
              <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);" onclick="closeLegalModal()">✕ Close</button>
            </div>
            <div class="admin-body" id="legalBody" style="background:#fff;font-size:0.92rem;color:var(--text);"></div>
          </div>
        </div>

        ${!isAdminPage ? `
          <div class="floating-cta desktop-only-float">
            <a class="float-btn float-wa" href="https://wa.me/${waNum}?text=${encodeURIComponent("Hello " + s.companyName + ", I would like to enquire about Rooftop Solar / Free Site Survey.")}" target="_blank" rel="noopener">💬 WhatsApp</a>
            <a class="float-btn float-call" href="tel:${esc(primaryPhone)}">📞 ${esc(primaryPhone)}</a>
          </div>
          <div class="mobile-sticky-bar" aria-label="Quick Mobile Actions">
            <a class="msb-btn msb-call" href="tel:${esc(primaryPhone)}">📞 ${esc(tr("mob_call", "Call Now"))}</a>
            <a class="msb-btn msb-wa" href="https://wa.me/${waNum}?text=${encodeURIComponent("Hello " + s.companyName + ", I want a Free Solar Site Survey / Quote.")}" target="_blank" rel="noopener">💬 ${esc(tr("mob_wa", "WhatsApp"))}</a>
            <a class="msb-btn msb-quote" href="services.html#calculator">📄 ${esc(tr("mob_quote", "Free Quote"))}</a>
          </div>
        ` : ""}
      `;
    }

    if (typeof window.applyTranslations === "function") {
      window.applyTranslations();
    }
  }

  window.openLegalModal = function (type) {
    const s = getSettings();
    const titleEl = document.getElementById("legalTitle");
    const bodyEl = document.getElementById("legalBody");
    const content = {
      privacy: {
        title: "Privacy Policy — " + s.companyName,
        html: `<p><strong>${esc(s.companyName)}</strong> (GSTIN: ${esc(s.gstin)}, ${esc(s.address)}) collects customer and applicant details strictly for scheduling rooftop solar site surveys, generating GST quotations, HR recruitment, and PM Surya Ghar subsidy & DISCOM net-metering documentation.</p><br/><p>We never sell or rent personal data. For queries, call <strong>${esc(s.phones[0])}</strong> or email <strong>${esc(s.email)}</strong>.</p>`
      },
      terms: {
        title: "Terms, Warranty & AMC Policy — " + s.companyName,
        html: `<p>All solar package estimates shown on this website are indicative and subject to final rooftop technical feasibility by our Survey Team and Odisha DISCOM (TPNODL/TPCODL/TPWODL/TPSODL) net-metering approval.</p><br/><p>Solar PV modules carry a standard 25-year linear performance warranty from the OEM manufacturer, and standard 5-year workmanship & AMC support is provided as per the signed EPC agreement.</p>`
      }
    };
    const picked = content[type] || content.privacy;
    if (titleEl && bodyEl) {
      titleEl.textContent = picked.title;
      bodyEl.innerHTML = picked.html;
      document.getElementById("legalOverlay").classList.add("open");
    }
  };

  window.closeLegalModal = function () {
    const el = document.getElementById("legalOverlay");
    if (el) el.classList.remove("open");
  };

  window.renderSharedLayout = renderSharedLayout;
  renderSharedLayout();
})();
