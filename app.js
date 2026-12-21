// ================= MULTI-PAGE PUBLIC CORPORATE LOGIC (v6 FULL ADMIN SYNC + 100% FLOW) =================
let calcCategory = "residential";
let selectedKw = 3;
let currentGalleryList = [];
let lightboxIndex = 0;

function switchSectionTab(group, paneId, btn) {
  document.querySelectorAll(`[data-tab-group="${group}"]`).forEach(b => b.classList.remove("active"));
  document.querySelectorAll(`[data-pane-group="${group}"]`).forEach(p => p.classList.remove("active"));
  if (btn) btn.classList.add("active");
  const pane = document.getElementById(paneId);
  if (pane) pane.classList.add("active");
  initScrollAnimations();
}

function applyDynamicPageText() {
  const s = getSettings();
  const primary = s.phones[0] || "+91 63706 27825";
  const map = {
    heroBadgeDisplay: s.heroBadge,
    heroTitleDisplay: s.heroTitle,
    heroSubtitleDisplay: s.heroSubtitle,
    heroPhoneDisplay: s.phones.slice(0, 2).join(" / "),
    heroPhoneSubDisplay: s.phones.slice(2).length ? "Also call: " + s.phones.slice(2).join(" • ") : "Direct Basta Office Helplines (Mon – Sat, 9 AM – 7 PM)",
    aboutRegType: s.regType,
    aboutGstin: s.gstin,
    aboutOffice: s.address,
    aboutContact: s.phones.join(" | "),
    ceoNameDisplay: s.ceoName,
    firmSubtitleDisplay: s.firmSubtitle,
    ceoMessageDisplay: `"${s.ceoMessage}"`,
    statWorkforce: s.workforceCount,
    statTeams: s.fieldTeamsCount + " Teams",
    statFounded: s.foundedDate,
    contactOfficeAddr: s.address,
    contactOfficeGstin: s.gstin,
    contactOfficeEmail: s.email,
    dpCompanyName: s.companyName.toUpperCase(),
    dpCompanyGstin: "AUTHORIZED FIELD DUTY PASS • GSTIN: " + s.gstin,
    dpVerifyPhone: primary
  };
  Object.keys(map).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = map[id];
  });

  // Render dynamic 4-phone lists on Contact, Employees Emergency Bar, and Careers HR button
  const contactPhonesMount = document.getElementById("contactPhonesList");
  if (contactPhonesMount) {
    contactPhonesMount.innerHTML = s.phones.map((p, i) => `
      <p style="font-size:0.92rem;margin-bottom:6px;">
        📞 Helpline ${i + 1}: <a href="tel:${esc(p)}" style="color:var(--primary);font-weight:700;text-decoration:none;">${esc(p)}</a>
        <button class="copy-pill" onclick="copyText('${esc(p)}', this)">Copy</button>
      </p>
    `).join("");
  }

  const contactWaBtn = document.getElementById("contactWaBtn");
  if (contactWaBtn) {
    contactWaBtn.href = `https://wa.me/${cleanPhoneForWA(primary)}?text=${encodeURIComponent("Hello " + s.companyName + ", I want to book a Free Site Survey.")}`;
    contactWaBtn.textContent = `💬 WhatsApp (${primary})`;
  }

  const empPhonesMount = document.getElementById("empEmergencyPhones");
  if (empPhonesMount) {
    empPhonesMount.innerHTML = s.phones.map((p, i) => `
      <a href="tel:${esc(p)}" class="btn btn-sm ${i === 0 ? "" : "btn-outline"}">📞 ${esc(p)}</a>
    `).join("");
  }

  const careersHrBtn = document.getElementById("careersHrCallBtn");
  if (careersHrBtn) {
    careersHrBtn.href = `tel:${primary}`;
    careersHrBtn.textContent = `📞 Call HR Desk: ${primary}`;
  }

  const aboutCopyGstin = document.getElementById("aboutCopyGstinBtn");
  if (aboutCopyGstin) aboutCopyGstin.onclick = () => copyText(s.gstin, aboutCopyGstin);
  const contactCopyGstin = document.getElementById("contactCopyGstinBtn");
  if (contactCopyGstin) contactCopyGstin.onclick = () => copyText(s.gstin, contactCopyGstin);
  const contactCopyAddr = document.getElementById("contactCopyAddrBtn");
  if (contactCopyAddr) contactCopyAddr.onclick = () => copyText(s.address, contactCopyAddr);
}

// ================= HOME TESTIMONIALS =================
function renderTestimonials() {
  const grid = document.getElementById("testimonialsGrid");
  if (!grid) return;
  const list = getStore(KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS);
  grid.innerHTML = list.map(t => `
    <div class="card">
      <div style="color:var(--accent);font-size:1rem;margin-bottom:8px;">★★★★★</div>
      <p style="font-size:0.9rem;color:var(--text);margin-bottom:12px;">"${esc(t.quote)}"</p>
      <strong style="color:var(--primary);font-size:0.88rem;">— ${esc(t.name)}</strong>
      <div style="font-size:0.78rem;color:var(--muted);">${esc(t.meta)}</div>
    </div>
  `).join("");
}

// ================= SERVICES, CALCULATOR & EMI LOAN CALCULATOR =================
function renderPackages() {
  const grid = document.getElementById("packagesGrid");
  if (!grid) return;
  const s = getSettings();
  const prices = s.prices;
  const pkgs = [
    { kw: 1, sub: 30000, units: "~120 Units / month", area: "100 sq. ft. roof area", extra: "25-Year Performance Warranty" },
    { kw: 2, sub: 60000, units: "~240 Units / month", area: "200 sq. ft. roof area", extra: "25-Year Performance Warranty" },
    { kw: 3, sub: 78000, units: "~360 Units / month", area: "300 sq. ft. roof area", extra: "25-Year Performance Warranty", best: true },
    { kw: 5, sub: 78000, units: "~600+ Units / month", area: "500 sq. ft. roof area", extra: "Home & Commercial Ready" }
  ];
  grid.innerHTML = pkgs.map((p, idx) => {
    const gross = prices[p.kw] || (p.kw * 65000);
    const net = Math.max(0, gross - p.sub);
    return `
      <div class="card ${p.best ? "featured" : ""} reveal reveal-zoom stagger-${idx + 1}">
        ${p.best ? `<span class="ribbon">Best Seller</span>` : ""}
        <h3>${p.kw} kW${p.kw === 5 ? "+" : ""} On-Grid</h3>
        <div class="pkg-price">${formatINR(net)} <small style="font-size:0.78rem;font-weight:500;">(Net)</small></div>
        <div class="pkg-sub">Gross ${formatINR(gross)} − ${formatINR(p.sub)} Subsidy</div>
        <ul class="pkg-list">
          <li>⚡ ${p.units}</li>
          <li>🏠 ${p.area}</li>
          <li>🛡️ ${p.extra}</li>
        </ul>
        <a href="contact.html?kw=${p.kw}" class="btn ${p.best ? "btn-accent" : ""}" style="width:100%">Book ${p.kw} kW Survey</a>
      </div>
    `;
  }).join("");
}

function setCategory(cat) {
  calcCategory = cat;
  const r = document.getElementById("btnRes");
  const c = document.getElementById("btnCom");
  if (r) r.classList.toggle("active", cat === "residential");
  if (c) c.classList.toggle("active", cat === "commercial");
  updateCalculatorUI();
}

function calculateFromBill() {
  const slider = document.getElementById("billSlider");
  if (!slider) return;
  const bill = parseInt(slider.value, 10);
  document.getElementById("billDisplay").textContent = formatINR(bill);
  selectedKw = Math.max(1, Math.min(10, Math.round(bill / 850)));
  document.querySelectorAll(".preset-btn").forEach(b => b.classList.remove("active"));
  updateCalculatorUI();
}

function setKwPreset(kw) {
  selectedKw = kw;
  const approxBill = Math.min(15000, kw * 850);
  const slider = document.getElementById("billSlider");
  if (slider) slider.value = approxBill;
  const disp = document.getElementById("billDisplay");
  if (disp) disp.textContent = formatINR(approxBill);
  document.querySelectorAll(".preset-btn").forEach(btn => btn.classList.toggle("active", btn.textContent.startsWith(kw + " ")));
  updateCalculatorUI();
}

function updateCalculatorUI() {
  if (!document.getElementById("outKw")) return;
  const s = getSettings();
  const gross = s.prices[selectedKw] ? s.prices[selectedKw] : selectedKw * 60000;
  let subsidy = 0;
  if (calcCategory === "residential") {
    if (selectedKw === 1) subsidy = 30000;
    else if (selectedKw === 2) subsidy = 60000;
    else subsidy = 78000;
  }
  const net = Math.max(0, gross - subsidy);
  document.getElementById("outKw").textContent = selectedKw + " kW";
  document.getElementById("outGross").textContent = formatINR(gross);
  document.getElementById("outSubsidy").textContent = calcCategory === "residential" ? formatINR(subsidy) : "₹0 (Commercial)";
  document.getElementById("outNet").textContent = formatINR(net);
  document.getElementById("outSavings").textContent = formatINR(selectedKw * 120 * 12 * 6 * 25);
}

function shareCalcOnWhatsApp() {
  const s = getSettings();
  const waNum = cleanPhoneForWA(s.phones[0]);
  const kw = document.getElementById("outKw").textContent;
  const gross = document.getElementById("outGross").textContent;
  const sub = document.getElementById("outSubsidy").textContent;
  const net = document.getElementById("outNet").textContent;
  const msg = `Hello ${s.companyName}, I checked the Solar Calculator:\n• System: ${kw} (${calcCategory})\n• Gross Cost: ${gross}\n• Subsidy: ${sub}\n• Net Cost: ${net}\nPlease schedule my Free Site Survey.`;
  window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, "_blank");
}

function transferCalcToSurvey() {
  window.location.href = "contact.html?kw=" + encodeURIComponent(selectedKw);
}

function updateEmiCalculator() {
  const amtEl = document.getElementById("emiAmount");
  if (!amtEl) return;
  const principal = Number(amtEl.value);
  const years = Number(document.getElementById("emiYears").value);
  const rate = Number(document.getElementById("emiRate").value);

  document.getElementById("emiAmtDisp").textContent = formatINR(principal);
  document.getElementById("emiYearsDisp").textContent = years + " Years";
  document.getElementById("emiRateDisp").textContent = rate.toFixed(1) + "% p.a.";

  const r = rate / 12 / 100;
  const n = years * 12;
  const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPay = emi * n;
  const estBillSave = Math.round((principal / 60000) * 120 * 6);

  document.getElementById("emiOutMonthly").textContent = formatINR(emi) + " / mo";
  document.getElementById("emiOutTotal").textContent = formatINR(totalPay);
  document.getElementById("emiOutInterest").textContent = formatINR(Math.max(0, totalPay - principal));
  document.getElementById("emiOutSave").textContent = formatINR(estBillSave) + " / mo";
}

// ================= PROJECTS PAGE =================
let activeProjCat = "All";
let activeProjDiscom = "All";

function filterProjects(cat, btn) {
  activeProjCat = cat;
  document.querySelectorAll('[data-filter-group="projCat"]').forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderProjects();
}

function filterProjectsDiscom(discom) {
  activeProjDiscom = discom;
  renderProjects();
}

function renderProjects(limit) {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  const qEl = document.getElementById("projectSearch");
  const q = qEl ? qEl.value.trim().toLowerCase() : "";

  let projects = getStore(KEYS.PROJECTS, DEFAULT_PROJECTS);
  if (activeProjCat !== "All") projects = projects.filter(p => p.category === activeProjCat);
  if (activeProjDiscom !== "All") projects = projects.filter(p => p.discom === activeProjDiscom);
  if (q) {
    projects = projects.filter(p =>
      (p.title + " " + p.location + " " + p.discom + " " + p.capacity + " " + (p.team || "")).toLowerCase().includes(q)
    );
  }

  const sumCount = document.getElementById("sumProjCount");
  if (sumCount) {
    const totalKw = projects.reduce((acc, p) => acc + (parseFloat(p.capacity) || p.kwNum || 0), 0);
    sumCount.textContent = projects.length;
    document.getElementById("sumProjKw").textContent = totalKw + " kW";
    document.getElementById("sumProjUnits").textContent = (totalKw * 1440).toLocaleString("en-IN") + " Units/yr";
  }

  if (limit) projects = projects.slice(0, limit);

  if (!projects.length) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);">No matching projects found for this search or filter.</div>`;
    return;
  }
  grid.innerHTML = projects.map((p, idx) => `
    <div class="card reveal reveal-up stagger-${(idx % 3) + 1}">
      ${p.image ? `<img class="proj-img" src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" />` : ""}
      <span class="proj-tag">${esc(p.category)} • ${esc(p.capacity)}</span>
      <h3 style="font-size:1.06rem;color:var(--primary);margin-bottom:6px;">${esc(p.title)}</h3>
      <p style="font-size:0.88rem;color:var(--muted);">${esc(p.desc)}</p>
      ${p.team ? `<div style="font-size:0.8rem;color:var(--primary-light);font-weight:600;margin-top:8px;">👷 Executed by: ${esc(p.team)}</div>` : ""}
      <div class="proj-meta">
        <span>📍 ${esc(p.location)}</span>
        <strong>${esc(p.discom)}</strong>
      </div>
    </div>
  `).join("");
  initScrollAnimations();
}

// ================= EMPLOYEES CORNER (ADMIN-EDITABLE TEAMS, NOTICES, STARS, DUTY PASS) =================
function renderTwentyFieldTeams() {
  const container = document.getElementById("twentyTeamsGrid");
  if (!container) return;
  const qEl = document.getElementById("teamSearch");
  const q = qEl ? qEl.value.trim().toLowerCase() : "";
  const teams = getStore(KEYS.TEAMS, DEFAULT_TEAMS);

  const filtered = teams.filter(t => !q || (`${t.name} ${t.zone} ${t.structure}`).toLowerCase().includes(q));
  if (!filtered.length) {
    container.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);">No field team matched "${esc(q)}".</div>`;
    return;
  }
  container.innerHTML = filtered.map(t => `
    <div class="team-chip">
      <strong>${esc(t.name)}</strong>
      <small>${esc(t.structure)}</small>
      <small style="color:var(--primary-light);margin-top:3px;">📍 ${esc(t.zone)}</small>
    </div>
  `).join("");

  // Populate Duty Pass team dropdown from live teams
  const dpTeam = document.getElementById("dpTeam");
  if (dpTeam && dpTeam.dataset.loaded !== "1") {
    dpTeam.innerHTML = teams.map(t => `<option value="${esc(t.name)}">${esc(t.name)} (${esc(t.zone)})</option>`).join("") +
      `<option value="Survey Team">Survey Team</option><option value="Basta Head Office">Basta Head Office</option>`;
    dpTeam.dataset.loaded = "1";
  }
}

function updateDutyPassPreview() {
  if (!document.getElementById("dpOutName")) return;
  document.getElementById("dpOutName").textContent = document.getElementById("dpName").value.trim() || "Employee Name";
  document.getElementById("dpOutRole").textContent = document.getElementById("dpRole").value;
  document.getElementById("dpOutTeam").textContent = document.getElementById("dpTeam").value;
  document.getElementById("dpOutSite").textContent = document.getElementById("dpSite").value.trim() || "Basta / Balasore Site";
  document.getElementById("dpOutDate").textContent = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function renderHRNotices() {
  const grid = document.getElementById("hrNoticesGrid");
  if (!grid) return;
  const notices = getStore(KEYS.HR_NOTICES, DEFAULT_HR_NOTICES);
  grid.innerHTML = notices.length ? notices.map((n, idx) => `
    <div class="card reveal reveal-up stagger-${(idx % 3) + 1}">
      <span class="update-badge">${esc(n.tag)}</span>
      <span class="update-date">${esc(n.date)}</span>
      <h3 style="font-size:1.05rem;color:var(--primary);margin-bottom:8px;">${esc(n.title)}</h3>
      <p style="font-size:0.9rem;color:var(--muted);">${esc(n.desc)}</p>
    </div>
  `).join("") : `<p style="color:var(--muted);">No HR notices posted yet.</p>`;
  initScrollAnimations();
}

function renderStarPerformers() {
  const grid = document.getElementById("starPerformersGrid");
  if (!grid) return;
  const stars = getStore(KEYS.STARS, DEFAULT_STARS);
  grid.innerHTML = stars.length ? stars.map((st, idx) => `
    <div class="card featured reveal reveal-zoom stagger-${(idx % 3) + 1}">
      <span class="ribbon">🏆 Recognition</span>
      <div style="font-size:0.8rem;font-weight:700;color:var(--accent-dark);margin-bottom:6px;">${esc(st.award)}</div>
      <h3 style="color:var(--primary);font-size:1.15rem;margin-bottom:4px;">${esc(st.name)}</h3>
      <div style="font-size:0.84rem;font-weight:600;color:var(--muted);margin-bottom:10px;">${esc(st.role)}</div>
      <p style="font-size:0.9rem;color:var(--text);">${esc(st.note)}</p>
    </div>
  `).join("") : `<p style="color:var(--muted);">No star performers posted yet.</p>`;
  initScrollAnimations();
}

// ================= PHOTO GALLERY CORNER & LIGHTBOX =================
let activeGalleryCat = "All";

function filterGallery(cat, btn) {
  activeGalleryCat = cat;
  document.querySelectorAll('[data-filter-group="galleryCat"]').forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderGallery();
}

function renderGallery(limit) {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  const qEl = document.getElementById("gallerySearch");
  const q = qEl ? qEl.value.trim().toLowerCase() : "";

  let items = getStore(KEYS.GALLERY, DEFAULT_GALLERY);
  if (activeGalleryCat !== "All") items = items.filter(g => g.category === activeGalleryCat);
  if (q) {
    items = items.filter(g => (g.title + " " + g.location + " " + g.category + " " + g.desc).toLowerCase().includes(q));
  }
  const badge = document.getElementById("galleryCountBadge");
  if (badge) badge.textContent = `${items.length} Photo${items.length === 1 ? "" : "s"}`;

  if (limit) items = items.slice(0, limit);
  currentGalleryList = items;

  if (!items.length) {
    grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--muted);">No photos match your search. Add photos via the Admin Portal.</div>`;
    return;
  }
  grid.innerHTML = items.map((g, idx) => `
    <div class="gallery-card reveal reveal-up stagger-${(idx % 3) + 1}" onclick="openLightbox(${idx})">
      <img class="gallery-thumb" src="${esc(g.image)}" alt="${esc(g.title)}" loading="lazy" />
      <div class="gallery-info">
        <span class="proj-tag">${esc(g.category)}</span>
        <h3>${esc(g.title)}</h3>
        <p>${esc(g.desc)}</p>
        <div class="gallery-meta">
          <span>📍 ${esc(g.location)}</span>
          <span>🗓️ ${esc(g.date)}</span>
        </div>
      </div>
    </div>
  `).join("");
  initScrollAnimations();
}

function openLightbox(idx) {
  const overlay = document.getElementById("lightboxOverlay");
  if (!overlay || !currentGalleryList.length) return;
  lightboxIndex = idx;
  updateLightboxView();
  overlay.classList.add("open");
}

function updateLightboxView() {
  const item = currentGalleryList[lightboxIndex];
  if (!item) return;
  document.getElementById("lbImg").src = item.image;
  document.getElementById("lbTitle").textContent = item.title;
  document.getElementById("lbMeta").textContent = `${item.category} • ${item.location} • ${item.date}`;
  document.getElementById("lbDesc").textContent = item.desc;
}

function stepLightbox(dir) {
  if (!currentGalleryList.length) return;
  lightboxIndex = (lightboxIndex + dir + currentGalleryList.length) % currentGalleryList.length;
  updateLightboxView();
}

function closeLightbox() {
  const overlay = document.getElementById("lightboxOverlay");
  if (overlay) overlay.classList.remove("open");
}

document.addEventListener("keydown", (e) => {
  const overlay = document.getElementById("lightboxOverlay");
  if (!overlay || !overlay.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") stepLightbox(1);
  if (e.key === "ArrowLeft") stepLightbox(-1);
});

// ================= CAREERS, PARTNER ESTIMATOR & FORMS =================
function updatePartnerEstimator() {
  const slider = document.getElementById("partnerDeals");
  if (!slider) return;
  const deals = Number(slider.value);
  const avgKw = Number(document.getElementById("partnerAvgKw").value);
  const totalKw = deals * avgKw;
  document.getElementById("partnerDealsDisp").textContent = deals + " Installations / mo";
  document.getElementById("partnerOutKw").textContent = totalKw + " kW / month";
  document.getElementById("partnerOutEarn").textContent = `${formatINR(totalKw * 1500)} – ${formatINR(totalKw * 2500)}`;
}

function renderPublicUpdates() {
  const grid = document.getElementById("publicUpdatesGrid");
  if (!grid) return;
  const updates = getStore(KEYS.UPDATES, DEFAULT_UPDATES);
  grid.innerHTML = updates.length ? updates.map((u, idx) => `
    <div class="card reveal reveal-up stagger-${(idx % 3) + 1}">
      <span class="update-badge">${esc(u.tag)}</span>
      <span class="update-date">${esc(u.date)}</span>
      <h3 style="font-size:1.05rem;color:var(--primary);margin-bottom:8px;">${esc(u.title)}</h3>
      <p style="font-size:0.9rem;color:var(--muted);">${esc(u.desc)}</p>
    </div>
  `).join("") : `<p style="color:var(--muted);">No updates posted yet.</p>`;
  initScrollAnimations();
}

function bindPublicForms() {
  const s = getSettings();
  const waNum = cleanPhoneForWA(s.phones[0]);

  const params = new URLSearchParams(window.location.search);
  const kwParam = params.get("kw");
  const sizeSelect = document.getElementById("surveySize");
  if (kwParam && sizeSelect) {
    const num = parseInt(kwParam, 10);
    const val = num >= 10 ? "10 kW+" : num >= 5 ? "5 kW" : num + " kW";
    for (let opt of sizeSelect.options) {
      if (opt.value === val) sizeSelect.value = val;
    }
  }

  const surveyForm = document.getElementById("surveyForm");
  if (surveyForm) {
    surveyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const surveys = getStore(KEYS.SURVEYS, []);
      const name = document.getElementById("surveyName").value.trim();
      const phone = document.getElementById("surveyPhone").value.trim();
      const discom = document.getElementById("surveyDiscom").value;
      const size = document.getElementById("surveySize").value;
      const msg = document.getElementById("surveyMsg").value.trim();
      surveys.unshift({ id: Date.now(), date: new Date().toLocaleString("en-IN"), name, phone, discom, size, msg, status: "Pending", reply: "" });
      setStore(KEYS.SURVEYS, surveys);
      const waText = `New Free Site Survey Request:\nName: ${name}\nPhone: ${phone}\nDISCOM: ${discom}\nSize: ${size}\nAddress: ${msg || "Not provided"}`;
      const box = document.getElementById("surveyConfirm");
      box.style.display = "block";
      box.innerHTML = `✅ <strong>Site Survey Registered!</strong> Thank you, <strong>${esc(name)}</strong>. Our Basta Survey Team will call <strong>${esc(phone)}</strong>.<br/><a class="btn btn-sm btn-wa" style="margin-top:10px;" href="https://wa.me/${waNum}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener">💬 Send Instant Copy on WhatsApp</a>`;
      e.target.reset();
    });
  }

  const leadForm = document.getElementById("leadForm");
  if (leadForm) {
    leadForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const leads = getStore(KEYS.LEADS, []);
      const name = document.getElementById("leadName").value.trim();
      const phone = document.getElementById("leadPhone").value.trim();
      const size = document.getElementById("leadSize").value;
      leads.unshift({ id: Date.now(), date: new Date().toLocaleString("en-IN"), name, phone, consumer: document.getElementById("leadConsumer").value.trim(), size, status: "Pending", reply: "" });
      setStore(KEYS.LEADS, leads);
      const box = document.getElementById("leadConfirm");
      box.style.display = "block";
      box.innerHTML = `✅ <strong>Partner Lead Submitted!</strong> Recorded for ${esc(name)} (${esc(size)}).`;
      e.target.reset();
    });
  }

  const careerForm = document.getElementById("careerForm");
  if (careerForm) {
    careerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const apps = getStore(KEYS.CAREERS, []);
      const name = document.getElementById("carName").value.trim();
      const role = document.getElementById("carRole").value;
      const phone = document.getElementById("carPhone").value.trim();
      const city = document.getElementById("carCity").value.trim();
      apps.unshift({ id: Date.now(), date: new Date().toLocaleString("en-IN"), name, phone, role, exp: document.getElementById("carExp").value.trim(), city, status: "Pending", reply: "" });
      setStore(KEYS.CAREERS, apps);
      const waText = `Job Application — ${s.companyName}:\nName: ${name}\nRole: ${role}\nPhone: ${phone}\nCity: ${city}`;
      const box = document.getElementById("careerConfirm");
      box.style.display = "block";
      box.innerHTML = `✅ <strong>Application Received!</strong> Thank you, <strong>${esc(name)}</strong>. HR at Basta office has logged your application for <strong>${esc(role)}</strong>.<br/><a class="btn btn-sm btn-wa" style="margin-top:10px;" href="https://wa.me/${waNum}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener">💬 Send Resume / Info on WhatsApp</a>`;
      e.target.reset();
    });
  }

  const staffForm = document.getElementById("staffRequestForm");
  if (staffForm) {
    staffForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const list = getStore(KEYS.STAFF_REQUESTS, []);
      const name = document.getElementById("stfName").value.trim();
      const team = document.getElementById("stfTeam").value;
      const reqType = document.getElementById("stfType").value;
      list.unshift({ id: Date.now(), date: new Date().toLocaleString("en-IN"), name, phone: document.getElementById("stfPhone").value.trim(), team, role: reqType, msg: document.getElementById("stfMsg").value.trim(), status: "Pending", reply: "" });
      setStore(KEYS.STAFF_REQUESTS, list);
      const box = document.getElementById("staffConfirm");
      box.style.display = "block";
      box.innerHTML = `✅ <strong>Staff Request Logged!</strong> Your <strong>${esc(reqType)}</strong> request (${esc(team)}) has been forwarded to the Office HR & Duty Coordinator desk.`;
      e.target.reset();
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyDynamicPageText();
  const page = document.body.getAttribute("data-page");
  if (page === "home") {
    renderProjects(3);
    renderTestimonials();
    renderGallery(3);
  }
  if (page === "services") {
    renderPackages();
    updateCalculatorUI();
    updateEmiCalculator();
    if (window.location.hash === "#calc-tab") switchSectionTab("services", "srv-calc", document.getElementById("calcTabBtn"));
    if (window.location.hash === "#emi-tab") switchSectionTab("services", "srv-emi", document.getElementById("emiTabBtn"));
  }
  if (page === "projects") {
    renderProjects();
  }
  if (page === "employees") {
    renderTwentyFieldTeams();
    renderHRNotices();
    renderStarPerformers();
    updateDutyPassPreview();
  }
  if (page === "gallery") {
    renderGallery();
  }
  if (page === "careers") {
    renderPublicUpdates();
    updatePartnerEstimator();
  }
  bindPublicForms();
  initScrollAnimations();
});


// ================= v15: GLOBAL LIVE TEAMS & CIRCLES SYNC ACROSS ENTIRE SITE =================
function syncAllTeamSelectsAndViews() {
  const teams = getStore(KEYS.TEAMS, DEFAULT_TEAMS);
  const s = typeof getSettings === "function" ? getSettings() : { workforceCount: "250+" };

  // 1. Live team count on Home Page hero & growth strip
  const statTeams = document.getElementById("statTeams");
  if (statTeams) statTeams.textContent = teams.length + " Teams";
  const heroTeamsStat = document.getElementById("heroTeamsStat");
  if (heroTeamsStat) heroTeamsStat.textContent = (s.workforceCount || "250+") + " Workforce • " + teams.length + " Teams";

  // 2. Live Teams & Circles showcase grid on Home Page
  const homeGrid = document.getElementById("homeTeamsGrid");
  if (homeGrid) {
    homeGrid.innerHTML = teams.map(t => `
      <div class="home-team-pill">
        <strong>${esc(t.name)}</strong>
        <span class="team-circle-badge">📍 ${esc(t.zone)}</span>
        <small>${esc(t.structure || "1 Lead Technician + 3 Helper Techs")}</small>
      </div>
    `).join("");
  }

  // 3. Re-sync Employees Corner grid if present
  if (typeof renderTwentyFieldTeams === "function" && document.getElementById("twentyTeamsGrid")) {
    const dp = document.getElementById("dpTeam");
    if (dp) dp.dataset.loaded = "";
    renderTwentyFieldTeams();
  }

  // 4. Populate ALL team <select> dropdowns across Employees & Admin pages
  const selectIds = ["dpTeam", "expTeam", "qcTeam", "dspTeam", "tlTeam", "chTeam"];
  const extraOpts = '<option value="Survey Team">Survey Team</option><option value="Basta Head Office">Basta Head Office</option>';
  selectIds.forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const prevVal = sel.value;
    sel.innerHTML = teams.map(t => `<option value="${esc(t.name)}">${esc(t.name)} (${esc(t.zone)})</option>`).join("") + extraOpts;
    if (prevVal && Array.from(sel.options).some(o => o.value === prevVal)) {
      sel.value = prevVal;
    }
  });
}

// ================= v15: CENTERED SWIPEABLE ALL-FUNCTIONS CAROUSEL ON HOME PAGE =================
(function initHomeFunctionsCarousel() {
  const HOME_FUNCTIONS = [
    { icon: "⚡", cat: "Subsidy & EMI", title: "PM Surya Ghar Subsidy, ROI & EMI Calculator", desc: "Calculate exact ₹30,000–₹78,000 DBT subsidy, monthly electricity bill savings, payback period, and bank loan EMI.", tags: ["Up to ₹78,000 Subsidy", "Savings Graph", "Bank EMI"], href: "services.html#calc-tab", cta: "Open Calculator →" },
    { icon: "🏠", cat: "Smart Estimator", title: "Rooftop Size & Panel Fit Estimator", desc: "Enter your rooftop dimensions to check exact solar kW capacity, panel count, and cyclone-safe structure spacing.", tags: ["Sq.ft to kW", "Panel Layout", "Instant Result"], href: "services.html", cta: "Estimate Rooftop →" },
    { icon: "🔋", cat: "Power Backup", title: "Hybrid Solar & Battery Backup Sizer", desc: "Plan fans, lights, AC, and inverter-battery backup hours for power cuts with lithium or tubular battery sizing.", tags: ["Hybrid Inverter", "Backup Hours", "Odisha Ready"], href: "services.html", cta: "Size Hybrid System →" },
    { icon: "⚖️", cat: "Compare Tech", title: "Solar Panel & Inverter Comparison", desc: "Compare Mono PERC vs TOPCon Bifacial panels and top inverter warranties side-by-side before choosing your plant.", tags: ["TOPCon vs Mono", "25-Yr Warranty", "Side-by-Side"], href: "services.html", cta: "Compare Panels →" },
    { icon: "📄", cat: "Instant Quote", title: "Branded PDF Quotation & Commercial ROI", desc: "Generate an official M/S. Amarnath Solar GST quotation PDF plus 40% Accelerated Depreciation ROI for businesses.", tags: ["PDF Download", "GSTIN Verified", "Commercial ROI"], href: "services.html#calc-tab", cta: "Generate PDF Quote →" },
    { icon: "📍", cat: "Order Tracking", title: "Live 5-Stage Customer Status Tracker", desc: "Track your solar installation live from Site Survey and Portal Filing to Net Metering and DBT Subsidy credit.", tags: ["5 Live Stages", "All 4 DISCOMs", "Real-Time"], href: "projects.html", cta: "Track My Solar →" },
    { icon: "📸", cat: "Portfolio", title: "Photo, Video & Before/After Gallery", desc: "Explore commissioned rooftops across Odisha, before/after transformations, and field installation highlights.", tags: ["Before/After", "Video Gallery", "HD Zoom"], href: "gallery.html", cta: "Open Gallery →" },
    { icon: "🛠️", cat: "Customer Care", title: "Service Support, AMC & Digital Contact Card", desc: "Raise service or net-meter requests, explore 5-Year AMC plans, save our 1-Click contact card, or view office directions.", tags: ["Service Desk", "5-Yr AMC", "1-Click Contact"], href: "contact.html", cta: "Open Support →" },
    { icon: "🤝", cat: "Growth & Jobs", title: "Careers, Refer & Earn + Partner Program", desc: "Apply for solar careers in Odisha, earn referral rewards, or join as an authorized Channel Partner.", tags: ["Careers", "Refer & Earn", "Channel Partners"], href: "careers.html", cta: "Explore Opportunities →" }
  ];

  function setupCarousel() {
    const viewport = document.getElementById("fnViewport");
    const track = document.getElementById("fnTrack");
    const dotsWrap = document.getElementById("fnDots");
    const counterEl = document.getElementById("fnSlideCounter");
    const prevBtn = document.getElementById("fnPrevBtn");
    const nextBtn = document.getElementById("fnNextBtn");
    if (!viewport || !track || !dotsWrap) return;

    const total = HOME_FUNCTIONS.length;
    let current = 0;

    track.innerHTML = HOME_FUNCTIONS.map((fn, idx) => `
      <div class="fn-slide${idx === 0 ? " is-active" : ""}" data-idx="${idx}">
        <div class="fn-card">
          <div class="fn-icon-circle">${fn.icon}</div>
          <span class="fn-cat-badge">${esc(fn.cat)}</span>
          <h3>${esc(fn.title)}</h3>
          <p>${esc(fn.desc)}</p>
          <div class="fn-tags">${fn.tags.map(t => `<span class="fn-tag">${esc(t)}</span>`).join("")}</div>
          <a href="${fn.href}" class="btn btn-accent">${esc(fn.cta)}</a>
        </div>
      </div>
    `).join("");

    dotsWrap.innerHTML = HOME_FUNCTIONS.map((_, idx) =>
      `<button type="button" class="fn-dot${idx === 0 ? " is-active" : ""}" data-idx="${idx}" aria-label="Function ${idx + 1}"></button>`
    ).join("");

    const slides = Array.from(track.children);
    const dots = Array.from(dotsWrap.children);

    function goTo(index) {
      current = (index + total) % total;
      track.style.transform = `translate3d(${-current * 100}%, 0, 0)`;
      slides.forEach((sl, i) => sl.classList.toggle("is-active", i === current));
      dots.forEach((dt, i) => dt.classList.toggle("is-active", i === current));
      if (counterEl) {
        counterEl.textContent = String(current + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goTo(current + 1));
    dotsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".fn-dot");
      if (btn) goTo(Number(btn.dataset.idx));
    });

    // Smooth Touch & Mouse Swipe (horizontal lock only, never blocks vertical scroll)
    let startX = 0, startY = 0, dx = 0, isDragging = false, axisLocked = null;

    function onStart(x, y) {
      startX = x; startY = y; dx = 0; isDragging = true; axisLocked = null;
    }

    function onMove(x, y, e) {
      if (!isDragging) return;
      const diffX = x - startX;
      const diffY = y - startY;
      if (!axisLocked) {
        if (Math.abs(diffX) > 8 || Math.abs(diffY) > 8) {
          axisLocked = Math.abs(diffX) >= Math.abs(diffY) ? "x" : "y";
        }
      }
      if (axisLocked === "x") {
        if (e && e.cancelable) e.preventDefault();
        viewport.classList.add("is-dragging");
        dx = diffX;
        const pct = (dx / Math.max(1, viewport.clientWidth)) * 100;
        track.style.transform = `translate3d(${-current * 100 + pct}%, 0, 0)`;
      }
    }

    function onEnd() {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove("is-dragging");
      if (axisLocked === "x") {
        const threshold = Math.min(60, viewport.clientWidth * 0.16);
        if (dx < -threshold) goTo(current + 1);
        else if (dx > threshold) goTo(current - 1);
        else goTo(current);
      }
      axisLocked = null;
      dx = 0;
    }

    viewport.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) onStart(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    viewport.addEventListener("touchmove", (e) => {
      if (e.touches.length === 1) onMove(e.touches[0].clientX, e.touches[0].clientY, e);
    }, { passive: false });
    viewport.addEventListener("touchend", onEnd, { passive: true });
    viewport.addEventListener("touchcancel", onEnd, { passive: true });

    viewport.addEventListener("mousedown", (e) => {
      if (e.target.closest("a, button")) return;
      onStart(e.clientX, e.clientY);
    });
    window.addEventListener("mousemove", (e) => { if (isDragging) onMove(e.clientX, e.clientY); }, { passive: true });
    window.addEventListener("mouseup", onEnd, { passive: true });

    viewport.setAttribute("tabindex", "0");
    viewport.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") goTo(current - 1);
      if (e.key === "ArrowRight") goTo(current + 1);
    });

    goTo(0);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      setupCarousel();
      syncAllTeamSelectsAndViews();
    });
  } else {
    setupCarousel();
    syncAllTeamSelectsAndViews();
  }

  // Re-sync live teams & circles whenever Cloudflare KV cloud sync finishes pulling fresh data!
  window.addEventListener("amarnath:cloudSynced", syncAllTeamSelectsAndViews);
  window.addEventListener("storage", (e) => {
    if (!e.key || e.key === KEYS.TEAMS) syncAllTeamSelectsAndViews();
  });
})();


// ================= v25 HOMEPAGE ADMIN-ONLY AUTO-SCROLL PHOTO & EVENT BANNER SHOWCASE =================
(function initHomeBannerShowcase() {
  let rafId = null;
  let pausedUntil = 0;
  let isPointerDown = false;
  let initializedListeners = false;

  function renderHomeBanners() {
    const section = document.getElementById("homeBannerShowcaseSection");
    const viewport = document.getElementById("homeBannerViewport");
    const track = document.getElementById("homeBannerTrack");
    if (!section || !viewport || !track) return;

    const key = (typeof KEYS !== "undefined" && KEYS.HOME_BANNERS) ? KEYS.HOME_BANNERS : "amarnath_solar_home_banners_v25";
    const banners = getStore(key, []);
    if (!Array.isArray(banners) || !banners.length) {
      section.style.display = "none";
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      return;
    }

    section.style.display = "block";
    // Duplicate items seamlessly if >= 2 banners for smooth infinite left-to-right auto-scroll
    const renderItems = banners.length >= 2 ? [...banners, ...banners] : banners;

    track.innerHTML = renderItems.map((b, idx) => `
      <div class="hb-card" data-hb-idx="${idx % banners.length}">
        <img src="${esc(b.image)}" alt="${esc(b.title || "Event Banner")}" loading="lazy" />
        ${b.badge ? `<span class="hb-badge">${esc(b.badge)}</span>` : ""}
        ${b.title ? `<div class="hb-caption">${esc(b.title)}</div>` : ""}
      </div>
    `).join("");

    // Tap any homepage banner/photo -> go directly to full Photo Gallery page
    let hbTapX = 0, hbTapY = 0;
    track.addEventListener("pointerdown", (e) => { hbTapX = e.clientX; hbTapY = e.clientY; }, { passive: true });
    track.onclick = (e) => {
      if (Math.abs(e.clientX - hbTapX) > 12 || Math.abs(e.clientY - hbTapY) > 12) return;
      if (e.target.closest(".hb-card")) {
        window.location.href = "gallery.html";
      }
    };

    if (!initializedListeners) {
      initializedListeners = true;
      const pause = (ms) => { pausedUntil = Date.now() + (ms || 2500); };

      viewport.addEventListener("touchstart", () => { isPointerDown = true; pause(3000); }, { passive: true });
      viewport.addEventListener("touchend", () => { isPointerDown = false; pause(2200); }, { passive: true });
      viewport.addEventListener("touchcancel", () => { isPointerDown = false; pause(2200); }, { passive: true });
      viewport.addEventListener("mouseenter", () => { isPointerDown = true; });
      viewport.addEventListener("mouseleave", () => { isPointerDown = false; pause(1000); });
      viewport.addEventListener("wheel", () => pause(2200), { passive: true });

      const prevBtn = document.getElementById("hbPrevBtn");
      const nextBtn = document.getElementById("hbNextBtn");
      if (prevBtn) prevBtn.addEventListener("click", () => {
        pause(2600);
        viewport.scrollBy({ left: -300, behavior: "smooth" });
      });
      if (nextBtn) nextBtn.addEventListener("click", () => {
        pause(2600);
        viewport.scrollBy({ left: 300, behavior: "smooth" });
      });
    }

    // Start smooth Left -> Right auto-scroll (content glides smoothly from left to right; starts at half-width so it flows left-to-right cleanly)
    if (rafId) cancelAnimationFrame(rafId);
    if (banners.length >= 2) {
      requestAnimationFrame(() => {
        const half = Math.floor(track.scrollWidth / 2);
        if (viewport.scrollLeft <= 2 && half > 0) {
          viewport.scrollLeft = half;
        }
        let lastTs = performance.now();
        function tick(now) {
          const dt = Math.min(40, now - lastTs);
          lastTs = now;
          const halfW = track.scrollWidth / 2;
          const cmsA = (window.__AMARNATH_CMS__ && window.__AMARNATH_CMS__.animations) || {};
          const allowAuto = cmsA.bannerAutoScroll !== false;
          const speedMap = { slow: 0.022, medium: 0.042, fast: 0.075 };
          const spd = speedMap[cmsA.bannerSpeed] || 0.042;
          const dir = cmsA.bannerDir || "ltr";
          if (allowAuto && !isPointerDown && Date.now() > pausedUntil && halfW > viewport.clientWidth) {
            if (dir === "rtl") {
              viewport.scrollLeft += (dt * spd);
              if (viewport.scrollLeft >= halfW) viewport.scrollLeft = 1;
            } else {
              viewport.scrollLeft -= (dt * spd);
              if (viewport.scrollLeft <= 1) viewport.scrollLeft = halfW;
            }
          }
          rafId = requestAnimationFrame(tick);
        }
        rafId = requestAnimationFrame(tick);
      });
    }
  }

  window.renderHomeBanners = renderHomeBanners;
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderHomeBanners);
  } else {
    renderHomeBanners();
  }
  window.addEventListener("amarnath:cloudSynced", renderHomeBanners);
})();


// ================= v26 UNIVERSAL CLICKABLE HOME ELEMENTS -> APPROPRIATE PAGES =================
(function initHomeClickableRouting() {
  if (!document.body || document.body.getAttribute("data-page") !== "home") return;

  let downX = 0, downY = 0;
  document.addEventListener("pointerdown", (e) => {
    downX = e.clientX;
    downY = e.clientY;
  }, { passive: true });

  document.addEventListener("click", (e) => {
    // Ignore drags/swipes or direct clicks on links/buttons/inputs
    if (window.__AMARNATH_CMS__ && window.__AMARNATH_CMS__.animations && window.__AMARNATH_CMS__.animations.clickableHomeCards === false) return;
    if (Math.abs(e.clientX - downX) > 14 || Math.abs(e.clientY - downY) > 14) return;
    if (e.target.closest("a, button, input, select, textarea, .lightbox-overlay")) return;

    // 1. Any explicit data-go element (Hero stats, Growth strip pills, Solar animation, 6-Step cards)
    const goEl = e.target.closest("[data-go]");
    if (goEl) {
      window.location.href = goEl.getAttribute("data-go");
      return;
    }

    // 2. Whole Middle Swipeable Function Card (.fn-card) -> its tool page
    const fnCard = e.target.closest(".fn-card");
    if (fnCard) {
      const link = fnCard.querySelector("a[href]");
      if (link) {
        window.location.href = link.getAttribute("href");
        return;
      }
    }

    // 3. Home Page Photo Gallery Highlights -> full gallery.html (instead of only lightbox)
    const galCard = e.target.closest("#galleryGrid .gallery-card, #galleryGrid .card, #galleryGrid img");
    if (galCard) {
      e.preventDefault();
      e.stopImmediatePropagation();
      window.location.href = "gallery.html";
      return;
    }

    // 4. Home Page Featured Projects cards -> projects.html
    if (e.target.closest("#projectsGrid .card, #projectsGrid .proj-card")) {
      window.location.href = "projects.html";
      return;
    }

    // 5. Home Page Testimonials cards -> projects.html
    if (e.target.closest("#testimonialsGrid .card, #testimonialsGrid .test-card")) {
      window.location.href = "projects.html";
      return;
    }

    // 6. Home Page Active Field Teams & Circles pills -> employees.html
    if (e.target.closest("#homeTeamsGrid .home-team-pill")) {
      window.location.href = "employees.html";
      return;
    }
  }, true); // Capture phase so Home Page gallery clicks route cleanly to gallery.html!
})();
