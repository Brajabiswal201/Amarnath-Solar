// ================= v9 PUBLIC TOOLS: HYBRID BATTERY SIZING CALC, QC HANDOVER FORM & GUIDED SOLAR HELPER BOT =================

// 1. HYBRID SOLAR & BATTERY BACKUP SIZING CALCULATOR
function calcBatteryBackup() {
  const fans = Number(document.getElementById("batFans")?.value || 0);
  const lights = Number(document.getElementById("batLights")?.value || 0);
  const tvWifi = Number(document.getElementById("batTv")?.value || 0);
  const fridge = Number(document.getElementById("batFridge")?.value || 0);
  const ac = Number(document.getElementById("batAc")?.value || 0);
  const hrs = Math.max(Number(document.getElementById("batHours")?.value || 4), 1);

  if (!document.getElementById("batTotalWatts")) return;

  // Typical Indian household wattage estimates
  const totalWatts = (fans * 70) + (lights * 15) + (tvWifi * 110) + (fridge * 220) + (ac * 1500);
  const effectiveLoad = Math.max(totalWatts, 200);
  const inverterKva = Math.max(Math.ceil((effectiveLoad / 0.8) / 1000), 1);
  const neededWh = effectiveLoad * hrs;
  // Lithium (90% DoD) vs Tubular (75% DoD)
  const lithiumKwh = (neededWh / (1000 * 0.9)).toFixed(1);
  const tubularBatteries = Math.max(Math.ceil(neededWh / (12 * 150 * 0.75)), 1);
  const recSolarKw = Math.max(Math.ceil(inverterKva), 2);

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt("batHoursLabel", hrs + " Hours");
  setTxt("batTotalWatts", effectiveLoad.toLocaleString("en-IN") + " W");
  setTxt("batInvKva", inverterKva + " kVA Hybrid Inverter");
  setTxt("batLithium", lithiumKwh + " kWh Lithium Bank");
  setTxt("batTubular", tubularBatteries + " × 150Ah Tubular");
  setTxt("batRecSolar", recSolarKw + " kW Hybrid Solar");
}

// 2. FINAL SITE QUALITY & HANDOVER CHECKLIST FORM (LEAD TECHNICIAN — EMPLOYEES CORNER)
function initQcHandoverForm() {
  const form = document.getElementById("qcHandoverForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const checks = Array.from(document.querySelectorAll(".qc-item-check"));
    const passed = checks.filter(c => c.checked).length;
    const list = getStore(KEYS.QC_REPORTS, []);
    const rec = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-IN"),
      team: document.getElementById("qcTeam").value,
      leadTech: document.getElementById("qcLeadTech").value.trim(),
      customer: document.getElementById("qcCustName").value.trim(),
      site: document.getElementById("qcSite").value.trim(),
      kw: document.getElementById("qcKw").value,
      score: `${passed} / ${checks.length} Passed`,
      remarks: document.getElementById("qcRemarks").value.trim()
    };
    list.unshift(rec);
    setStore(KEYS.QC_REPORTS, list);
    const box = document.getElementById("qcConfirm");
    if (box) {
      box.style.display = "block";
      box.innerHTML = `✅ Quality & Handover Checklist (${esc(rec.score)}) for <strong>${esc(rec.customer)}</strong> submitted to Head of Technician in Admin Panel!`;
    }
    form.reset();
  });
}

// 3. INTERACTIVE GUIDED SOLAR HELPER BOT (ENGLISH + ODIA, ZERO API NEEDED)
function mountSolarHelperBot() {
  if (document.body.getAttribute("data-page") === "admin") return;
  if (document.getElementById("solarHelperFab")) return;

  const s = getSettings();
  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <button type="button" id="solarHelperFab" class="helper-bot-fab" onclick="toggleSolarHelperBot()" aria-label="Open Solar Helper">
      ☀️ Solar Helper
    </button>
    <div id="solarHelperPanel" class="helper-bot-panel" role="dialog" aria-label="Amarnath Solar Helper">
      <div class="helper-bot-head">
        <strong>☀️ ${esc(s.companyName)} Assistant</strong>
        <button type="button" onclick="toggleSolarHelperBot()" style="background:none;border:none;color:#fde68a;font-weight:800;cursor:pointer;font-size:1rem;">✕</button>
      </div>
      <div class="helper-bot-body">
        <p style="margin:0 0 8px;color:var(--muted);">Tap any question below (English / ଓଡ଼ିଆ):</p>
        <button type="button" class="helper-q-btn" onclick="showHelperAnswer('subsidy')">💰 PM Surya Ghar Subsidy kitna milega? (ସବସିଡି)</button>
        <button type="button" class="helper-q-btn" onclick="showHelperAnswer('roof')">🏠 3 kW Solar ke liye kitna roof space chahiye?</button>
        <button type="button" class="helper-q-btn" onclick="showHelperAnswer('discom')">⚡ Kya aap TPNODL / TPCODL paperwork karte hain?</button>
        <button type="button" class="helper-q-btn" onclick="showHelperAnswer('loan')">🏦 Kya Bank Solar Loan / EMI available hai?</button>
        <button type="button" class="helper-q-btn" onclick="showHelperAnswer('contact')">📞 Basta Office Helplines & Address</button>
        <div id="helperAnswerBox" class="helper-answer-box"></div>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);
}

function toggleSolarHelperBot() {
  const panel = document.getElementById("solarHelperPanel");
  if (panel) panel.classList.toggle("open");
}

function showHelperAnswer(topic) {
  const s = getSettings();
  const box = document.getElementById("helperAnswerBox");
  if (!box) return;
  const answers = {
    subsidy: `<strong>PM Surya Ghar DBT Subsidy:</strong><br/>• 1 kW: <strong>₹30,000</strong><br/>• 2 kW: <strong>₹60,000</strong><br/>• 3 kW & above: <strong>₹78,000</strong> (Direct to Bank Account).<br/><small>ଓଡ଼ିଆ: ୩ କିଲୋୱାଟ୍ ସୋଲାର ପାଇଁ ₹୭୮,୦୦୦ ସିଧାସଳଖ ବ୍ୟାଙ୍କ ଆକାଉଣ୍ଟକୁ ଆସିବ।</small><br/><a href="services.html#calculator" style="color:var(--primary);font-weight:700;">Open Subsidy Calculator →</a>`,
    roof: `<strong>Roof Space & Cyclone Safety:</strong><br/>3 kW Rooftop Solar requires ~250–300 sq ft shadow-free area. We use <strong>Hot-Dip Galvanized (150+ km/h cyclone-tested)</strong> elevated structures so your terrace stays usable!`,
    discom: `<strong>100% DISCOM Paperwork Included:</strong><br/>Our Gandhichhak, Basta office staff handles complete National Portal registration, <strong>TPNODL, TPCODL, TPWODL & TPSODL</strong> feasibility, bi-directional net meter, and subsidy claim.`,
    loan: `<strong>Solar Bank Loan & EMI:</strong><br/>Yes! Collateral-free PM Surya Ghar solar loans are available through SBI & nationalized banks at ~7%–8% p.a. Download an official quote on <a href="services.html" style="color:var(--primary);font-weight:700;">Services & Quote</a>.`,
    contact: `<strong>${esc(s.companyName)} (GSTIN: ${esc(s.gstin)})</strong><br/>📍 ${esc(s.address)}<br/>📞 ${s.phones.map(p => `<a href="tel:${esc(p)}" style="color:var(--primary);font-weight:700;">${esc(p)}</a>`).join(" | ")}<br/><a href="contact.html#survey" style="color:#15803d;font-weight:700;">Book Free Site Survey →</a>`
  };
  box.innerHTML = answers[topic] || answers.contact;
  box.style.display = "block";
}

document.addEventListener("DOMContentLoaded", () => {
  calcBatteryBackup();
  initQcHandoverForm();
  mountSolarHelperBot();
});

window.calcBatteryBackup = calcBatteryBackup;
window.toggleSolarHelperBot = toggleSolarHelperBot;
window.showHelperAnswer = showHelperAnswer;
