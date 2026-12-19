// ================= v8 PUBLIC TOOLS: BILL SAVINGS GRAPH, COMMERCIAL C&I ROI, DIGITAL SITE SURVEY & FIELD EXPENSE VOUCHERS =================

// 1. BEFORE VS AFTER BILL SAVINGS VISUAL GRAPH (SERVICES PAGE)
function updateBillSavingsGraph() {
  const billInput = document.getElementById("graphMonthlyBill");
  const outWrap = document.getElementById("savingsGraphOutput");
  if (!billInput || !outWrap) return;

  const bill = Math.max(Number(billInput.value) || 2500, 500);
  const recKw = Math.min(Math.max(Math.round(bill / 800), 1), 10);
  const solarSavings = Math.min(Math.round(recKw * 125 * 6.5), Math.round(bill * 0.92));
  const afterBill = Math.max(bill - solarSavings, 150);
  const afterPct = Math.max(Math.round((afterBill / bill) * 100), 6);
  const yearlySaving = solarSavings * 12;
  const lifetime25 = yearlySaving * 25;

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt("grBeforeVal", formatINR(bill) + "/mo");
  setTxt("grAfterVal", formatINR(afterBill) + "/mo");
  setTxt("grRecKw", recKw + " kW Rooftop");
  setTxt("grYearlySave", formatINR(yearlySaving) + "/yr");
  setTxt("grLifeSave", formatINR(lifetime25));

  const afterBar = document.getElementById("grAfterBar");
  if (afterBar) afterBar.style.width = afterPct + "%";
}

// 2. COMMERCIAL & INDUSTRIAL (C&I) SOLAR ROI & 40% ACCELERATED DEPRECIATION CALCULATOR
function calcCommercialROI() {
  const kwEl = document.getElementById("ciKwInput");
  const tariffEl = document.getElementById("ciTariffInput");
  const taxEl = document.getElementById("ciTaxBracket");
  if (!kwEl || !tariffEl || !taxEl) return;

  const kw = Math.max(Number(kwEl.value) || 25, 10);
  const tariff = Math.max(Number(tariffEl.value) || 8.5, 4);
  const taxRate = Number(taxEl.value) || 25;

  // Commercial turnkey rate ~₹48,000 - ₹52,000 per kW depending on scale
  const ratePerKw = kw >= 100 ? 45000 : kw >= 50 ? 48000 : 52000;
  const grossCost = kw * ratePerKw;
  // Year 1 Accelerated Depreciation (40% of gross cost * tax rate)
  const yr1TaxSave = Math.round(grossCost * 0.40 * (taxRate / 100));
  const totalTaxShield = Math.round(grossCost * (taxRate / 100));
  const effectiveCost = grossCost - totalTaxShield;
  const annualUnits = Math.round(kw * 1450);
  const annualBillSaving = Math.round(annualUnits * tariff);
  const paybackYrs = (effectiveCost / Math.max(annualBillSaving, 1)).toFixed(1);
  const life25Net = (annualBillSaving * 25) - effectiveCost;

  const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  setTxt("ciKwLabel", kw + " kW");
  setTxt("ciGrossCost", formatINR(grossCost));
  setTxt("ciYr1Tax", formatINR(yr1TaxSave));
  setTxt("ciEffCost", formatINR(effectiveCost));
  setTxt("ciAnnualUnits", annualUnits.toLocaleString("en-IN") + " Units");
  setTxt("ciAnnualSave", formatINR(annualBillSaving));
  setTxt("ciPayback", paybackYrs + " Years");
  setTxt("ciLife25", formatINR(life25Net));
}

// 3. SURVEY TEAM DIGITAL SITE SURVEY FORM (EMPLOYEES CORNER)
function initDigitalSurveyForm() {
  const form = document.getElementById("digitalSurveyForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.SITE_SURVEYS, []);
    const rec = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-IN"),
      engineer: document.getElementById("dsEngName").value.trim(),
      customer: document.getElementById("dsCustName").value.trim(),
      phone: document.getElementById("dsCustPhone").value.trim(),
      consumerNo: document.getElementById("dsConsumerNo").value.trim(),
      discom: document.getElementById("dsDiscom").value,
      sanctionedLoad: document.getElementById("dsLoad").value.trim(),
      roofArea: document.getElementById("dsRoofArea").value.trim(),
      roofType: document.getElementById("dsRoofType").value,
      recKw: document.getElementById("dsRecKw").value,
      shadowNotes: document.getElementById("dsNotes").value.trim()
    };
    list.unshift(rec);
    setStore(KEYS.SITE_SURVEYS, list);
    const box = document.getElementById("dsConfirm");
    if (box) {
      box.style.display = "block";
      box.innerHTML = `✅ Technical Site Survey for <strong>${esc(rec.customer)}</strong> (${esc(rec.recKw)}) logged to Basta Office Admin Panel!`;
    }
    form.reset();
  });
}

// 4. FIELD TEAM DAILY EXPENSE & TA VOUCHER FORM (EMPLOYEES CORNER)
function initFieldExpenseForm() {
  const form = document.getElementById("fieldExpenseForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.EXPENSES, []);
    const rec = {
      id: Date.now(),
      date: document.getElementById("expDate").value || getTodayISO(),
      team: document.getElementById("expTeam").value,
      leader: document.getElementById("expLeader").value.trim(),
      category: document.getElementById("expCat").value,
      amount: Number(document.getElementById("expAmount").value) || 0,
      site: document.getElementById("expSite").value.trim(),
      note: document.getElementById("expNote").value.trim(),
      status: "Pending"
    };
    list.unshift(rec);
    setStore(KEYS.EXPENSES, list);
    const box = document.getElementById("expConfirm");
    if (box) {
      box.style.display = "block";
      box.innerHTML = `✅ Expense Voucher of <strong>${formatINR(rec.amount)}</strong> (${esc(rec.team)}) submitted to Office Accountant in Admin Panel!`;
    }
    form.reset();
    const dEl = document.getElementById("expDate");
    if (dEl) dEl.value = getTodayISO();
  });
  const dEl = document.getElementById("expDate");
  if (dEl && !dEl.value) dEl.value = getTodayISO();
}

document.addEventListener("DOMContentLoaded", () => {
  updateBillSavingsGraph();
  calcCommercialROI();
  initDigitalSurveyForm();
  initFieldExpenseForm();
});

window.updateBillSavingsGraph = updateBillSavingsGraph;
window.calcCommercialROI = calcCommercialROI;
