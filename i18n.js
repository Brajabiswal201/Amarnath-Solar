// ================= MULTILINGUAL ENGINE: ENGLISH / ODIA (ଓଡ଼ିଆ) / HINDI (हिंदी) =================
const I18N_DICT = {
  en: {
    nav_home: "Home",
    nav_about: "About Us",
    nav_services: "Services & Calc",
    nav_projects: "Projects & Track",
    nav_employees: "Employees Corner",
    nav_gallery: "Gallery & Videos",
    nav_careers: "Careers & Updates",
    nav_cta: "Free Site Survey",
    mob_call: "Call Now",
    mob_wa: "WhatsApp",
    mob_quote: "Free Quote",
    mob_install: "Install App",
    hero_cta_survey: "Book Free Site Survey",
    hero_cta_calc: "Calculate Subsidy & Quote",
    tracker_heading: "Track Your Solar Installation & Subsidy Status",
    tracker_btn: "Check Live Status",
    quote_btn: "📄 Download / Print Official PDF Quotation",
    refer_heading: "Refer & Earn Solar Bonus",
    checklist_heading: "PM Surya Ghar Document Checklist",
    service_heading: "Service Ticket & Annual Maintenance (AMC)"
  },
  or: {
    nav_home: "ହୋମ୍",
    nav_about: "ଆମ ବିଷୟରେ",
    nav_services: "ସେବା ଓ କ୍ୟାଲକୁଲେଟର",
    nav_projects: "ପ୍ରୋଜେକ୍ଟ ଓ ଟ୍ରାକ୍",
    nav_employees: "କର୍ମଚାରୀ କର୍ଣ୍ଣର",
    nav_gallery: "ଫଟୋ ଓ ଭିଡିଓ",
    nav_careers: "ଚାକିରି ଓ ଖବର",
    nav_cta: "ମାଗଣା ସାଇଟ୍ ସର୍ଭେ",
    mob_call: "କଲ୍ କରନ୍ତୁ",
    mob_wa: "ହ୍ୱାଟ୍ସଆପ୍",
    mob_quote: "ମାଗଣା କୋଟେସନ୍",
    mob_install: "ଆପ୍ ଇନଷ୍ଟଲ୍",
    hero_cta_survey: "ମାଗଣା ସାଇଟ୍ ସର୍ଭେ ବୁକ୍ କରନ୍ତୁ",
    hero_cta_calc: "ସବସିଡି ଓ କୋଟେସନ୍ ଦେଖନ୍ତୁ",
    tracker_heading: "ଆପଣଙ୍କ ସୋଲାର ପ୍ରୋଜେକ୍ଟ ଓ ସବସିଡି ଷ୍ଟାଟସ୍ ଯାଞ୍ଚ କରନ୍ତୁ",
    tracker_btn: "ଲାଇଭ୍ ଷ୍ଟାଟସ୍ ଦେଖନ୍ତୁ",
    quote_btn: "📄 ଅଫିସିଆଲ୍ PDF କୋଟେସନ୍ ଡାଉନଲୋଡ୍ / ପ୍ରିଣ୍ଟ୍ କରନ୍ତୁ",
    refer_heading: "ରେଫର୍ କରନ୍ତୁ ଓ ବୋନସ୍ ପାଆନ୍ତୁ",
    checklist_heading: "ପିଏମ୍ ସୂର୍ଯ୍ୟ ଘର ଡକ୍ୟୁମେଣ୍ଟ୍ ଚେକଲିଷ୍ଟ",
    service_heading: "ସର୍ଭିସ୍ ଟିକେଟ୍ ଓ ବାର୍ଷିକ ରକ୍ଷଣାବେକ୍ଷଣ (AMC)"
  },
  hi: {
    nav_home: "होम",
    nav_about: "हमारे बारे में",
    nav_services: "सेवाएं व कैलकुलेटर",
    nav_projects: "प्रोजेक्ट्स व ट्रैक",
    nav_employees: "कर्मचारी कॉर्नर",
    nav_gallery: "गैलरी व वीडियो",
    nav_careers: "करियर व अपडेट",
    nav_cta: "फ्री साइट सर्वे",
    mob_call: "कॉल करें",
    mob_wa: "व्हाट्सएप",
    mob_quote: "फ्री कोटेशन",
    mob_install: "ऐप इंस्टॉल",
    hero_cta_survey: "फ्री साइट सर्वे बुक करें",
    hero_cta_calc: "सब्सिडी व कोटेशन देखें",
    tracker_heading: "अपने सोलर इंस्टॉलेशन और सब्सिडी का स्टेटस ट्रैक करें",
    tracker_btn: "लाइव स्टेटस देखें",
    quote_btn: "📄 ऑफिशियल PDF कोटेशन डाउनलोड / प्रिंट करें",
    refer_heading: "रेफर करें और सोलर बोनस पाएं",
    checklist_heading: "पीएम सूर्य घर डॉक्यूमेंट चेकलिस्ट",
    service_heading: "सर्विस टिकट और वार्षिक रखरखाव (AMC)"
  }
};

function getCurrentLang() {
  const l = localStorage.getItem(KEYS.LANG) || "en";
  return I18N_DICT[l] ? l : "en";
}

function t(key) {
  const lang = getCurrentLang();
  return (I18N_DICT[lang] && I18N_DICT[lang][key]) || (I18N_DICT.en && I18N_DICT.en[key]) || key;
}

function setSiteLang(lang) {
  if (!I18N_DICT[lang]) return;
  localStorage.setItem(KEYS.LANG, lang);
  if (typeof window.renderSharedLayout === "function") {
    window.renderSharedLayout();
  }
  applyTranslations();
}

function applyTranslations() {
  const lang = getCurrentLang();
  document.documentElement.lang = lang === "or" ? "or" : lang === "hi" ? "hi" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });
}

window.getCurrentLang = getCurrentLang;
window.t = t;
window.setSiteLang = setSiteLang;
window.applyTranslations = applyTranslations;
