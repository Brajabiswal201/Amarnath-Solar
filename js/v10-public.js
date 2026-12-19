// ================= v10 PUBLIC TOOLS: THEME TOGGLE, ROOFTOP FIT ESTIMATOR, BEFORE/AFTER SLIDER, VCF CONTACT CARD & 5-STAR REVIEW FORM =================

// 1. DARK MODE / HIGH-CONTRAST THEME TOGGLE
function applySavedTheme() {
  const mode = localStorage.getItem(KEYS.THEME) || "light";
  document.body.classList.toggle("dark-theme", mode === "dark");
  document.querySelectorAll(".theme-toggle-btn").forEach(btn => {
    btn.textContent = mode === "dark" ? "☀️ Light" : "🌙 Dark";
  });
}

function toggleSiteTheme() {
  const isDark = document.body.classList.contains("dark-theme");
  localStorage.setItem(KEYS.THEME, isDark ? "light" : "dark");
  applySavedTheme();
}

function injectThemeButton() {
  const meta = document.querySelector(".top-bar-meta");
  if (meta && !document.getElementById("headerThemeBtn")) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "headerThemeBtn";
    btn.className = "theme-toggle-btn";
    btn.onclick = toggleSiteTheme;
    meta.appendChild(btn);
  }
  applySavedTheme();
}

// 2. ROOFTOP SIZE & PANEL FIT ESTIMATOR (SERVICES PAGE)
function calcRooftopFit() {
  const len = Number(document.getElementById("rfLen")?.value || 0);
  const wid = Number(document.getElementById("rfWid")?.value || 0);
  const shadePct = Number(document.getElementById("rfShade")?.value || 0);
  const panelW = Number(document.getElementById("rfPanelW")?.value || 550);
  if (!document.getElementById("rfGrossArea")) return;

  const grossSqft = Math.max(len * wid, 0);
  const usableSqft = Math.round(grossSqft * (1 - shadePct / 100));
  // Standard rooftop solar needs ~85-90 sq ft per kW (including walkway & tilt spacing)
  const maxKw = Math.max(Math.floor((usableSqft / 85) * 2) / 2, 0);
  const panelCount = maxKw > 0 ? Math.max(Math.round((maxKw * 1000) / panelW), 1) : 0;
  const estAnnualUnits = Math.round(maxKw * 1450);

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt("rfGrossArea", grossSqft.toLocaleString("en-IN") + " sq ft");
  setTxt("rfUsableArea", usableSqft.toLocaleString("en-IN") + " sq ft");
  setTxt("rfMaxKw", maxKw + " kW");
  setTxt("rfPanels", panelCount + " Panels (" + panelW + "W)");
  setTxt("rfAnnualUnits", estAnnualUnits.toLocaleString("en-IN") + " Units / Yr");
}

// 3. INTERACTIVE BEFORE / AFTER ROOFTOP SLIDER (PROJECTS PAGE)
function updateBeforeAfterSlider(val) {
  const pct = Math.min(Math.max(Number(val) || 50, 5), 95);
  const afterEl = document.getElementById("baAfterLayer");
  const divEl = document.getElementById("baDivider");
  if (afterEl) afterEl.style.clipPath = `inset(0 0 0 ${100 - pct}%)`;
  if (divEl) divEl.style.left = `${100 - pct}%`;
}

// 4. 1-CLICK SAVE CONTACT (.VCF) & PRINTABLE DIGITAL VISITING CARD (CONTACT PAGE)
function downloadVCard() {
  const s = getSettings();
  const vcfLines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${s.companyName}`,
    `ORG:${s.companyName};GSTIN ${s.gstin}`,
    `TITLE:CEO ${s.ceoName} — Odisha Rooftop Solar EPC`,
    ...s.phones.map((p, idx) => `TEL;TYPE=${idx === 0 ? "WORK,VOICE,PREF" : "WORK,VOICE"}:${p}`),
    `EMAIL;TYPE=WORK:${s.email}`,
    `ADR;TYPE=WORK:;;${s.address};Balasore;Odisha;;India`,
    `NOTE:PM Surya Ghar Partner (TPNODL/TPCODL/TPWODL/TPSODL). GSTIN: ${s.gstin}`,
    "END:VCARD"
  ];
  const blob = new Blob([vcfLines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "MS-Amarnath-Solar-Contact.vcf";
  a.click();
}

function printDigitalVisitingCard() {
  const s = getSettings();
  const win = window.open("", "_blank", "width=560,height=440");
  if (!win) { alert("Allow pop-ups to print Digital Visiting Card."); return; }
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>Visiting Card — ${esc(s.companyName)}</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; background: #f1f5f9; display: flex; flex-direction: column; align-items: center; padding: 28px; margin: 0; }
  .vc { width: 420px; background: linear-gradient(135deg, #0f4c3a, #134e4a); color: #fff; border-radius: 16px; padding: 24px; box-shadow: 0 14px 32px rgba(0,0,0,0.2); border: 2px solid #f59e0b; }
  .vc h2 { margin: 0; font-size: 1.35rem; color: #fde68a; }
  .vc .sub { font-size: 0.78rem; opacity: 0.9; margin: 4px 0 14px; }
  .vc .meta { font-size: 0.84rem; line-height: 1.65; border-top: 1px solid rgba(255,255,255,0.2); padding-top: 12px; }
  .btn-p { margin-top: 18px; background: #0f4c3a; color: #fff; border: none; padding: 9px 20px; border-radius: 8px; font-weight: 700; cursor: pointer; }
  @media print { .btn-p { display: none; } body { background: #fff; } }
</style></head><body>
  <div class="vc">
    <h2>${esc(s.companyName)}</h2>
    <div class="sub">${esc(s.tagline)} • GSTIN: ${esc(s.gstin)}</div>
    <div class="meta">
      <strong>CEO:</strong> ${esc(s.ceoName)}<br/>
      <strong>Office:</strong> ${esc(s.address)}<br/>
      <strong>Helplines:</strong> ${s.phones.map(esc).join(" | ")}<br/>
      <strong>Email:</strong> ${esc(s.email)}
    </div>
  </div>
  <button class="btn-p" onclick="window.print()">🖨️ Print / Save Visiting Card PDF</button>
</body></html>`);
  win.document.close();
}

// 5. CUSTOMER 5-STAR REVIEW SUBMISSION FORM (PROJECTS PAGE -> ADMIN APPROVAL)
function initCustomerReviewForm() {
  const form = document.getElementById("custReviewForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.PENDING_REVIEWS, []);
    const rating = Number(document.getElementById("revRating").value || 5);
    const stars = "⭐".repeat(rating);
    const rec = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-IN"),
      name: document.getElementById("revName").value.trim(),
      meta: `${stars} • ${document.getElementById("revMeta").value.trim()}`,
      quote: document.getElementById("revQuote").value.trim(),
      rating
    };
    list.unshift(rec);
    setStore(KEYS.PENDING_REVIEWS, list);
    const box = document.getElementById("revConfirm");
    if (box) {
      box.style.display = "block";
      box.innerHTML = `✅ Thank you <strong>${esc(rec.name)}</strong>! Your ${rating}-Star review has been submitted for Admin approval.`;
    }
    form.reset();
  });
}

// 6. EMPLOYEE OVERTIME (OT) SUBMISSION FORM (EMPLOYEES CORNER)
function initOvertimeForm() {
  const form = document.getElementById("workerOtForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.OVERTIME, []);
    const rec = {
      id: Date.now(),
      month: (document.getElementById("otDate").value || getTodayISO()).slice(0, 7),
      date: document.getElementById("otDate").value || getTodayISO(),
      workerId: document.getElementById("otWorkerId").value.trim().toUpperCase(),
      workerName: document.getElementById("otWorkerName").value.trim(),
      hours: Number(document.getElementById("otHours").value) || 0,
      ratePerHr: 100,
      site: document.getElementById("otSite").value.trim(),
      status: "Pending"
    };
    list.unshift(rec);
    setStore(KEYS.OVERTIME, list);
    const box = document.getElementById("otConfirm");
    if (box) {
      box.style.display = "block";
      box.innerHTML = `✅ Overtime request (${rec.hours} hrs) for <strong>${esc(rec.workerName)}</strong> sent to Admin / Accountant for payroll approval!`;
    }
    form.reset();
  });
  const dEl = document.getElementById("otDate");
  if (dEl && !dEl.value) dEl.value = getTodayISO();
}

document.addEventListener("DOMContentLoaded", () => {
  injectThemeButton();
  calcRooftopFit();
  initCustomerReviewForm();
  initOvertimeForm();
});

window.toggleSiteTheme = toggleSiteTheme;
window.calcRooftopFit = calcRooftopFit;
window.updateBeforeAfterSlider = updateBeforeAfterSlider;
window.downloadVCard = downloadVCard;
window.printDigitalVisitingCard = printDigitalVisitingCard;
