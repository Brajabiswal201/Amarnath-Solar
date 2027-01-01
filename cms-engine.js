// ================= v29 ENTERPRISE NO-CODE WEBSITE MANAGER STUDIO (170+ LIVE CONTROLS IN 10 SYSTEMATIC TABS) =================
const DEFAULT_CMS_CONFIG = {
  sectionOrder: ["hero", "growth", "banners", "tools", "animation", "steps", "projects", "testimonials", "gallery", "teams"],
  sections: {
    hero: true, growth: true, banners: true, tools: true, animation: true,
    steps: true, projects: true, testimonials: true, gallery: true, teams: true
  },
  animations: {
    scrollReveal: true, scrollProgressBar: true, solarFlowAnim: true,
    bannerAutoScroll: true, bannerSpeed: "medium", bannerDir: "ltr",
    tabSwipe: true, clickableHomeCards: true
  },
  ui: {
    topBar: true, topBarText: "",
    showWhatsappFloat: true, showCallFloat: true, showSolarBot: true,
    showDarkToggle: true, showLangSwitcher: true, showMobileStickyBar: true
  },
  navLinks: { about: true, services: true, projects: true, gallery: true, careers: true, contact: true },
  threeDotLinks: {
    "employees.html": true, "duty-roster.html": true, "attendant.html": true,
    "hr.html": true, "accountant.html": true, "admin.html": true
  },
  theme: { primary: "#0f4c3a", accent: "#f59e0b", radius: "14px", fontScale: "1" },
  promo: {
    enabled: false, badge: "SPECIAL OFFER",
    title: "PM Surya Ghar Free Site Survey Camp",
    text: "Book your free rooftop survey this week and get complete DISCOM net-metering support.",
    btnText: "Book Free Survey", btnHref: "contact.html"
  },
  texts: {
    toolsHeading: "", toolsSub: "", animHeading: "", stepsHeading: "",
    projectsHeading: "", testimonialsHeading: "", galleryHeading: "",
    teamsHeading: "", heroBtn1Text: "", heroBtn2Text: ""
  },
  // === 50 v28 PRO CONTROLS ===
  pro: {
    cardRadius: "14px", cardShadow: "soft", btnRadius: "10px",
    heroStyle: "emerald", heroAlign: "left", sectionSpacing: "balanced",
    maxPageWidth: "1180px", bannerHeight: "185px", bannerWidth: "320px",
    stickyHeader: true,
    fontFamily: "system", headingWeight: "800", defaultColorMode: "light",
    surfaceTint: "white", logoSize: "38px", showTagline: true,
    showGstin: true, showFooter: true, customCopyright: "", customPageTitle: "",
    toolsAutoPlay: false, toolsIntervalSec: "5",
    showCarouselArrows: true, showCarouselDots: true, showCarouselCounter: true,
    homeProjectsLimit: "all", homeGalleryLimit: "all", homeTeamsLimit: "all",
    showBannerCaptions: true, showBannerBadges: true,
    waCustomMsg: "", waBtnLabel: "", callBtnLabel: "", floatPos: "right",
    popupEnabled: false,
    popupTitle: "Get Up to ₹78,000 PM Surya Ghar Subsidy",
    popupMessage: "Book your free rooftop inspection anywhere in Odisha with M/S. Amarnath Solar.",
    popupBtnText: "Book Free Survey", popupBtnHref: "contact.html",
    popupDelaySec: "3", popupOncePerSession: true,
    maintenanceMode: false,
    maintenanceMsg: "We are upgrading our solar portal. Please call +91 63706 27825 for immediate assistance.",
    protectImages: false, showBackToTop: true, showSocialFooter: true,
    socialFb: "", socialIg: "", socialYt: "", customCss: ""
  },
  // === 100 NEW v29 ADVANCED CONTROLS (10 PER TAB x 10 TABS) ===
  adv: {
    // Tab 1: Layout & Sections (1-10)
    gridGap: "20px",             // 14px | 20px | 28px
    cardPadding: "20px",         // 14px | 20px | 28px
    cardBorderWidth: "1px",      // 0px | 1px | 2px
    sectionDivider: "none",      // none | subtle | accent
    heroMinHeight: "auto",       // auto | 440px | 560px
    desktopCols: "auto",         // auto | 2 | 3 | 4
    mobilePadding: "16px",       // 12px | 16px | 22px
    altBgStyle: "subtle",        // subtle | tinted | flat
    stickyBarOffset: "80px",     // 72px | 80px | 110px
    compactTables: false,

    // Tab 2: Colors & Theme (11-20)
    secondaryColor: "#065f46",
    bodyTextColor: "",
    mutedTextColor: "",
    cardBgColor: "",
    linkColor: "",
    headerBgStyle: "solid",      // solid | glass | tinted
    topBarBgColor: "",
    footerBgColor: "",
    btnStyle: "solid",           // solid | gradient | outline-bold
    selectionColor: "#fde68a",

    // Tab 3: Typography & Hero (21-30)
    lineHeight: "1.6",           // 1.45 | 1.6 | 1.85
    letterSpacing: "0em",        // -0.02em | 0em | 0.03em
    headingTransform: "none",    // none | uppercase | capitalize
    heroTitleSize: "default",    // default | 2.1rem | 2.6rem | 3.2rem
    heroBadgeText: "",
    heroHeadlineOverride: "",
    heroSubOverride: "",
    showHeroStats: true,
    heroStat1: "",
    heroStat2: "",

    // Tab 4: Motion & Effects (31-40)
    cardHoverEffect: "lift",     // lift | glow | scale | none
    btnHoverEffect: "lift",      // lift | shine | none
    transitionSpeed: "0.25s",    // 0.15s | 0.25s | 0.45s
    smoothScroll: true,
    progressBarColor: "#f59e0b",
    progressBarHeight: "3px",    // 2px | 3px | 5px
    bannerPauseOnHover: true,
    pulseWhatsapp: false,
    reduceMotion: false,
    pageFadeIn: false,

    // Tab 5: Header & Menus (41-50)
    headerHeight: "default",     // default | 60px | 74px | 86px
    headerShadow: "subtle",      // none | subtle | strong
    navLinkSpacing: "default",   // default | 14px | 22px | 30px
    navFontWeight: "600",        // 500 | 600 | 700
    showHeaderCta: true,
    headerCtaText: "",
    headerCtaHref: "",
    showHeaderPhone: true,
    showThreeDotMenu: true,
    mobileMenuSide: "dropdown",  // dropdown | fullscreen

    // Tab 6: Footer & Branding (51-60)
    footerCols: "default",       // default | 3 | 4
    showFooterAddress: true,
    customFooterAddress: "",
    showFooterPhones: true,
    showFooterEmail: true,
    customFooterEmail: "",
    showTrustBadges: false,
    trustBadgeText: "MNRE Approved Vendor, PM Surya Ghar Partner, TPNODL / TPCODL / TPWODL / TPSODL, 25-Yr Panel Warranty",
    socialLinkedin: "",
    socialMaps: "",

    // Tab 7: Media & Cards (61-70)
    imgAspectRatio: "auto",      // auto | 16/9 | 4/3 | 1/1
    imgFitMode: "cover",         // cover | contain
    imgZoomHover: true,
    imgCornerRadius: "10px",     // 0px | 8px | 10px | 16px
    bannerGap: "14px",           // 10px | 14px | 24px
    bannerShadow: "soft",        // none | soft | strong
    showProjectBadges: true,
    showTeamCircleBadges: true,
    lazyLoadImages: true,
    imgWatermarkText: "",

    // Tab 8: Offers & Conversion (71-80)
    tickerEnabled: false,
    tickerText: "☀️ PM Surya Ghar Free Site Survey Active Across Odisha — Call +91 63706 27825 for Up to ₹78,000 Direct Bank Subsidy!",
    tickerBg: "#fef3c7",
    callbackBarEnabled: false,
    callbackBarText: "Want a Free Rooftop Solar Savings Report for your Home or Factory?",
    callbackBarBtn: "Request Free Callback",
    waFloatSize: "md",           // sm | md | lg
    promoBgColor: "",
    popupBackdropBlur: true,
    urgencyBadgeText: "",

    // Tab 9: SEO & Analytics (81-90)
    metaDescription: "",
    metaKeywords: "",
    ogTitle: "",
    ogDescription: "",
    ogImage: "",
    themeColorMeta: "#0f4c3a",
    gaMeasurementId: "",
    googleSiteVerify: "",
    robotsIndex: "index,follow", // index,follow | noindex,nofollow
    jsonLdEnabled: true,

    // Tab 10: Security, Compliance & Pro Tools (91-100)
    cookieBannerEnabled: false,
    cookieBannerText: "We use essential cookies to keep your solar portal fast and remember your preferences.",
    disableTextSelect: false,
    disableImgDrag: false,
    externalLinksNewTab: true,
    printFriendlyMode: true,
    highContrastMode: false,
    showReadingProgress: false,
    customHeadMeta: "",
    customFooterNote: ""
  }
};

const CMS_SECTION_LABELS = {
  hero: "Hero Banner (Top Headline & Stats)",
  growth: "Growth & Scale Strip (250+ Workforce / DISCOMs)",
  banners: "Auto-Scroll Photo & Event Banner Strip",
  tools: "Middle Swipeable Solar Tools & Services",
  animation: "Live Solar Energy Flow Animation",
  steps: "6-Step Rooftop Installation Process",
  projects: "Featured Solar Projects Preview",
  testimonials: "Customer Testimonials",
  gallery: "Photo Gallery Highlights",
  teams: "Active Field Teams & Circles Grid"
};

const CMS_STUDIO_TABS = [
  { id: "layout",   icon: "🏠", label: "Layout & Sections",  count: "20" },
  { id: "colors",   icon: "🎨", label: "Colors & Theme",     count: "16" },
  { id: "typo",     icon: "🔤", label: "Typography & Hero",  count: "22" },
  { id: "motion",   icon: "✨", label: "Motion & Effects",   count: "18" },
  { id: "header",   icon: "🧭", label: "Header & Menus",     count: "22" },
  { id: "footer",   icon: "🦶", label: "Footer & Branding",  count: "16" },
  { id: "media",    icon: "🖼️", label: "Media & Cards",      count: "19" },
  { id: "offers",   icon: "📢", label: "Offers & Conversion",count: "21" },
  { id: "seo",      icon: "🔍", label: "SEO & Analytics",    count: "11" },
  { id: "security", icon: "🛡️", label: "Security & Pro",     count: "14" }
];

window.__cmsActiveStudioTab = window.__cmsActiveStudioTab || "layout";

function getCmsConfig() {
  const key = (typeof KEYS !== "undefined" && KEYS.CMS_CONFIG) ? KEYS.CMS_CONFIG : "amarnath_solar_cms_v27";
  const saved = (typeof getStore === "function") ? getStore(key, null) : null;
  if (!saved || typeof saved !== "object") return JSON.parse(JSON.stringify(DEFAULT_CMS_CONFIG));
  return {
    sectionOrder: Array.isArray(saved.sectionOrder) && saved.sectionOrder.length ? saved.sectionOrder : [...DEFAULT_CMS_CONFIG.sectionOrder],
    sections: { ...DEFAULT_CMS_CONFIG.sections, ...(saved.sections || {}) },
    animations: { ...DEFAULT_CMS_CONFIG.animations, ...(saved.animations || {}) },
    ui: { ...DEFAULT_CMS_CONFIG.ui, ...(saved.ui || {}) },
    navLinks: { ...DEFAULT_CMS_CONFIG.navLinks, ...(saved.navLinks || {}) },
    threeDotLinks: { ...DEFAULT_CMS_CONFIG.threeDotLinks, ...(saved.threeDotLinks || {}) },
    theme: { ...DEFAULT_CMS_CONFIG.theme, ...(saved.theme || {}) },
    promo: { ...DEFAULT_CMS_CONFIG.promo, ...(saved.promo || {}) },
    texts: { ...DEFAULT_CMS_CONFIG.texts, ...(saved.texts || {}) },
    pro: { ...DEFAULT_CMS_CONFIG.pro, ...(saved.pro || {}) },
    adv: { ...DEFAULT_CMS_CONFIG.adv, ...(saved.adv || {}) }
  };
}

function saveCmsConfig(cfg) {
  const key = (typeof KEYS !== "undefined" && KEYS.CMS_CONFIG) ? KEYS.CMS_CONFIG : "amarnath_solar_cms_v27";
  setStore(key, cfg);
  applyCmsConfigLive();
}

let __cmsToolsTimer = null;

function upsertMetaTag(attrName, attrVal, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrVal}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function applyCmsConfigLive() {
  const cfg = getCmsConfig();
  const pro = cfg.pro || DEFAULT_CMS_CONFIG.pro;
  const adv = cfg.adv || DEFAULT_CMS_CONFIG.adv;
  window.__AMARNATH_CMS__ = cfg;
  const root = document.documentElement;
  const page = (document.body && document.body.getAttribute("data-page")) || "";
  const isStaffPage = ["admin", "attendant", "duty-roster"].includes(page);

  // 1. Live Theme, Colors, Typography, Layout, Motion & Custom CSS
  if (cfg.theme.primary) root.style.setProperty("--primary", cfg.theme.primary);
  if (cfg.theme.accent) root.style.setProperty("--accent", cfg.theme.accent);
  if (adv.secondaryColor) root.style.setProperty("--primary-light", adv.secondaryColor);
  if (cfg.theme.fontScale) root.style.fontSize = (Number(cfg.theme.fontScale) * 16) + "px";

  const fontMap = {
    system: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    geometric: '"Trebuchet MS", "Segoe UI", system-ui, sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    rounded: '"Segoe UI", "Nunito", ui-rounded, system-ui, sans-serif'
  };
  const shadowMap = {
    flat: "none",
    soft: "0 6px 20px rgba(15, 23, 42, 0.07)",
    elevated: "0 16px 36px rgba(15, 23, 42, 0.14)"
  };
  const headerShadowMap = {
    none: "none",
    subtle: "0 2px 12px rgba(15, 23, 42, 0.06)",
    strong: "0 8px 28px rgba(15, 23, 42, 0.14)"
  };
  const heroBgMap = {
    emerald: "",
    navy: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)",
    sunset: "linear-gradient(135deg, #431407 0%, #9a3412 100%)",
    charcoal: "linear-gradient(135deg, #09090b 0%, #27272a 100%)"
  };
  const spaceMap = { compact: "30px", balanced: "52px", spacious: "76px" };
  const surfaceMap = { white: "#ffffff", cream: "#fffdf7", slate: "#f8fafc" };

  let dynStyle = document.getElementById("cmsDynamicProStyle");
  if (!dynStyle) {
    dynStyle = document.createElement("style");
    dynStyle.id = "cmsDynamicProStyle";
    document.head.appendChild(dynStyle);
  }

  const heroBgRule = heroBgMap[pro.heroStyle] ? `body[data-page="home"] .hero { background: ${heroBgMap[pro.heroStyle]} !important; }` : "";
  const heroAlignRule = pro.heroAlign === "center" ? `body[data-page="home"] .hero-inner { text-align: center; grid-template-columns: 1fr !important; } body[data-page="home"] .hero-actions { justify-content: center; }` : "";
  const stickyRule = pro.stickyHeader === false ? `header { position: static !important; }` : "";
  const floatPosRule = pro.floatPos === "left" ? `.floating-actions, .wa-float { right: auto !important; left: 16px !important; }` : "";
  const dividerRule = adv.sectionDivider === "subtle"
    ? `body[data-page="home"] section { border-bottom: 1px solid rgba(15, 23, 42, 0.08); }`
    : adv.sectionDivider === "accent"
      ? `body[data-page="home"] section { border-bottom: 2px solid color-mix(in srgb, var(--accent) 45%, transparent); }`
      : "";
  const desktopColsRule = adv.desktopCols && adv.desktopCols !== "auto"
    ? `@media (min-width: 900px) { body:not([data-page="admin"]) .grid-3, body:not([data-page="admin"]) .projects-grid, body:not([data-page="admin"]) .gallery-grid { grid-template-columns: repeat(${adv.desktopCols}, minmax(0, 1fr)) !important; } }`
    : "";
  const altBgRule = adv.altBgStyle === "tinted"
    ? `section.alt-bg { background: color-mix(in srgb, var(--primary) 6%, #ffffff) !important; }`
    : adv.altBgStyle === "flat"
      ? `section.alt-bg { background: transparent !important; }`
      : "";
  const headerBgRule = adv.headerBgStyle === "glass"
    ? `header { background: rgba(255,255,255,0.84) !important; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }`
    : adv.headerBgStyle === "tinted"
      ? `header { background: color-mix(in srgb, var(--primary) 7%, #ffffff) !important; }`
      : "";
  const btnStyleRule = adv.btnStyle === "gradient"
    ? `.btn-accent { background: linear-gradient(135deg, var(--accent), #ea580c) !important; color: #ffffff !important; border: none !important; } .btn-primary { background: linear-gradient(135deg, var(--primary), var(--primary-light, #065f46)) !important; }`
    : adv.btnStyle === "outline-bold"
      ? `.btn-accent { background: transparent !important; color: var(--primary) !important; border: 2px solid var(--accent) !important; }`
      : "";
  const cardHoverRule = adv.cardHoverEffect === "lift"
    ? `body:not([data-page="admin"]) .card:hover, body:not([data-page="admin"]) .step-card:hover { transform: translateY(-4px); }`
    : adv.cardHoverEffect === "glow"
      ? `body:not([data-page="admin"]) .card:hover, body:not([data-page="admin"]) .step-card:hover { box-shadow: 0 0 0 2px var(--accent), 0 12px 28px rgba(245, 158, 11, 0.22) !important; }`
      : adv.cardHoverEffect === "scale"
        ? `body:not([data-page="admin"]) .card:hover, body:not([data-page="admin"]) .step-card:hover { transform: scale(1.02); }`
        : `body:not([data-page="admin"]) .card:hover, body:not([data-page="admin"]) .step-card:hover { transform: none !important; }`;
  const btnHoverRule = adv.btnHoverEffect === "lift"
    ? `.btn:hover { transform: translateY(-2px); }`
    : adv.btnHoverEffect === "shine"
      ? `.btn:hover { filter: brightness(1.09); box-shadow: 0 6px 18px rgba(245,158,11,0.3); }`
      : `.btn:hover { transform: none !important; }`;
  const waSizeMap = { sm: "font-size: 0.78rem; padding: 7px 11px;", md: "", lg: "font-size: 0.96rem; padding: 12px 18px;" };
  const bannerShadowMap = { none: "none", soft: "0 4px 14px rgba(15,23,42,0.12)", strong: "0 14px 32px rgba(15,23,42,0.24)" };

  dynStyle.textContent = `
    html { scroll-behavior: ${adv.smoothScroll !== false ? "smooth" : "auto"}; }
    ::selection { background: ${adv.selectionColor || "#fde68a"}; color: #0f172a; }
    body {
      font-family: ${fontMap[pro.fontFamily] || fontMap.system};
      background-color: ${surfaceMap[pro.surfaceTint] || "#ffffff"};
      line-height: ${adv.lineHeight || "1.6"};
      ${adv.bodyTextColor ? `color: ${adv.bodyTextColor};` : ""}
      ${adv.disableTextSelect && !isStaffPage ? "user-select: none; -webkit-user-select: none;" : ""}
      ${adv.pageFadeIn ? "animation: cmsFadeIn 0.35s ease-out;" : ""}
    }
    @keyframes cmsFadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes cmsWaPulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.55); } 50% { box-shadow: 0 0 0 12px rgba(34,197,94,0); } }
    ${adv.mutedTextColor ? `:root { --muted: ${adv.mutedTextColor}; }` : ""}
    ${adv.linkColor ? `body:not([data-page="admin"]) a:not(.btn) { color: ${adv.linkColor}; }` : ""}
    h1, h2, h3, h4 {
      font-weight: ${pro.headingWeight || "800"};
      letter-spacing: ${adv.letterSpacing || "0em"};
      text-transform: ${adv.headingTransform || "none"};
    }
    .container, .nav-container, .hero-inner, .footer-grid { max-width: ${pro.maxPageWidth || "1180px"}; }
    .grid-2, .grid-3, .projects-grid, .gallery-grid { gap: ${adv.gridGap || "20px"}; }
    body:not([data-page="admin"]) .card, body:not([data-page="admin"]) .fn-card, body:not([data-page="admin"]) .step-card {
      border-radius: ${pro.cardRadius || "14px"} !important;
      box-shadow: ${shadowMap[pro.cardShadow] || shadowMap.soft} !important;
      padding: ${adv.cardPadding || "20px"};
      border-width: ${adv.cardBorderWidth || "1px"} !important;
      ${adv.cardBgColor ? `background-color: ${adv.cardBgColor} !important;` : ""}
      transition: transform ${adv.transitionSpeed || "0.25s"} ease, box-shadow ${adv.transitionSpeed || "0.25s"} ease;
    }
    .btn { border-radius: ${pro.btnRadius || "10px"} !important; transition: all ${adv.transitionSpeed || "0.25s"} ease; }
    body[data-page="home"] section.container, body[data-page="home"] section.alt-bg {
      padding-top: ${spaceMap[pro.sectionSpacing] || "52px"};
      padding-bottom: ${spaceMap[pro.sectionSpacing] || "52px"};
    }
    ${adv.heroMinHeight && adv.heroMinHeight !== "auto" ? `body[data-page="home"] .hero { min-height: ${adv.heroMinHeight}; display: flex; align-items: center; }` : ""}
    ${adv.heroTitleSize && adv.heroTitleSize !== "default" ? `body[data-page="home"] .hero h1 { font-size: ${adv.heroTitleSize} !important; }` : ""}
    @media (max-width: 640px) { .container, .nav-container { padding-left: ${adv.mobilePadding || "16px"}; padding-right: ${adv.mobilePadding || "16px"}; } }
    header {
      box-shadow: ${headerShadowMap[adv.headerShadow] || headerShadowMap.subtle} !important;
      ${adv.headerHeight && adv.headerHeight !== "default" ? `min-height: ${adv.headerHeight};` : ""}
    }
    ${adv.topBarBgColor ? `.top-bar { background: ${adv.topBarBgColor} !important; }` : ""}
    ${adv.footerBgColor ? `footer { background: ${adv.footerBgColor} !important; }` : ""}
    ${adv.navLinkSpacing && adv.navLinkSpacing !== "default" ? `.nav-links { gap: ${adv.navLinkSpacing} !important; }` : ""}
    .nav-links a { font-weight: ${adv.navFontWeight || "600"}; }
    ${adv.mobileMenuSide === "fullscreen" ? `.mobile-nav.open { position: fixed !important; inset: 0 !important; z-index: 9999; padding: 70px 24px !important; overflow-y: auto; }` : ""}
    ${adv.footerCols && adv.footerCols !== "default" ? `@media (min-width: 820px) { .footer-grid { grid-template-columns: repeat(${adv.footerCols}, minmax(0, 1fr)) !important; } }` : ""}
    .hb-track { gap: ${adv.bannerGap || "14px"} !important; }
    .hb-card { width: ${pro.bannerWidth || "320px"} !important; height: ${pro.bannerHeight || "185px"} !important; box-shadow: ${bannerShadowMap[adv.bannerShadow] || bannerShadowMap.soft} !important; }
    ${adv.bannerPauseOnHover === false ? `.hb-track:hover { animation-play-state: running !important; }` : ""}
    .hb-caption { display: ${pro.showBannerCaptions === false ? "none" : "block"} !important; }
    .hb-badge { display: ${pro.showBannerBadges === false ? "none" : "inline-block"} !important; }
    header .brand img { width: ${pro.logoSize || "38px"} !important; height: ${pro.logoSize || "38px"} !important; }
    header .brand-text small { display: ${pro.showTagline === false ? "none" : "block"} !important; }
    #scrollProgress { background: ${adv.progressBarColor || "#f59e0b"} !important; height: ${adv.progressBarHeight || "3px"} !important; }
    .floating-actions { bottom: ${adv.stickyBarOffset || "80px"} !important; }
    ${waSizeMap[adv.waFloatSize] ? `.floating-actions a, .wa-float { ${waSizeMap[adv.waFloatSize]} }` : ""}
    ${adv.pulseWhatsapp ? `.floating-actions a[href*="wa.me"], .wa-float { animation: cmsWaPulse 2s infinite; }` : ""}
    ${adv.imgAspectRatio && adv.imgAspectRatio !== "auto" ? `#projectsGrid img, #galleryGrid img { aspect-ratio: ${adv.imgAspectRatio}; object-fit: ${adv.imgFitMode || "cover"}; width: 100%; }` : ""}
    #projectsGrid img, #galleryGrid img, .card img { border-radius: ${adv.imgCornerRadius || "10px"}; object-fit: ${adv.imgFitMode || "cover"}; transition: transform 0.3s ease; }
    ${adv.imgZoomHover !== false ? `#projectsGrid .card:hover img, #galleryGrid .card:hover img { transform: scale(1.04); }` : ""}
    ${adv.showProjectBadges === false ? `#projectsGrid .badge, #projectsGrid .pill { display: none !important; }` : ""}
    ${adv.showTeamCircleBadges === false ? `#homeTeamsGrid .badge, #homeTeamsGrid small { display: none !important; }` : ""}
    ${adv.compactTables ? `table th, table td { padding: 6px 8px !important; font-size: 0.82rem !important; }` : ""}
    ${adv.popupBackdropBlur !== false ? `#cmsOfferPopup { backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }` : ""}
    ${adv.promoBgColor ? `#cmsPromoBanner { background: ${adv.promoBgColor} !important; }` : ""}
    ${adv.highContrastMode ? `body:not([data-page="admin"]) { filter: contrast(1.12); }` : ""}
    ${adv.reduceMotion ? `*, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }` : ""}
    ${adv.printFriendlyMode !== false ? `@media print { header, footer, .top-bar, .floating-actions, .wa-float, #solarBotFab, #cmsBackToTop, #cmsTickerBar, #cmsCallbackBar, #cmsCookieBanner, .mobile-sticky-bar { display: none !important; } }` : ""}
    ${heroBgRule}
    ${heroAlignRule}
    ${stickyRule}
    ${floatPosRule}
    ${dividerRule}
    ${desktopColsRule}
    ${altBgRule}
    ${headerBgRule}
    ${btnStyleRule}
    ${cardHoverRule}
    ${btnHoverRule}
    ${pro.customCss || ""}
  `;

  // Default visitor color mode
  if (!isStaffPage && !localStorage.getItem("amarnath_theme_v10")) {
    document.body.classList.toggle("dark-mode", pro.defaultColorMode === "dark");
  }
  if (!isStaffPage && pro.customPageTitle && page === "home") {
    document.title = pro.customPageTitle;
  }

  // 2. SEO, OpenGraph, Verification, GA4 & JSON-LD Schema (Tab 9)
  upsertMetaTag("name", "description", adv.metaDescription);
  upsertMetaTag("name", "keywords", adv.metaKeywords);
  upsertMetaTag("property", "og:title", adv.ogTitle);
  upsertMetaTag("property", "og:description", adv.ogDescription);
  upsertMetaTag("property", "og:image", adv.ogImage);
  upsertMetaTag("name", "theme-color", adv.themeColorMeta);
  upsertMetaTag("name", "google-site-verification", adv.googleSiteVerify);
  upsertMetaTag("name", "robots", adv.robotsIndex);

  if (adv.gaMeasurementId && /^G-[A-Z0-9]+$/i.test(adv.gaMeasurementId.trim()) && !document.getElementById("cmsGa4Script")) {
    const gid = adv.gaMeasurementId.trim();
    const s = document.createElement("script");
    s.id = "cmsGa4Script";
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gid);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", gid);
  }

  let ldEl = document.getElementById("cmsLocalBusinessLd");
  if (adv.jsonLdEnabled !== false && !isStaffPage) {
    if (!ldEl) {
      ldEl = document.createElement("script");
      ldEl.id = "cmsLocalBusinessLd";
      ldEl.type = "application/ld+json";
      document.head.appendChild(ldEl);
    }
    ldEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "M/S. Amarnath Solar",
      url: "https://amarnathsolar.in",
      telephone: "+91-63706-27825",
      email: adv.customFooterEmail || "info@amarnathsolar.in",
      address: {
        "@type": "PostalAddress",
        streetAddress: adv.customFooterAddress || "Gandhichhak, Basta",
        addressLocality: "Balasore",
        addressRegion: "Odisha",
        addressCountry: "IN"
      }
    });
  } else if (ldEl) {
    ldEl.remove();
  }

  // Safe custom head meta tags (only <meta> and <link> tags parsed safely)
  if (adv.customHeadMeta && !window.__cmsCustomHeadApplied) {
    window.__cmsCustomHeadApplied = true;
    const tmp = document.createElement("div");
    tmp.innerHTML = adv.customHeadMeta;
    tmp.querySelectorAll("meta, link").forEach(node => {
      node.setAttribute("data-cms-custom", "1");
      document.head.appendChild(node.cloneNode(true));
    });
  }

  // 3. Animation & Motion Toggles
  document.body.classList.toggle("cms-no-reveal", !cfg.animations.scrollReveal);
  document.body.classList.toggle("cms-no-solar-anim", !cfg.animations.solarFlowAnim);
  document.body.classList.toggle("cms-no-progress", !cfg.animations.scrollProgressBar);
  document.body.classList.toggle("cms-no-clickable", !cfg.animations.clickableHomeCards);
  const prog = document.getElementById("scrollProgress");
  if (prog) prog.style.display = cfg.animations.scrollProgressBar ? "" : "none";

  // 4. Top Bar, Header CTA, Nav Links, 3-Dot Menu
  const topBar = document.querySelector(".top-bar");
  if (topBar) {
    topBar.style.display = cfg.ui.topBar ? "" : "none";
    if (cfg.ui.topBarText) {
      const firstSpan = topBar.querySelector(".top-bar-inner span");
      if (firstSpan) firstSpan.textContent = cfg.ui.topBarText;
    }
    topBar.querySelectorAll("span, a").forEach(sp => {
      const txt = sp.textContent || "";
      if (txt.includes("GSTIN")) sp.style.display = pro.showGstin === false ? "none" : "";
      if (sp.tagName === "A" && (sp.getAttribute("href") || "").startsWith("tel:")) {
        sp.style.display = adv.showHeaderPhone === false ? "none" : "";
      }
    });
  }

  const headerCta = document.querySelector("header .nav-links a.btn, header .nav-cta");
  if (headerCta) {
    headerCta.style.display = adv.showHeaderCta === false ? "none" : "";
    if (adv.headerCtaText) headerCta.textContent = adv.headerCtaText;
    if (adv.headerCtaHref) headerCta.setAttribute("href", adv.headerCtaHref);
  }
  const threeDotWrap = document.querySelector(".three-dot-wrap, #threeDotBtn");
  if (threeDotWrap) threeDotWrap.style.display = adv.showThreeDotMenu === false ? "none" : "";

  Object.entries(cfg.navLinks).forEach(([id, visible]) => {
    const hrefMap = { about: "about.html", services: "services.html", projects: "projects.html", gallery: "gallery.html", careers: "careers.html", contact: "contact.html" };
    const href = hrefMap[id];
    if (!href) return;
    document.querySelectorAll('.nav-links a[href="' + href + '"], .mobile-nav a[href="' + href + '"]').forEach(a => {
      if (!a.classList.contains("btn")) a.style.display = visible ? "" : "none";
    });
  });

  Object.entries(cfg.threeDotLinks).forEach(([href, visible]) => {
    document.querySelectorAll('#threeDotMenu a[href="' + href + '"]').forEach(a => {
      a.style.display = visible ? "" : "none";
    });
  });

  // 5. Footer, Address/Phone/Email Overrides, Trust Badges, Socials & Legal Note
  const footer = document.querySelector("footer");
  if (footer) {
    footer.style.display = pro.showFooter === false ? "none" : "";
    footer.querySelectorAll("div, p, li, a").forEach(el => {
      const txt = el.textContent || "";
      if (el.children.length === 0 && txt.includes("GSTIN:")) el.style.display = pro.showGstin === false ? "none" : "";
      if (el.tagName === "A" && (el.getAttribute("href") || "").startsWith("tel:")) el.style.display = adv.showFooterPhones === false ? "none" : "";
      if (el.tagName === "A" && (el.getAttribute("href") || "").startsWith("mailto:")) {
        el.style.display = adv.showFooterEmail === false ? "none" : "";
        if (adv.customFooterEmail) {
          el.textContent = adv.customFooterEmail;
          el.setAttribute("href", "mailto:" + adv.customFooterEmail);
        }
      }
      if (el.children.length === 0 && txt.includes("Gandhichhak")) {
        el.style.display = adv.showFooterAddress === false ? "none" : "";
        if (adv.customFooterAddress) el.textContent = adv.customFooterAddress;
      }
    });
    if (pro.customCopyright) {
      const cp = footer.querySelector(".footer-bottom span");
      if (cp) cp.textContent = pro.customCopyright;
    }

    // Social links strip
    let socWrap = document.getElementById("cmsFooterSocials");
    const hasSocials = pro.showSocialFooter && (pro.socialFb || pro.socialIg || pro.socialYt || adv.socialLinkedin || adv.socialMaps);
    if (hasSocials) {
      if (!socWrap) {
        socWrap = document.createElement("div");
        socWrap.id = "cmsFooterSocials";
        socWrap.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;";
        const firstCol = footer.querySelector(".footer-grid > div");
        if (firstCol) firstCol.appendChild(socWrap);
      }
      socWrap.innerHTML = [
        pro.socialFb ? `<a href="${esc(pro.socialFb)}" target="_blank" rel="noopener" style="color:#fde68a;font-size:0.82rem;font-weight:700;">Facebook ↗</a>` : "",
        pro.socialIg ? `<a href="${esc(pro.socialIg)}" target="_blank" rel="noopener" style="color:#fde68a;font-size:0.82rem;font-weight:700;">Instagram ↗</a>` : "",
        pro.socialYt ? `<a href="${esc(pro.socialYt)}" target="_blank" rel="noopener" style="color:#fde68a;font-size:0.82rem;font-weight:700;">YouTube ↗</a>` : "",
        adv.socialLinkedin ? `<a href="${esc(adv.socialLinkedin)}" target="_blank" rel="noopener" style="color:#fde68a;font-size:0.82rem;font-weight:700;">LinkedIn ↗</a>` : "",
        adv.socialMaps ? `<a href="${esc(adv.socialMaps)}" target="_blank" rel="noopener" style="color:#fde68a;font-size:0.82rem;font-weight:700;">Google Maps ↗</a>` : ""
      ].filter(Boolean).join("");
    } else if (socWrap) {
      socWrap.remove();
    }

    // Trust badges strip
    let trustEl = document.getElementById("cmsTrustBadges");
    if (adv.showTrustBadges && adv.trustBadgeText) {
      if (!trustEl) {
        trustEl = document.createElement("div");
        trustEl.id = "cmsTrustBadges";
        trustEl.className = "cms-trust-strip";
        footer.prepend(trustEl);
      }
      const items = adv.trustBadgeText.split(",").map(s => s.trim()).filter(Boolean);
      trustEl.innerHTML = items.map(t => `<span class="cms-trust-pill">✓ ${esc(t)}</span>`).join("");
    } else if (trustEl) {
      trustEl.remove();
    }

    // Custom Footer Disclaimer Note
    let noteEl = document.getElementById("cmsFooterNote");
    if (adv.customFooterNote) {
      if (!noteEl) {
        noteEl = document.createElement("div");
        noteEl.id = "cmsFooterNote";
        noteEl.style.cssText = "text-align:center;font-size:0.76rem;opacity:0.8;padding:8px 16px 14px;max-width:960px;margin:0 auto;";
        footer.appendChild(noteEl);
      }
      noteEl.textContent = adv.customFooterNote;
    } else if (noteEl) {
      noteEl.remove();
    }
  }

  // 6. Floating Widgets & Custom Labels/WhatsApp Message
  const waFloat = document.querySelector(".wa-float, a.floating-wa, .floating-actions a[href*='wa.me']");
  if (waFloat) {
    waFloat.style.display = cfg.ui.showWhatsappFloat ? "" : "none";
    if (pro.waBtnLabel) waFloat.textContent = "💬 " + pro.waBtnLabel;
    if (pro.waCustomMsg) {
      const base = (waFloat.getAttribute("href") || "https://wa.me/916370627825").split("?")[0];
      waFloat.setAttribute("href", base + "?text=" + encodeURIComponent(pro.waCustomMsg));
    }
  }
  const callFloat = document.querySelector(".call-float, .floating-actions a[href^='tel:']");
  if (callFloat) {
    callFloat.style.display = cfg.ui.showCallFloat ? "" : "none";
    if (pro.callBtnLabel) callFloat.textContent = "📞 " + pro.callBtnLabel;
  }
  const botBtn = document.getElementById("solarBotFab");
  if (botBtn) botBtn.style.display = cfg.ui.showSolarBot ? "" : "none";
  const darkBtn = document.getElementById("themeToggleBtn");
  if (darkBtn) darkBtn.style.display = cfg.ui.showDarkToggle ? "" : "none";
  document.querySelectorAll(".lang-switcher").forEach(el => { el.style.display = cfg.ui.showLangSwitcher ? "" : "none"; });
  const stickyBar = document.querySelector(".mobile-sticky-bar");
  if (stickyBar) stickyBar.style.display = cfg.ui.showMobileStickyBar ? "" : "none";

  // 7. Image Protection, Lazy Loading, Drag Block, External Links & Watermark
  if (adv.lazyLoadImages !== false) {
    document.querySelectorAll("img:not([loading])").forEach(img => img.setAttribute("loading", "lazy"));
  }
  if (adv.disableImgDrag && !isStaffPage) {
    document.querySelectorAll("img").forEach(img => img.setAttribute("draggable", "false"));
  }
  if (adv.externalLinksNewTab !== false) {
    document.querySelectorAll('a[href^="http"]').forEach(a => {
      if (!a.href.includes(location.hostname)) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      }
    });
  }
  if (pro.protectImages && !window.__cmsImgProtectBound) {
    window.__cmsImgProtectBound = true;
    document.addEventListener("contextmenu", (e) => {
      if (window.__AMARNATH_CMS__?.pro?.protectImages && e.target.tagName === "IMG") e.preventDefault();
    });
  }

  // Gallery corner watermark badge
  document.querySelectorAll("#galleryGrid .card, .gallery-card").forEach(card => {
    let wm = card.querySelector(".cms-img-wm");
    if (adv.imgWatermarkText) {
      if (!wm) {
        card.style.position = "relative";
        wm = document.createElement("span");
        wm.className = "cms-img-wm";
        card.appendChild(wm);
      }
      wm.textContent = adv.imgWatermarkText;
    } else if (wm) {
      wm.remove();
    }
  });

  // 8. Announcement Ticker Bar (Tab 8)
  let ticker = document.getElementById("cmsTickerBar");
  if (adv.tickerEnabled && adv.tickerText && !isStaffPage) {
    if (!ticker) {
      ticker = document.createElement("div");
      ticker.id = "cmsTickerBar";
      const headerEl = document.querySelector("header");
      if (headerEl && headerEl.nextSibling) headerEl.parentNode.insertBefore(ticker, headerEl.nextSibling);
      else document.body.prepend(ticker);
    }
    ticker.style.background = adv.tickerBg || "#fef3c7";
    ticker.innerHTML = `<div class="cms-ticker-inner"><span>${esc(adv.tickerText)}</span></div>`;
  } else if (ticker) {
    ticker.remove();
  }

  // 9. Quick Callback Strip (Tab 8)
  let cbBar = document.getElementById("cmsCallbackBar");
  if (adv.callbackBarEnabled && !isStaffPage) {
    if (!cbBar) {
      cbBar = document.createElement("div");
      cbBar.id = "cmsCallbackBar";
      if (footer && footer.parentNode) footer.parentNode.insertBefore(cbBar, footer);
      else document.body.appendChild(cbBar);
    }
    cbBar.innerHTML = `
      <div class="container" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <strong style="color:#ffffff;font-size:0.95rem;">📞 ${esc(adv.callbackBarText || "Request a Free Rooftop Solar Callback")}</strong>
        <a href="contact.html" class="btn btn-accent btn-sm">${esc(adv.callbackBarBtn || "Request Free Callback")} →</a>
      </div>
    `;
  } else if (cbBar) {
    cbBar.remove();
  }

  // 10. Reading Progress Percentage Pill (Tab 10)
  let readPill = document.getElementById("cmsReadPill");
  if (adv.showReadingProgress && !isStaffPage) {
    if (!readPill) {
      readPill = document.createElement("div");
      readPill.id = "cmsReadPill";
      readPill.textContent = "0%";
      document.body.appendChild(readPill);
      window.addEventListener("scroll", () => {
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.round(((window.scrollY || 0) / docH) * 100));
        readPill.textContent = pct + "%";
        readPill.style.opacity = pct > 3 ? "1" : "0";
      }, { passive: true });
    }
  } else if (readPill) {
    readPill.remove();
  }

  // 11. Cookie / Privacy Banner (Tab 10)
  let cookieEl = document.getElementById("cmsCookieBanner");
  if (adv.cookieBannerEnabled && !isStaffPage && localStorage.getItem("amarnath_cookie_ok") !== "1") {
    if (!cookieEl) {
      cookieEl = document.createElement("div");
      cookieEl.id = "cmsCookieBanner";
      document.body.appendChild(cookieEl);
    }
    cookieEl.innerHTML = `
      <span>${esc(adv.cookieBannerText || "We use essential cookies for a fast experience.")}</span>
      <button type="button" class="btn btn-accent btn-sm" onclick="localStorage.setItem('amarnath_cookie_ok','1');this.closest('#cmsCookieBanner').remove();">Accept</button>
    `;
  } else if (cookieEl) {
    cookieEl.remove();
  }

  // 12. Back-to-Top Floating Button
  let btt = document.getElementById("cmsBackToTop");
  if (pro.showBackToTop && !isStaffPage) {
    if (!btt) {
      btt = document.createElement("button");
      btt.id = "cmsBackToTop";
      btt.type = "button";
      btt.title = "Back to Top";
      btt.textContent = "↑";
      btt.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
      document.body.appendChild(btt);
      window.addEventListener("scroll", () => {
        btt.classList.toggle("visible", (window.scrollY || 0) > 360);
      }, { passive: true });
    }
  } else if (btt) {
    btt.remove();
  }

  // 13. Maintenance Mode Overlay (Public Pages Only)
  let maint = document.getElementById("cmsMaintOverlay");
  if (pro.maintenanceMode && !isStaffPage) {
    if (!maint) {
      maint = document.createElement("div");
      maint.id = "cmsMaintOverlay";
      document.body.appendChild(maint);
    }
    maint.innerHTML = `
      <div class="cms-maint-box">
        <div style="font-size:2.4rem;margin-bottom:8px;">☀️</div>
        <h2 style="color:#0f4c3a;margin:0 0 10px;">M/S. Amarnath Solar</h2>
        <p style="color:#334155;font-size:0.95rem;margin-bottom:18px;">${esc(pro.maintenanceMsg || "Site maintenance in progress.")}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <a href="tel:+916370627825" class="btn btn-accent">📞 Call +91 63706 27825</a>
          <a href="admin.html" class="btn btn-outline btn-sm">Admin Login</a>
        </div>
      </div>
    `;
  } else if (maint) {
    maint.remove();
  }

  // 14. Home Page Specific: Sections Order, Show/Hide, Hero Overrides, Limits, Carousel, Promo & Popup
  if (page === "home") {
    const container = document.getElementById("homeSectionsRoot");
    if (container) {
      cfg.sectionOrder.forEach(secKey => {
        const el = container.querySelector('[data-cms-sec="' + secKey + '"]');
        if (el) {
          container.appendChild(el);
          if (secKey === "banners") {
            if (!cfg.sections.banners) el.style.display = "none";
          } else {
            el.style.display = cfg.sections[secKey] ? "" : "none";
          }
        }
      });

      // Hero text, stats & urgency pill overrides
      const heroSec = container.querySelector('[data-cms-sec="hero"]');
      if (heroSec) {
        const h1 = heroSec.querySelector("h1");
        if (adv.heroHeadlineOverride && h1) h1.textContent = adv.heroHeadlineOverride;
        const subP = heroSec.querySelector("p");
        if (adv.heroSubOverride && subP) subP.textContent = adv.heroSubOverride;
        const badge = heroSec.querySelector(".hero-badge, .badge");
        if (adv.heroBadgeText && badge) badge.textContent = adv.heroBadgeText;
        const statsCard = heroSec.querySelector(".hero-card, .hero-stats");
        if (statsCard) {
          statsCard.style.display = adv.showHeroStats === false ? "none" : "";
          const statHeads = statsCard.querySelectorAll("h3, strong");
          if (adv.heroStat1 && statHeads[0]) statHeads[0].textContent = adv.heroStat1;
          if (adv.heroStat2 && statHeads[1]) statHeads[1].textContent = adv.heroStat2;
        }
        let urg = document.getElementById("cmsUrgencyPill");
        if (adv.urgencyBadgeText) {
          if (!urg) {
            urg = document.createElement("div");
            urg.id = "cmsUrgencyPill";
            urg.className = "cms-urgency-pill";
            const actions = heroSec.querySelector(".hero-actions");
            if (actions && actions.parentNode) actions.parentNode.insertBefore(urg, actions);
          }
          urg.textContent = "🔥 " + adv.urgencyBadgeText;
        } else if (urg) {
          urg.remove();
        }
      }

      // Carousel UI controls & Auto-play
      const pBtn = document.getElementById("fnPrevBtn");
      const nBtn = document.getElementById("fnNextBtn");
      const dots = document.getElementById("fnDots");
      const cnt = document.getElementById("fnSlideCounter");
      if (pBtn) pBtn.style.display = pro.showCarouselArrows === false ? "none" : "";
      if (nBtn) nBtn.style.display = pro.showCarouselArrows === false ? "none" : "";
      if (dots) dots.style.display = pro.showCarouselDots === false ? "none" : "";
      if (cnt) cnt.style.display = pro.showCarouselCounter === false ? "none" : "";

      if (__cmsToolsTimer) { clearInterval(__cmsToolsTimer); __cmsToolsTimer = null; }
      if (pro.toolsAutoPlay && nBtn) {
        const ms = Math.max(2000, Number(pro.toolsIntervalSec || 5) * 1000);
        __cmsToolsTimer = setInterval(() => {
          if (document.visibilityState === "visible") nBtn.click();
        }, ms);
      }

      // Max item display limits on Home Page grids
      const applyLimit = (gridId, limitVal) => {
        const g = document.getElementById(gridId);
        if (!g) return;
        const lim = limitVal === "all" ? 9999 : Number(limitVal);
        Array.from(g.children).forEach((ch, idx) => { ch.style.display = idx < lim ? "" : "none"; });
      };
      applyLimit("projectsGrid", pro.homeProjectsLimit);
      applyLimit("galleryGrid", pro.homeGalleryLimit);
      applyLimit("homeTeamsGrid", pro.homeTeamsLimit);

      // Promo Banner Strip
      let promoEl = document.getElementById("cmsPromoBanner");
      if (cfg.promo && cfg.promo.enabled && (cfg.promo.title || cfg.promo.text)) {
        if (!promoEl) {
          promoEl = document.createElement("div");
          promoEl.id = "cmsPromoBanner";
          promoEl.className = "cms-promo-strip";
          const heroEl = container.querySelector('[data-cms-sec="hero"]');
          if (heroEl && heroEl.nextSibling) container.insertBefore(promoEl, heroEl.nextSibling);
          else container.prepend(promoEl);
        }
        promoEl.innerHTML = `
          <div class="cms-promo-inner">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              ${cfg.promo.badge ? `<span class="cms-promo-badge">${esc(cfg.promo.badge)}</span>` : ""}
              <strong>${esc(cfg.promo.title)}</strong>
              <span>${esc(cfg.promo.text)}</span>
            </div>
            ${cfg.promo.btnText ? `<a href="${esc(cfg.promo.btnHref || "contact.html")}" class="btn btn-sm btn-accent">${esc(cfg.promo.btnText)} →</a>` : ""}
          </div>
        `;
        promoEl.style.display = "block";
      } else if (promoEl) {
        promoEl.style.display = "none";
      }

      // Custom Headings & Hero CTA Texts
      const setHeading = (sec, text) => {
        if (!text) return;
        const h = container.querySelector('[data-cms-sec="' + sec + '"] h2');
        if (h) h.textContent = text;
      };
      setHeading("tools", cfg.texts.toolsHeading);
      setHeading("animation", cfg.texts.animHeading);
      setHeading("steps", cfg.texts.stepsHeading);
      setHeading("projects", cfg.texts.projectsHeading);
      setHeading("testimonials", cfg.texts.testimonialsHeading);
      setHeading("gallery", cfg.texts.galleryHeading);
      setHeading("teams", cfg.texts.teamsHeading);
      const heroBtns = container.querySelectorAll('.hero-actions a');
      if (cfg.texts.heroBtn1Text && heroBtns[0]) heroBtns[0].textContent = cfg.texts.heroBtn1Text;
      if (cfg.texts.heroBtn2Text && heroBtns[1]) heroBtns[1].textContent = cfg.texts.heroBtn2Text;
    }

    // Welcome / Festival Offer Popup Modal
    if (pro.popupEnabled && !pro.maintenanceMode && !window.__cmsPopupScheduled) {
      const alreadyShown = pro.popupOncePerSession && sessionStorage.getItem("amarnath_cms_popup_seen") === "1";
      if (!alreadyShown) {
        window.__cmsPopupScheduled = true;
        setTimeout(() => {
          if (document.getElementById("cmsOfferPopup")) return;
          const pop = document.createElement("div");
          pop.id = "cmsOfferPopup";
          pop.innerHTML = `
            <div class="cms-popup-card">
              <button type="button" class="cms-popup-close" onclick="this.closest('#cmsOfferPopup').remove()">✕</button>
              <span class="cms-promo-badge" style="margin-bottom:10px;display:inline-block;">M/S. AMARNATH SOLAR</span>
              <h3 style="color:var(--primary);margin:0 0 8px;">${esc(pro.popupTitle)}</h3>
              <p style="color:#475569;font-size:0.9rem;margin-bottom:16px;">${esc(pro.popupMessage)}</p>
              <a href="${esc(pro.popupBtnHref || "contact.html")}" class="btn btn-accent" style="width:100%;text-align:center;">${esc(pro.popupBtnText || "Book Now")} →</a>
            </div>
          `;
          pop.addEventListener("click", (e) => { if (e.target === pop) pop.remove(); });
          document.body.appendChild(pop);
          sessionStorage.setItem("amarnath_cms_popup_seen", "1");
        }, Math.max(500, Number(pro.popupDelaySec || 3) * 1000));
      }
    }
  }
}

// ================= ADMIN WEBSITE MANAGER STUDIO (10 ORGANIZED TABS • 170+ LIVE CONTROLS) =================
function cmsSel(id, label, current, options) {
  return `
    <div class="form-group cms-field">
      <label for="${id}">${label}</label>
      <select id="${id}">
        ${options.map(([v, t]) => `<option value="${v}" ${String(current) === String(v) ? "selected" : ""}>${t}</option>`).join("")}
      </select>
    </div>
  `;
}

function cmsTxt(id, label, current, placeholder = "", type = "text") {
  return `
    <div class="form-group cms-field">
      <label for="${id}">${label}</label>
      <input type="${type}" id="${id}" value="${esc(current || "")}" placeholder="${esc(placeholder)}" ${type === "color" ? 'style="height:40px;padding:2px;"' : ""} />
    </div>
  `;
}

function cmsChk(id, label, checked) {
  return `<label class="cms-chip-chk cms-field"><input type="checkbox" id="${id}" ${checked ? "checked" : ""} /> <span>${label}</span></label>`;
}

function renderAdminWebsiteManager() {
  const mount = document.getElementById("cmsManagerMount");
  if (!mount) return;
  const cfg = getCmsConfig();
  const pro = cfg.pro;
  const adv = cfg.adv;
  const activeTab = window.__cmsActiveStudioTab || "layout";

  const sectionsHtml = cfg.sectionOrder.map((key, idx) => `
    <div class="cms-row-item cms-field">
      <label class="cms-switch-label">
        <input type="checkbox" class="cms-sec-toggle" data-sec="${key}" ${cfg.sections[key] ? "checked" : ""} />
        <span><strong>${idx + 1}. ${CMS_SECTION_LABELS[key] || key}</strong></span>
      </label>
      <div style="display:flex;gap:5px;">
        <button type="button" class="btn btn-sm btn-outline" onclick="cmsMoveSection(${idx}, -1)">↑</button>
        <button type="button" class="btn btn-sm btn-outline" onclick="cmsMoveSection(${idx}, 1)">↓</button>
      </div>
    </div>
  `).join("");

  const navItems = [["about", "About"], ["services", "Services"], ["projects", "Projects"], ["gallery", "Gallery"], ["careers", "Careers"], ["contact", "Contact"]];
  const tdItems = [
    ["employees.html", "Employees Corner"], ["duty-roster.html", "Duty Roster"],
    ["attendant.html", "Attendant Portal"], ["hr.html", "HR Portal"],
    ["accountant.html", "Accountant Portal"], ["admin.html", "Admin Console"]
  ];

  const tabsBarHtml = CMS_STUDIO_TABS.map(t => `
    <button type="button" class="cms-studio-tab ${activeTab === t.id ? "active" : ""}" data-cms-tab="${t.id}" onclick="switchCmsStudioTab('${t.id}')">
      <span>${t.icon} ${t.label}</span>
      <span class="cms-tab-badge">${t.count}</span>
    </button>
  `).join("");

  mount.innerHTML = `
    <div class="cms-studio-header">
      <div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <h3 style="color:var(--primary);margin:0;">Website Manager Enterprise Studio</h3>
          <span class="cms-live-pill">170+ Live Controls • 10 Tabs</span>
        </div>
        <small style="color:var(--muted);">Every setting is organized tab-by-tab and syncs directly to Cloudflare Cloud.</small>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <input type="search" id="cmsStudioSearch" class="cms-search-input" placeholder="🔍 Search any setting (e.g. shadow, SEO, WhatsApp)..." oninput="filterCmsStudioSettings(this.value)" />
        <button type="button" class="btn btn-accent btn-sm" onclick="saveCmsFromAdminForm()">💾 Save & Publish Live</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="exportCmsConfigJson()">⬇ Export</button>
        <button type="button" class="btn btn-outline btn-sm" onclick="document.getElementById('cmsImportInput').click()">⬆ Import</button>
        <input type="file" id="cmsImportInput" accept=".json" style="display:none;" onchange="importCmsConfigJson(event)" />
        <button type="button" class="btn btn-outline btn-sm" onclick="resetCmsToDefaults()">↺ Reset All</button>
      </div>
    </div>

    <div id="cmsSearchStatus" class="cms-search-status" style="display:none;"></div>

    <div class="cms-studio-tabs" role="tablist">${tabsBarHtml}</div>

    <!-- TAB 1: LAYOUT & SECTIONS -->
    <div class="cms-studio-panel ${activeTab === "layout" ? "active" : ""}" data-cms-panel="layout">
      <div class="cms-group-card">
        <h4>🏠 Home Page Sections — Show / Hide & Drag Order</h4>
        <div class="cms-acc-body">${sectionsHtml}</div>
      </div>
      <div class="cms-group-card">
        <h4>📐 Container, Grid & Card Geometry</h4>
        <div class="grid-3">
          ${cmsSel("proMaxWidth", "Max Page Width", pro.maxPageWidth, [["1180px","Standard (1180px)"],["1320px","Wide (1320px)"],["1480px","Ultra-Wide (1480px)"]])}
          ${cmsSel("proSpacing", "Section Vertical Spacing", pro.sectionSpacing, [["compact","Compact"],["balanced","Balanced"],["spacious","Spacious"]])}
          ${cmsSel("advGridGap", "Grid Card Gap", adv.gridGap, [["14px","Compact (14px)"],["20px","Standard (20px)"],["28px","Spacious (28px)"]])}
          ${cmsSel("proCardRadius", "Card Corner Radius", pro.cardRadius, [["6px","Sharp (6px)"],["12px","Classic (12px)"],["14px","Modern (14px)"],["22px","Rounded (22px)"]])}
          ${cmsSel("advCardPadding", "Card Inner Padding", adv.cardPadding, [["14px","Tight (14px)"],["20px","Standard (20px)"],["28px","Plush (28px)"]])}
          ${cmsSel("advCardBorderW", "Card Border Thickness", adv.cardBorderWidth, [["0px","Borderless (0px)"],["1px","Crisp (1px)"],["2px","Bold (2px)"]])}
          ${cmsSel("proCardShadow", "Card Shadow Depth", pro.cardShadow, [["flat","Flat / Clean"],["soft","Soft Corporate"],["elevated","Elevated 3D"]])}
          ${cmsSel("proBtnRadius", "Button Corner Shape", pro.btnRadius, [["6px","Square (6px)"],["10px","Rounded (10px)"],["999px","Full Pill"]])}
          ${cmsSel("advDesktopCols", "Desktop Grid Columns", adv.desktopCols, [["auto","Auto Responsive"],["2","2 Columns"],["3","3 Columns"],["4","4 Columns"]])}
          ${cmsSel("advSectionDivider", "Section Divider Line", adv.sectionDivider, [["none","None"],["subtle","Subtle Hairline"],["accent","Golden Accent Line"]])}
          ${cmsSel("advHeroMinH", "Hero Section Min-Height", adv.heroMinHeight, [["auto","Auto Fit"],["440px","Medium (440px)"],["560px","Tall Showcase (560px)"]])}
          ${cmsSel("advMobilePad", "Mobile Side Padding", adv.mobilePadding, [["12px","Compact (12px)"],["16px","Standard (16px)"],["22px","Wide (22px)"]])}
          ${cmsSel("advAltBg", "Alternate Section Shading", adv.altBgStyle, [["subtle","Subtle Gray"],["tinted","Brand Soft Tint"],["flat","Pure Flat"]])}
          ${cmsSel("advStickyOffset", "Floating Buttons Clearance", adv.stickyBarOffset, [["72px","Low (72px)"],["80px","Standard (80px)"],["110px","High (110px)"]])}
        </div>
        <div class="cms-check-inline" style="margin-top:10px;">
          ${cmsChk("advCompactTables", "Compact Mobile Tables Mode", adv.compactTables)}
        </div>
      </div>
    </div>

    <!-- TAB 2: COLORS & THEME -->
    <div class="cms-studio-panel ${activeTab === "colors" ? "active" : ""}" data-cms-panel="colors">
      <div class="cms-group-card">
        <h4>🎨 1-Click Corporate Brand Presets</h4>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <button type="button" class="btn btn-sm btn-outline" onclick="applyCmsPreset('#0f4c3a','#f59e0b','#065f46')">🌿 Emerald Solar</button>
          <button type="button" class="btn btn-sm btn-outline" onclick="applyCmsPreset('#1e3a8a','#f59e0b','#1d4ed8')">🌊 Royal Navy</button>
          <button type="button" class="btn btn-sm btn-outline" onclick="applyCmsPreset('#9a3412','#eab308','#c2410c')">☀️ Saffron Energy</button>
          <button type="button" class="btn btn-sm btn-outline" onclick="applyCmsPreset('#0f172a','#10b981','#334155')">🖤 Executive Slate</button>
          <button type="button" class="btn btn-sm btn-outline" onclick="applyCmsPreset('#14532d','#84cc16','#166534')">🌱 Eco Lime</button>
        </div>
        <div class="grid-3">
          ${cmsTxt("cmsColPrimary", "Primary Brand Color", cfg.theme.primary, "", "color")}
          ${cmsTxt("cmsColAccent", "Accent / CTA Color", cfg.theme.accent, "", "color")}
          ${cmsTxt("advSecondaryCol", "Secondary Gradient Color", adv.secondaryColor, "", "color")}
          ${cmsTxt("advSelectionCol", "Text Highlight Selection Color", adv.selectionColor, "", "color")}
          ${cmsSel("proDefaultMode", "Default Visitor Theme Mode", pro.defaultColorMode, [["light","Light Mode"],["dark","Dark Mode"]])}
          ${cmsSel("proSurface", "Page Background Surface", pro.surfaceTint, [["white","Pure White"],["cream","Warm Cream"],["slate","Cool Slate"]])}
          ${cmsSel("proHeroStyle", "Hero Gradient Backdrop", pro.heroStyle, [["emerald","Emerald Solar"],["navy","Midnight Navy"],["sunset","Solar Sunset"],["charcoal","Executive Charcoal"]])}
          ${cmsSel("advHeaderBg", "Header Surface Style", adv.headerBgStyle, [["solid","Solid White"],["glass","Frosted Glass Blur"],["tinted","Soft Brand Tint"]])}
          ${cmsSel("advBtnStyle", "Button Fill Style", adv.btnStyle, [["solid","Solid Corporate"],["gradient","Vibrant Gradient"],["outline-bold","Bold Accent Outline"]])}
        </div>
      </div>
      <div class="cms-group-card">
        <h4>🖌️ Fine-Grained Color Overrides (Leave Blank for Auto)</h4>
        <div class="grid-3">
          ${cmsTxt("advBodyTextCol", "Body Text Color (Hex)", adv.bodyTextColor, "#1e293b")}
          ${cmsTxt("advMutedTextCol", "Muted Subtitle Color (Hex)", adv.mutedTextColor, "#64748b")}
          ${cmsTxt("advCardBgCol", "Card Background Color (Hex)", adv.cardBgColor, "#ffffff")}
          ${cmsTxt("advLinkCol", "Text Link Color (Hex)", adv.linkColor, "#0f4c3a")}
          ${cmsTxt("advTopBarBg", "Top Bar Background (Hex)", adv.topBarBgColor, "#064e3b")}
          ${cmsTxt("advFooterBg", "Footer Background (Hex)", adv.footerBgColor, "#0b2e23")}
        </div>
      </div>
    </div>

    <!-- TAB 3: TYPOGRAPHY & HERO -->
    <div class="cms-studio-panel ${activeTab === "typo" ? "active" : ""}" data-cms-panel="typo">
      <div class="cms-group-card">
        <h4>🔤 Font & Readability Controls</h4>
        <div class="grid-3">
          ${cmsSel("proFontFamily", "Font Family", pro.fontFamily, [["system","Modern Sans"],["geometric","Geometric Sans"],["serif","Editorial Serif"],["rounded","Soft Rounded"]])}
          ${cmsSel("cmsFontScale", "Global Font Size Scale", cfg.theme.fontScale, [["0.95","Compact (95%)"],["1","Standard (100%)"],["1.06","Large (106%)"]])}
          ${cmsSel("proHeadingWeight", "Heading Weight", pro.headingWeight, [["700","Bold (700)"],["800","Extra-Bold (800)"],["900","Heavy (900)"]])}
          ${cmsSel("advLineHeight", "Body Line Spacing", adv.lineHeight, [["1.45","Tight (1.45)"],["1.6","Comfortable (1.6)"],["1.85","Relaxed (1.85)"]])}
          ${cmsSel("advLetterSpace", "Heading Letter Spacing", adv.letterSpacing, [["-0.02em","Tight (-0.02em)"],["0em","Normal (0em)"],["0.03em","Wide (+0.03em)"]])}
          ${cmsSel("advHeadTransform", "Heading Text Case", adv.headingTransform, [["none","Natural Case"],["uppercase","UPPERCASE"],["capitalize","Title Case"]])}
          ${cmsSel("proHeroAlign", "Hero Text Alignment", pro.heroAlign, [["left","Left Aligned"],["center","Center Aligned"]])}
          ${cmsSel("advHeroTitleSize", "Hero Headline Size", adv.heroTitleSize, [["default","Responsive Default"],["2.1rem","Compact (2.1rem)"],["2.6rem","Standard (2.6rem)"],["3.2rem","Bold Display (3.2rem)"]])}
        </div>
        <div class="cms-check-inline" style="margin-top:10px;">
          ${cmsChk("advShowHeroStats", "Show Hero Right Stats Card", adv.showHeroStats !== false)}
        </div>
      </div>
      <div class="cms-group-card">
        <h4>✍️ Live Hero & Home Section Headings Editor (Leave Blank for Default)</h4>
        <div class="grid-2">
          ${cmsTxt("advHeroBadge", "Hero Top Badge Override", adv.heroBadgeText, "GST Registered • Gandhichhak, Basta, Balasore")}
          ${cmsTxt("advHeroHeadline", "Hero Main Headline Override", adv.heroHeadlineOverride, "Powering Odisha Homes & Industries...")}
          ${cmsTxt("advHeroSub", "Hero Subtitle Paragraph Override", adv.heroSubOverride, "Led by CEO Mr. Arupananda Pradhan...")}
          ${cmsTxt("advHeroStat1", "Hero Stat #1 Headline Override", adv.heroStat1, "Up to ₹78,000")}
          ${cmsTxt("advHeroStat2", "Hero Stat #2 Headline Override", adv.heroStat2, "250+ Workforce")}
        </div>
        <div class="grid-3" style="margin-top:10px;">
          ${cmsTxt("cmsTxtHeroBtn1", "Hero Primary Button", cfg.texts.heroBtn1Text, "Book Free Site Survey")}
          ${cmsTxt("cmsTxtHeroBtn2", "Hero Secondary Button", cfg.texts.heroBtn2Text, "Savings & EMI Calculator")}
          ${cmsTxt("cmsTxtToolsH", "Tools Deck Heading", cfg.texts.toolsHeading)}
          ${cmsTxt("cmsTxtAnimH", "Solar Animation Heading", cfg.texts.animHeading)}
          ${cmsTxt("cmsTxtStepsH", "6-Step Process Heading", cfg.texts.stepsHeading)}
          ${cmsTxt("cmsTxtProjH", "Projects Heading", cfg.texts.projectsHeading)}
          ${cmsTxt("cmsTxtTestH", "Testimonials Heading", cfg.texts.testimonialsHeading)}
          ${cmsTxt("cmsTxtGalH", "Gallery Heading", cfg.texts.galleryHeading)}
          ${cmsTxt("cmsTxtTeamsH", "Field Teams Heading", cfg.texts.teamsHeading)}
        </div>
      </div>
    </div>

    <!-- TAB 4: MOTION & EFFECTS -->
    <div class="cms-studio-panel ${activeTab === "motion" ? "active" : ""}" data-cms-panel="motion">
      <div class="cms-group-card">
        <h4>✨ Core Animations & Interactive Motion</h4>
        <div class="cms-check-inline" style="margin-bottom:14px;">
          ${cmsChk("cmsAnimReveal", "Scroll Reveal Animations", cfg.animations.scrollReveal)}
          ${cmsChk("cmsAnimSolar", "Live Solar Energy Flow Anim", cfg.animations.solarFlowAnim)}
          ${cmsChk("cmsAnimProg", "Top Scroll Progress Bar", cfg.animations.scrollProgressBar)}
          ${cmsChk("cmsAnimBanner", "Homepage Banner Auto-Scroll", cfg.animations.bannerAutoScroll)}
          ${cmsChk("advBannerPause", "Pause Banner on Hover/Touch", adv.bannerPauseOnHover !== false)}
          ${cmsChk("cmsAnimSwipe", "Left/Right Tab Swipe Gesture", cfg.animations.tabSwipe)}
          ${cmsChk("cmsAnimClick", "Clickable Home Elements", cfg.animations.clickableHomeCards)}
          ${cmsChk("proToolsAuto", "Auto-Play Solar Tools Deck", pro.toolsAutoPlay)}
          ${cmsChk("advSmoothScroll", "Smooth Anchor Scrolling", adv.smoothScroll !== false)}
          ${cmsChk("advPulseWa", "Gentle Pulse on WhatsApp Button", adv.pulseWhatsapp)}
          ${cmsChk("advPageFade", "Smooth Page Load Fade-In", adv.pageFadeIn)}
          ${cmsChk("advReduceMotion", "Accessibility Reduced-Motion Mode", adv.reduceMotion)}
        </div>
        <div class="grid-3">
          ${cmsSel("advCardHover", "Card Hover Effect", adv.cardHoverEffect, [["lift","Smooth Lift"],["glow","Golden Accent Glow"],["scale","Subtle Zoom"],["none","No Hover Motion"]])}
          ${cmsSel("advBtnHover", "Button Hover Effect", adv.btnHoverEffect, [["lift","Smooth Lift"],["shine","Bright Glow Shine"],["none","Static"]])}
          ${cmsSel("advTransSpeed", "UI Animation Speed", adv.transitionSpeed, [["0.15s","Snappy (0.15s)"],["0.25s","Smooth (0.25s)"],["0.45s","Gentle (0.45s)"]])}
          ${cmsSel("cmsBannerSpeed", "Banner Scroll Speed", cfg.animations.bannerSpeed, [["slow","Slow"],["medium","Medium"],["fast","Fast"]])}
          ${cmsSel("cmsBannerDir", "Banner Scroll Direction", cfg.animations.bannerDir, [["ltr","Left → Right"],["rtl","Right → Left"]])}
          ${cmsSel("proToolsInterval", "Tools Auto-Play Interval", pro.toolsIntervalSec, [["3","Every 3 sec"],["5","Every 5 sec"],["8","Every 8 sec"]])}
          ${cmsTxt("advProgColor", "Scroll Progress Bar Color", adv.progressBarColor, "", "color")}
          ${cmsSel("advProgHeight", "Scroll Progress Bar Height", adv.progressBarHeight, [["2px","Thin (2px)"],["3px","Standard (3px)"],["5px","Bold (5px)"]])}
        </div>
      </div>
    </div>

    <!-- TAB 5: HEADER & MENUS -->
    <div class="cms-studio-panel ${activeTab === "header" ? "active" : ""}" data-cms-panel="header">
      <div class="cms-group-card">
        <h4>🧭 Top Navigation & 3-Dot Staff Portal Visibility</h4>
        <div class="cms-sublabel">Public Navigation Links</div>
        <div class="cms-check-inline" style="margin-bottom:12px;">
          ${navItems.map(([k, lbl]) => `<label class="cms-chip-chk cms-field"><input type="checkbox" class="cms-nav-chk" data-nav="${k}" ${cfg.navLinks[k] ? "checked" : ""} /> <span>${lbl}</span></label>`).join("")}
        </div>
        <div class="cms-sublabel">3-Dot (⋮) Internal Portals Menu</div>
        <div class="cms-check-inline" style="margin-bottom:12px;">
          ${tdItems.map(([k, lbl]) => `<label class="cms-chip-chk cms-field"><input type="checkbox" class="cms-td-chk" data-td="${k}" ${cfg.threeDotLinks[k] ? "checked" : ""} /> <span>${lbl}</span></label>`).join("")}
        </div>
        <div class="cms-sublabel">Header & Top Bar Elements</div>
        <div class="cms-check-inline">
          ${cmsChk("proStickyHeader", "Sticky Top Header", pro.stickyHeader !== false)}
          ${cmsChk("cmsUiTopBar", "Show Top Announcement Bar", cfg.ui.topBar)}
          ${cmsChk("advShowHeaderPhone", "Show Phone in Top Bar", adv.showHeaderPhone !== false)}
          ${cmsChk("proShowTagline", "Show Brand Tagline", pro.showTagline !== false)}
          ${cmsChk("proShowGstin", "Show GSTIN Badge", pro.showGstin !== false)}
          ${cmsChk("cmsUiDark", "Show Dark/Light Toggle", cfg.ui.showDarkToggle)}
          ${cmsChk("cmsUiLang", "Show EN/Odia Switcher", cfg.ui.showLangSwitcher)}
          ${cmsChk("advShowHeaderCta", "Show Header CTA Button", adv.showHeaderCta !== false)}
          ${cmsChk("advShowThreeDot", "Show 3-Dot Staff Menu", adv.showThreeDotMenu !== false)}
        </div>
      </div>
      <div class="cms-group-card">
        <h4>⚙️ Header Dimensions, CTA & Mobile Menu</h4>
        <div class="grid-3">
          ${cmsSel("proLogoSize", "Header Logo Size", pro.logoSize, [["32px","Compact (32px)"],["38px","Standard (38px)"],["46px","Large (46px)"]])}
          ${cmsSel("advHeaderH", "Header Bar Height", adv.headerHeight, [["default","Standard"],["60px","Compact (60px)"],["74px","Balanced (74px)"],["86px","Tall (86px)"]])}
          ${cmsSel("advHeaderShadow", "Header Drop Shadow", adv.headerShadow, [["none","None"],["subtle","Subtle"],["strong","Strong"]])}
          ${cmsSel("advNavGap", "Nav Link Spacing", adv.navLinkSpacing, [["default","Auto"],["14px","Compact (14px)"],["22px","Balanced (22px)"],["30px","Spacious (30px)"]])}
          ${cmsSel("advNavWeight", "Nav Menu Font Weight", adv.navFontWeight, [["500","Medium (500)"],["600","Semi-Bold (600)"],["700","Bold (700)"]])}
          ${cmsSel("advMobileMenu", "Mobile Menu Drawer Style", adv.mobileMenuSide, [["dropdown","Clean Dropdown"],["fullscreen","Full-Screen Overlay"]])}
          ${cmsTxt("cmsTopBarText", "Top Bar Custom Text", cfg.ui.topBarText, "Leave blank for default PM Surya Ghar text")}
          ${cmsTxt("advHeaderCtaTxt", "Header CTA Button Text", adv.headerCtaText, "Book Free Survey")}
          ${cmsTxt("advHeaderCtaHref", "Header CTA Button Link", adv.headerCtaHref, "contact.html")}
        </div>
      </div>
    </div>

    <!-- TAB 6: FOOTER & BRANDING -->
    <div class="cms-studio-panel ${activeTab === "footer" ? "active" : ""}" data-cms-panel="footer">
      <div class="cms-group-card">
        <h4>🦶 Footer Layout, Contact & Trust Strip</h4>
        <div class="cms-check-inline" style="margin-bottom:12px;">
          ${cmsChk("proShowFooter", "Show Website Footer", pro.showFooter !== false)}
          ${cmsChk("advShowFtrAddr", "Show Office Address", adv.showFooterAddress !== false)}
          ${cmsChk("advShowFtrPhone", "Show Phone Numbers", adv.showFooterPhones !== false)}
          ${cmsChk("advShowFtrEmail", "Show Email Address", adv.showFooterEmail !== false)}
          ${cmsChk("advShowTrust", "Show Verified Trust Badges Strip", adv.showTrustBadges)}
          ${cmsChk("proShowSocial", "Show Social Links in Footer", pro.showSocialFooter !== false)}
        </div>
        <div class="grid-3">
          ${cmsSel("advFooterCols", "Desktop Footer Columns", adv.footerCols, [["default","Auto Layout"],["3","3 Columns"],["4","4 Columns"]])}
          ${cmsTxt("advFtrAddr", "Custom Office Address Override", adv.customFooterAddress, "Gandhichhak, Basta, Balasore, Odisha")}
          ${cmsTxt("advFtrEmail", "Custom Support Email Override", adv.customFooterEmail, "info@amarnathsolar.in", "email")}
        </div>
        <div class="grid-2" style="margin-top:8px;">
          ${cmsTxt("proCopyright", "Custom Copyright Line", pro.customCopyright, "© 2026 M/S. Amarnath Solar...")}
          ${cmsTxt("advTrustText", "Trust Badges (Comma Separated)", adv.trustBadgeText, "MNRE Approved, PM Surya Ghar Partner...")}
        </div>
      </div>
      <div class="cms-group-card">
        <h4>🌐 Social Media & Google Maps Links</h4>
        <div class="grid-3">
          ${cmsTxt("proSocFb", "Facebook Page URL", pro.socialFb, "https://facebook.com/...", "url")}
          ${cmsTxt("proSocIg", "Instagram Profile URL", pro.socialIg, "https://instagram.com/...", "url")}
          ${cmsTxt("proSocYt", "YouTube Channel URL", pro.socialYt, "https://youtube.com/...", "url")}
          ${cmsTxt("advSocLi", "LinkedIn Company URL", adv.socialLinkedin, "https://linkedin.com/...", "url")}
          ${cmsTxt("advSocMaps", "Google Maps Office Pin URL", adv.socialMaps, "https://maps.google.com/...", "url")}
        </div>
      </div>
    </div>

    <!-- TAB 7: MEDIA & CARDS -->
    <div class="cms-studio-panel ${activeTab === "media" ? "active" : ""}" data-cms-panel="media">
      <div class="cms-group-card">
        <h4>🖼️ Homepage Banner Strip & Image Styling</h4>
        <div class="cms-check-inline" style="margin-bottom:12px;">
          ${cmsChk("proBanCaps", "Show Banner Captions", pro.showBannerCaptions !== false)}
          ${cmsChk("proBanBadges", "Show Banner Category Badges", pro.showBannerBadges !== false)}
          ${cmsChk("advImgZoom", "Subtle Image Zoom on Hover", adv.imgZoomHover !== false)}
          ${cmsChk("advProjBadges", "Show kW Badges on Projects", adv.showProjectBadges !== false)}
          ${cmsChk("advTeamBadges", "Show Circle Tags on Teams", adv.showTeamCircleBadges !== false)}
          ${cmsChk("advLazyImg", "Enable Native Lazy-Loading", adv.lazyLoadImages !== false)}
        </div>
        <div class="grid-3">
          ${cmsSel("proBannerH", "Banner Card Height", pro.bannerHeight, [["145px","Compact (145px)"],["185px","Standard (185px)"],["235px","Tall (235px)"]])}
          ${cmsSel("proBannerW", "Banner Card Width", pro.bannerWidth, [["260px","Compact (260px)"],["320px","Standard (320px)"],["400px","Wide (400px)"]])}
          ${cmsSel("advBannerGap", "Banner Card Gap", adv.bannerGap, [["10px","Tight (10px)"],["14px","Standard (14px)"],["24px","Wide (24px)"]])}
          ${cmsSel("advBannerShadow", "Banner Card Shadow", adv.bannerShadow, [["none","Flat"],["soft","Soft"],["strong","Deep Shadow"]])}
          ${cmsSel("advImgAspect", "Project & Gallery Aspect Ratio", adv.imgAspectRatio, [["auto","Original Auto"],["16/9","Widescreen (16:9)"],["4/3","Classic (4:3)"],["1/1","Square (1:1)"]])}
          ${cmsSel("advImgFit", "Image Fit Mode", adv.imgFitMode, [["cover","Fill & Crop (Cover)"],["contain","Show Full (Contain)"]])}
          ${cmsSel("advImgRad", "Inner Photo Corner Radius", adv.imgCornerRadius, [["0px","Square (0px)"],["8px","Soft (8px)"],["10px","Modern (10px)"],["16px","Rounded (16px)"]])}
          ${cmsTxt("advImgWm", "Gallery Photo Corner Watermark", adv.imgWatermarkText, "e.g. M/S. Amarnath Solar")}
        </div>
      </div>
      <div class="cms-group-card">
        <h4>📊 Carousel Controls & Homepage Item Limits</h4>
        <div class="cms-check-inline" style="margin-bottom:12px;">
          ${cmsChk("proCarArrows", "Show Carousel Left/Right Arrows", pro.showCarouselArrows !== false)}
          ${cmsChk("proCarDots", "Show Carousel Indicator Dots", pro.showCarouselDots !== false)}
          ${cmsChk("proCarCounter", "Show Carousel Slide Counter", pro.showCarouselCounter !== false)}
        </div>
        <div class="grid-3">
          ${cmsSel("proLimProj", "Home Projects Limit", pro.homeProjectsLimit, [["3","3 Projects"],["6","6 Projects"],["all","Show All"]])}
          ${cmsSel("proLimGal", "Home Gallery Photos Limit", pro.homeGalleryLimit, [["3","3 Photos"],["6","6 Photos"],["all","Show All"]])}
          ${cmsSel("proLimTeams", "Home Field Teams Limit", pro.homeTeamsLimit, [["6","6 Teams"],["12","12 Teams"],["20","20 Teams"],["all","Show All"]])}
        </div>
      </div>
    </div>

    <!-- TAB 8: OFFERS & CONVERSION -->
    <div class="cms-studio-panel ${activeTab === "offers" ? "active" : ""}" data-cms-panel="offers">
      <div class="cms-group-card">
        <h4>📢 Live Announcement Ticker, Offer Strip & Callback Bar</h4>
        <div class="cms-check-inline" style="margin-bottom:12px;">
          ${cmsChk("advTickerEn", "Enable Live Announcement Ticker", adv.tickerEnabled)}
          ${cmsChk("cmsPromoEnabled", "Enable Special Offer Strip", cfg.promo.enabled)}
          ${cmsChk("advCbEn", "Enable Pre-Footer Callback Strip", adv.callbackBarEnabled)}
        </div>
        <div class="grid-3">
          ${cmsTxt("advTickerTxt", "Ticker Message", adv.tickerText)}
          ${cmsTxt("advTickerBg", "Ticker Background Color", adv.tickerBg, "", "color")}
          ${cmsTxt("advUrgency", "Hero Urgency Pill Text", adv.urgencyBadgeText, "e.g. Limited Subsidy Slots This Month")}
          ${cmsTxt("cmsPromoBadge", "Offer Strip Badge", cfg.promo.badge)}
          ${cmsTxt("cmsPromoTitle", "Offer Strip Title", cfg.promo.title)}
          ${cmsTxt("cmsPromoText", "Offer Strip Message", cfg.promo.text)}
          ${cmsTxt("cmsPromoBtnText", "Offer Button Text", cfg.promo.btnText)}
          ${cmsTxt("cmsPromoBtnHref", "Offer Button Link", cfg.promo.btnHref)}
          ${cmsTxt("advPromoBg", "Offer Strip Background (Hex)", adv.promoBgColor, "#fffbeb")}
          ${cmsTxt("advCbTxt", "Callback Bar Headline", adv.callbackBarText)}
          ${cmsTxt("advCbBtn", "Callback Bar Button Text", adv.callbackBarBtn)}
        </div>
      </div>
      <div class="cms-group-card">
        <h4>💬 Floating WhatsApp, Call, Bot & Welcome Popup Modal</h4>
        <div class="cms-check-inline" style="margin-bottom:12px;">
          ${cmsChk("cmsUiWa", "Floating WhatsApp", cfg.ui.showWhatsappFloat)}
          ${cmsChk("cmsUiCall", "Floating Call Button", cfg.ui.showCallFloat)}
          ${cmsChk("cmsUiBot", "Solar Helper Bot", cfg.ui.showSolarBot)}
          ${cmsChk("cmsUiSticky", "Mobile Bottom Action Bar", cfg.ui.showMobileStickyBar)}
          ${cmsChk("proBackTop", "Back-to-Top ↑ Button", pro.showBackToTop !== false)}
          ${cmsChk("proPopupEn", "Enable Welcome / Festival Popup", pro.popupEnabled)}
          ${cmsChk("proPopOnce", "Show Popup Once Per Session", pro.popupOncePerSession !== false)}
          ${cmsChk("advPopBlur", "Blur Background Behind Popup", adv.popupBackdropBlur !== false)}
        </div>
        <div class="grid-3">
          ${cmsSel("proFloatPos", "Floating Buttons Side", pro.floatPos, [["right","Bottom Right"],["left","Bottom Left"]])}
          ${cmsSel("advWaSize", "Floating Buttons Size", adv.waFloatSize, [["sm","Compact"],["md","Standard"],["lg","Large"]])}
          ${cmsTxt("proWaMsg", "WhatsApp Pre-Filled Message", pro.waCustomMsg, "Hello Amarnath Solar, I want rooftop solar quote...")}
          ${cmsTxt("proWaLbl", "WhatsApp Button Label", pro.waBtnLabel, "WhatsApp")}
          ${cmsTxt("proCallLbl", "Call Button Label", pro.callBtnLabel, "Call Now")}
          ${cmsSel("proPopDelay", "Popup Show Delay", pro.popupDelaySec, [["1","After 1 sec"],["3","After 3 sec"],["6","After 6 sec"]])}
          ${cmsTxt("proPopTitle", "Popup Title", pro.popupTitle)}
          ${cmsTxt("proPopMsg", "Popup Message", pro.popupMessage)}
          ${cmsTxt("proPopBtn", "Popup CTA Button", pro.popupBtnText)}
          ${cmsTxt("proPopHref", "Popup CTA Link", pro.popupBtnHref)}
        </div>
      </div>
    </div>

    <!-- TAB 9: SEO & ANALYTICS -->
    <div class="cms-studio-panel ${activeTab === "seo" ? "active" : ""}" data-cms-panel="seo">
      <div class="cms-group-card">
        <h4>🔍 Google Search SEO, OpenGraph & Analytics</h4>
        <div class="cms-check-inline" style="margin-bottom:12px;">
          ${cmsChk("advJsonLd", "Auto-Inject LocalBusiness Schema (Google Rich Results)", adv.jsonLdEnabled !== false)}
        </div>
        <div class="grid-2">
          ${cmsTxt("proPageTitle", "Home Page Browser SEO Title", pro.customPageTitle, "M/S. Amarnath Solar | Odisha Rooftop Solar EPC")}
          ${cmsTxt("advMetaDesc", "Meta Description (Google Search Snippet)", adv.metaDescription, "PM Surya Ghar rooftop solar EPC in Odisha...")}
          ${cmsTxt("advMetaKw", "Meta Keywords (Comma Separated)", adv.metaKeywords, "solar odisha, balasore solar, pm surya ghar")}
          ${cmsTxt("advOgTitle", "WhatsApp / Facebook Share Title (OG)", adv.ogTitle, "M/S. Amarnath Solar — Up to ₹78,000 Subsidy")}
          ${cmsTxt("advOgDesc", "WhatsApp / Facebook Share Description", adv.ogDescription)}
          ${cmsTxt("advOgImg", "Social Share Preview Image URL", adv.ogImage, "https://amarnathsolar.in/...", "url")}
          ${cmsTxt("advGaId", "Google Analytics 4 ID (GA4)", adv.gaMeasurementId, "G-XXXXXXXXXX")}
          ${cmsTxt("advGscVerify", "Google Search Console Verification Code", adv.googleSiteVerify, "Paste content value from meta tag")}
          ${cmsTxt("advThemeMeta", "Mobile Browser Bar Theme Color", adv.themeColorMeta, "", "color")}
          ${cmsSel("advRobots", "Search Engine Indexing", adv.robotsIndex, [["index,follow","Allow Google Indexing (Recommended)"],["noindex,nofollow","Hide from Search Engines"]])}
        </div>
      </div>
    </div>

    <!-- TAB 10: SECURITY, COMPLIANCE & PRO TOOLS -->
    <div class="cms-studio-panel ${activeTab === "security" ? "active" : ""}" data-cms-panel="security">
      <div class="cms-group-card">
        <h4>🛡️ Site Protection, Accessibility & Compliance</h4>
        <div class="cms-check-inline" style="margin-bottom:12px;">
          ${cmsChk("proMaintMode", "🚧 Enable Maintenance Mode (Public Pages Only)", pro.maintenanceMode)}
          ${cmsChk("proProtectImg", "🛡️ Block Right-Click on Photos", pro.protectImages)}
          ${cmsChk("advNoDrag", "🚫 Disable Image Drag-to-Save", adv.disableImgDrag)}
          ${cmsChk("advNoSelect", "🔒 Disable Public Text Copy", adv.disableTextSelect)}
          ${cmsChk("advCookieEn", "🍪 Show Cookie / Privacy Notice Banner", adv.cookieBannerEnabled)}
          ${cmsChk("advExtBlank", "↗ Open External Links in New Tab", adv.externalLinksNewTab !== false)}
          ${cmsChk("advPrintMode", "🖨️ Clean Print-Friendly Mode", adv.printFriendlyMode !== false)}
          ${cmsChk("advHighContrast", "👁️ High-Contrast Accessibility Boost", adv.highContrastMode)}
          ${cmsChk("advReadProg", "📈 Show Reading Progress % Pill", adv.showReadingProgress)}
        </div>
        <div class="grid-2">
          ${cmsTxt("proMaintMsg", "Maintenance Screen Message", pro.maintenanceMsg)}
          ${cmsTxt("advCookieTxt", "Cookie Banner Message", adv.cookieBannerText)}
          ${cmsTxt("advFooterNote", "Footer Legal / Subsidy Disclaimer Note", adv.customFooterNote, "Subsidy amounts are subject to MNRE / PM Surya Ghar guidelines.")}
        </div>
      </div>
      <div class="cms-group-card">
        <h4>💻 Developer & Custom Code Injectors (Safe)</h4>
        <div class="form-group cms-field">
          <label for="proCustomCss">Custom Global CSS (Applied Live Across Site)</label>
          <textarea id="proCustomCss" rows="3" placeholder="/* Optional custom CSS rules */" style="font-family:monospace;font-size:0.82rem;">${esc(pro.customCss)}</textarea>
        </div>
        <div class="form-group cms-field">
          <label for="advHeadMeta">Custom &lt;head&gt; Verification Meta / Link Tags (Only &lt;meta&gt; and &lt;link&gt; allowed)</label>
          <textarea id="advHeadMeta" rows="2" placeholder='<meta name="example" content="value" />' style="font-family:monospace;font-size:0.82rem;">${esc(adv.customHeadMeta)}</textarea>
        </div>
      </div>
    </div>

    <div class="cms-studio-footer-bar">
      <span style="font-size:0.84rem;color:var(--muted);">Changes across all 10 tabs are saved together in one click.</span>
      <button type="button" class="btn btn-accent" onclick="saveCmsFromAdminForm()">💾 Save & Publish All 170+ Settings Live</button>
    </div>
  `;
}

window.switchCmsStudioTab = function (tabId) {
  window.__cmsActiveStudioTab = tabId;
  const searchEl = document.getElementById("cmsStudioSearch");
  if (searchEl && searchEl.value) {
    searchEl.value = "";
    filterCmsStudioSettings("");
  }
  document.querySelectorAll(".cms-studio-tab").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-cms-tab") === tabId);
  });
  document.querySelectorAll(".cms-studio-panel").forEach(p => {
    p.classList.toggle("active", p.getAttribute("data-cms-panel") === tabId);
  });
};

window.filterCmsStudioSettings = function (rawQuery) {
  const q = (rawQuery || "").trim().toLowerCase();
  const statusEl = document.getElementById("cmsSearchStatus");
  const panels = document.querySelectorAll(".cms-studio-panel");
  if (!q) {
    if (statusEl) statusEl.style.display = "none";
    panels.forEach(p => {
      p.classList.toggle("active", p.getAttribute("data-cms-panel") === (window.__cmsActiveStudioTab || "layout"));
      p.querySelectorAll(".cms-field").forEach(f => { f.style.display = ""; });
      p.querySelectorAll(".cms-group-card").forEach(c => { c.style.display = ""; });
    });
    return;
  }
  let matchCount = 0;
  panels.forEach(p => {
    let panelMatches = 0;
    p.querySelectorAll(".cms-group-card").forEach(card => {
      let cardMatches = 0;
      card.querySelectorAll(".cms-field").forEach(f => {
        const hit = (f.textContent || "").toLowerCase().includes(q);
        f.style.display = hit ? "" : "none";
        if (hit) { cardMatches++; panelMatches++; matchCount++; }
      });
      card.style.display = cardMatches > 0 ? "" : "none";
    });
    p.classList.toggle("active", panelMatches > 0);
  });
  if (statusEl) {
    statusEl.style.display = "block";
    statusEl.textContent = matchCount
      ? `Found ${matchCount} matching setting${matchCount === 1 ? "" : "s"} across all 10 tabs for "${rawQuery.trim()}"`
      : `No settings matched "${rawQuery.trim()}". Try keywords like shadow, SEO, WhatsApp, hero, footer, or banner.`;
  }
};

window.applyCmsPreset = function (primary, accent, secondary) {
  const p = document.getElementById("cmsColPrimary");
  const a = document.getElementById("cmsColAccent");
  const s = document.getElementById("advSecondaryCol");
  if (p) p.value = primary;
  if (a) a.value = accent;
  if (s && secondary) s.value = secondary;
};

window.cmsMoveSection = function (idx, dir) {
  const cfg = getCmsConfig();
  const target = idx + dir;
  if (target < 0 || target >= cfg.sectionOrder.length) return;
  const tmp = cfg.sectionOrder[idx];
  cfg.sectionOrder[idx] = cfg.sectionOrder[target];
  cfg.sectionOrder[target] = tmp;
  saveCmsConfig(cfg);
  renderAdminWebsiteManager();
};

window.exportCmsConfigJson = function () {
  const cfg = getCmsConfig();
  const blob = new Blob([JSON.stringify(cfg, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "amarnath-solar-website-studio-v29.json";
  a.click();
};

window.importCmsConfigJson = function (ev) {
  const file = ev.target && ev.target.files && ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const parsed = JSON.parse(e.target.result);
      saveCmsConfig(parsed);
      renderAdminWebsiteManager();
      alert("Website Studio configuration imported & published live!");
    } catch (_) {
      alert("Invalid JSON configuration file.");
    }
  };
  reader.readAsText(file);
};

window.saveCmsFromAdminForm = function () {
  const cfg = getCmsConfig();
  const val = (id, fb = "") => (document.getElementById(id)?.value ?? fb);
  const chk = (id, fb = false) => { const el = document.getElementById(id); return el ? !!el.checked : fb; };

  document.querySelectorAll(".cms-sec-toggle").forEach(el => { cfg.sections[el.getAttribute("data-sec")] = el.checked; });
  document.querySelectorAll(".cms-nav-chk").forEach(el => { cfg.navLinks[el.getAttribute("data-nav")] = el.checked; });
  document.querySelectorAll(".cms-td-chk").forEach(el => { cfg.threeDotLinks[el.getAttribute("data-td")] = el.checked; });

  cfg.animations = {
    scrollReveal: chk("cmsAnimReveal", true),
    solarFlowAnim: chk("cmsAnimSolar", true),
    scrollProgressBar: chk("cmsAnimProg", true),
    bannerAutoScroll: chk("cmsAnimBanner", true),
    bannerSpeed: val("cmsBannerSpeed", "medium"),
    bannerDir: val("cmsBannerDir", "ltr"),
    tabSwipe: chk("cmsAnimSwipe", true),
    clickableHomeCards: chk("cmsAnimClick", true)
  };
  cfg.ui = {
    topBar: chk("cmsUiTopBar", true),
    topBarText: val("cmsTopBarText").trim(),
    showWhatsappFloat: chk("cmsUiWa", true),
    showCallFloat: chk("cmsUiCall", true),
    showSolarBot: chk("cmsUiBot", true),
    showDarkToggle: chk("cmsUiDark", true),
    showLangSwitcher: chk("cmsUiLang", true),
    showMobileStickyBar: chk("cmsUiSticky", true)
  };
  cfg.theme = {
    primary: val("cmsColPrimary", "#0f4c3a"),
    accent: val("cmsColAccent", "#f59e0b"),
    radius: val("proCardRadius", "14px"),
    fontScale: val("cmsFontScale", "1")
  };
  cfg.promo = {
    enabled: chk("cmsPromoEnabled", false),
    badge: val("cmsPromoBadge").trim(),
    title: val("cmsPromoTitle").trim(),
    text: val("cmsPromoText").trim(),
    btnText: val("cmsPromoBtnText").trim(),
    btnHref: val("cmsPromoBtnHref", "contact.html").trim()
  };
  cfg.texts = {
    heroBtn1Text: val("cmsTxtHeroBtn1").trim(),
    heroBtn2Text: val("cmsTxtHeroBtn2").trim(),
    toolsHeading: val("cmsTxtToolsH").trim(),
    toolsSub: "",
    animHeading: val("cmsTxtAnimH").trim(),
    stepsHeading: val("cmsTxtStepsH").trim(),
    projectsHeading: val("cmsTxtProjH").trim(),
    testimonialsHeading: val("cmsTxtTestH").trim(),
    galleryHeading: val("cmsTxtGalH").trim(),
    teamsHeading: val("cmsTxtTeamsH").trim()
  };
  cfg.pro = {
    cardRadius: val("proCardRadius", "14px"),
    cardShadow: val("proCardShadow", "soft"),
    btnRadius: val("proBtnRadius", "10px"),
    heroStyle: val("proHeroStyle", "emerald"),
    heroAlign: val("proHeroAlign", "left"),
    sectionSpacing: val("proSpacing", "balanced"),
    maxPageWidth: val("proMaxWidth", "1180px"),
    bannerHeight: val("proBannerH", "185px"),
    bannerWidth: val("proBannerW", "320px"),
    stickyHeader: chk("proStickyHeader", true),
    fontFamily: val("proFontFamily", "system"),
    headingWeight: val("proHeadingWeight", "800"),
    defaultColorMode: val("proDefaultMode", "light"),
    surfaceTint: val("proSurface", "white"),
    logoSize: val("proLogoSize", "38px"),
    showTagline: chk("proShowTagline", true),
    showGstin: chk("proShowGstin", true),
    showFooter: chk("proShowFooter", true),
    customCopyright: val("proCopyright").trim(),
    customPageTitle: val("proPageTitle").trim(),
    toolsAutoPlay: chk("proToolsAuto", false),
    toolsIntervalSec: val("proToolsInterval", "5"),
    showCarouselArrows: chk("proCarArrows", true),
    showCarouselDots: chk("proCarDots", true),
    showCarouselCounter: chk("proCarCounter", true),
    homeProjectsLimit: val("proLimProj", "all"),
    homeGalleryLimit: val("proLimGal", "all"),
    homeTeamsLimit: val("proLimTeams", "all"),
    showBannerCaptions: chk("proBanCaps", true),
    showBannerBadges: chk("proBanBadges", true),
    waCustomMsg: val("proWaMsg").trim(),
    waBtnLabel: val("proWaLbl").trim(),
    callBtnLabel: val("proCallLbl").trim(),
    floatPos: val("proFloatPos", "right"),
    popupEnabled: chk("proPopupEn", false),
    popupTitle: val("proPopTitle").trim(),
    popupMessage: val("proPopMsg").trim(),
    popupBtnText: val("proPopBtn").trim(),
    popupBtnHref: val("proPopHref", "contact.html").trim(),
    popupDelaySec: val("proPopDelay", "3"),
    popupOncePerSession: chk("proPopOnce", true),
    maintenanceMode: chk("proMaintMode", false),
    maintenanceMsg: val("proMaintMsg").trim(),
    protectImages: chk("proProtectImg", false),
    showBackToTop: chk("proBackTop", true),
    showSocialFooter: chk("proShowSocial", true),
    socialFb: val("proSocFb").trim(),
    socialIg: val("proSocIg").trim(),
    socialYt: val("proSocYt").trim(),
    customCss: val("proCustomCss")
  };
  cfg.adv = {
    gridGap: val("advGridGap", "20px"),
    cardPadding: val("advCardPadding", "20px"),
    cardBorderWidth: val("advCardBorderW", "1px"),
    sectionDivider: val("advSectionDivider", "none"),
    heroMinHeight: val("advHeroMinH", "auto"),
    desktopCols: val("advDesktopCols", "auto"),
    mobilePadding: val("advMobilePad", "16px"),
    altBgStyle: val("advAltBg", "subtle"),
    stickyBarOffset: val("advStickyOffset", "80px"),
    compactTables: chk("advCompactTables", false),

    secondaryColor: val("advSecondaryCol", "#065f46"),
    bodyTextColor: val("advBodyTextCol").trim(),
    mutedTextColor: val("advMutedTextCol").trim(),
    cardBgColor: val("advCardBgCol").trim(),
    linkColor: val("advLinkCol").trim(),
    headerBgStyle: val("advHeaderBg", "solid"),
    topBarBgColor: val("advTopBarBg").trim(),
    footerBgColor: val("advFooterBg").trim(),
    btnStyle: val("advBtnStyle", "solid"),
    selectionColor: val("advSelectionCol", "#fde68a"),

    lineHeight: val("advLineHeight", "1.6"),
    letterSpacing: val("advLetterSpace", "0em"),
    headingTransform: val("advHeadTransform", "none"),
    heroTitleSize: val("advHeroTitleSize", "default"),
    heroBadgeText: val("advHeroBadge").trim(),
    heroHeadlineOverride: val("advHeroHeadline").trim(),
    heroSubOverride: val("advHeroSub").trim(),
    showHeroStats: chk("advShowHeroStats", true),
    heroStat1: val("advHeroStat1").trim(),
    heroStat2: val("advHeroStat2").trim(),

    cardHoverEffect: val("advCardHover", "lift"),
    btnHoverEffect: val("advBtnHover", "lift"),
    transitionSpeed: val("advTransSpeed", "0.25s"),
    smoothScroll: chk("advSmoothScroll", true),
    progressBarColor: val("advProgColor", "#f59e0b"),
    progressBarHeight: val("advProgHeight", "3px"),
    bannerPauseOnHover: chk("advBannerPause", true),
    pulseWhatsapp: chk("advPulseWa", false),
    reduceMotion: chk("advReduceMotion", false),
    pageFadeIn: chk("advPageFade", false),

    headerHeight: val("advHeaderH", "default"),
    headerShadow: val("advHeaderShadow", "subtle"),
    navLinkSpacing: val("advNavGap", "default"),
    navFontWeight: val("advNavWeight", "600"),
    showHeaderCta: chk("advShowHeaderCta", true),
    headerCtaText: val("advHeaderCtaTxt").trim(),
    headerCtaHref: val("advHeaderCtaHref").trim(),
    showHeaderPhone: chk("advShowHeaderPhone", true),
    showThreeDotMenu: chk("advShowThreeDot", true),
    mobileMenuSide: val("advMobileMenu", "dropdown"),

    footerCols: val("advFooterCols", "default"),
    showFooterAddress: chk("advShowFtrAddr", true),
    customFooterAddress: val("advFtrAddr").trim(),
    showFooterPhones: chk("advShowFtrPhone", true),
    showFooterEmail: chk("advShowFtrEmail", true),
    customFooterEmail: val("advFtrEmail").trim(),
    showTrustBadges: chk("advShowTrust", false),
    trustBadgeText: val("advTrustText").trim(),
    socialLinkedin: val("advSocLi").trim(),
    socialMaps: val("advSocMaps").trim(),

    imgAspectRatio: val("advImgAspect", "auto"),
    imgFitMode: val("advImgFit", "cover"),
    imgZoomHover: chk("advImgZoom", true),
    imgCornerRadius: val("advImgRad", "10px"),
    bannerGap: val("advBannerGap", "14px"),
    bannerShadow: val("advBannerShadow", "soft"),
    showProjectBadges: chk("advProjBadges", true),
    showTeamCircleBadges: chk("advTeamBadges", true),
    lazyLoadImages: chk("advLazyImg", true),
    imgWatermarkText: val("advImgWm").trim(),

    tickerEnabled: chk("advTickerEn", false),
    tickerText: val("advTickerTxt").trim(),
    tickerBg: val("advTickerBg", "#fef3c7"),
    callbackBarEnabled: chk("advCbEn", false),
    callbackBarText: val("advCbTxt").trim(),
    callbackBarBtn: val("advCbBtn").trim(),
    waFloatSize: val("advWaSize", "md"),
    promoBgColor: val("advPromoBg").trim(),
    popupBackdropBlur: chk("advPopBlur", true),
    urgencyBadgeText: val("advUrgency").trim(),

    metaDescription: val("advMetaDesc").trim(),
    metaKeywords: val("advMetaKw").trim(),
    ogTitle: val("advOgTitle").trim(),
    ogDescription: val("advOgDesc").trim(),
    ogImage: val("advOgImg").trim(),
    themeColorMeta: val("advThemeMeta", "#0f4c3a"),
    gaMeasurementId: val("advGaId").trim(),
    googleSiteVerify: val("advGscVerify").trim(),
    robotsIndex: val("advRobots", "index,follow"),
    jsonLdEnabled: chk("advJsonLd", true),

    cookieBannerEnabled: chk("advCookieEn", false),
    cookieBannerText: val("advCookieTxt").trim(),
    disableTextSelect: chk("advNoSelect", false),
    disableImgDrag: chk("advNoDrag", false),
    externalLinksNewTab: chk("advExtBlank", true),
    printFriendlyMode: chk("advPrintMode", true),
    highContrastMode: chk("advHighContrast", false),
    showReadingProgress: chk("advReadProg", false),
    customHeadMeta: val("advHeadMeta").trim(),
    customFooterNote: val("advFooterNote").trim()
  };

  saveCmsConfig(cfg);
  if (typeof logAdminActivity === "function") logAdminActivity("Website Manager Studio Updated", "Published 170+ live CMS settings across 10 tabs");
  alert("All 170+ Website Manager Studio settings saved & synced live to Cloudflare!");
};

window.resetCmsToDefaults = function () {
  if (!confirm("Reset all 170+ Website Manager settings back to factory defaults?")) return;
  saveCmsConfig(JSON.parse(JSON.stringify(DEFAULT_CMS_CONFIG)));
  renderAdminWebsiteManager();
  alert("Website Manager reset to defaults!");
};

document.addEventListener("DOMContentLoaded", () => {
  applyCmsConfigLive();
  renderAdminWebsiteManager();
  setTimeout(applyCmsConfigLive, 220);
});
window.addEventListener("amarnath:cloudSynced", () => {
  applyCmsConfigLive();
  renderAdminWebsiteManager();
});
