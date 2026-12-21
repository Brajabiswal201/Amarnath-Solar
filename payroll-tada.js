// ================= v30 ACCOUNTANT SUITE: EDITABLE SALARY & FOOD RATES + TEAM-WISE TA/DA (TOOLS & PETROL) =================

const DEFAULT_SALARY_RATES = {
  technicianWage: 612,
  technicianFood: 90,
  labourWage: 512,
  labourFood: 90,
  leadWage: 750,
  leadFood: 90,
  officeWage: 1000,
  officeFood: 90,
  petrolPerKm: 2.5
};

function getSalaryRates() {
  const key = (typeof KEYS !== "undefined" && KEYS.SALARY_RATES) ? KEYS.SALARY_RATES : "amarnath_solar_salary_rates_v30";
  const saved = (typeof getStore === "function") ? getStore(key, null) : null;
  return { ...DEFAULT_SALARY_RATES, ...(saved && typeof saved === "object" ? saved : {}) };
}

function saveSalaryRates(rates) {
  const key = (typeof KEYS !== "undefined" && KEYS.SALARY_RATES) ? KEYS.SALARY_RATES : "amarnath_solar_salary_rates_v30";
  setStore(key, rates);
}

function getTadaList() {
  const key = (typeof KEYS !== "undefined" && KEYS.TADA) ? KEYS.TADA : "amarnath_solar_tada_v30";
  return (typeof getStore === "function") ? getStore(key, []) : [];
}

function saveTadaList(list) {
  const key = (typeof KEYS !== "undefined" && KEYS.TADA) ? KEYS.TADA : "amarnath_solar_tada_v30";
  setStore(key, list);
}

function getDefaultWageAndFoodForRole(role) {
  const rates = getSalaryRates();
  const r = String(role || "").toLowerCase();
  if (r.includes("head") || r.includes("manager") || r.includes("accountant") || r.includes("hr") || r.includes("coordinator")) {
    return { wage: Number(rates.officeWage) || 1000, food: Number(rates.officeFood) || 90, cat: "Office / Manager" };
  }
  if (r.includes("lead") || r.includes("supervisor") || r.includes("survey")) {
    return { wage: Number(rates.leadWage) || 750, food: Number(rates.leadFood) || 90, cat: "Lead / Supervisor" };
  }
  if (r.includes("tech") || r.includes("electric") || r.includes("installer") || r.includes("fitter")) {
    return { wage: Number(rates.technicianWage) || 612, food: Number(rates.technicianFood) || 90, cat: "Technician" };
  }
  return { wage: Number(rates.labourWage) || 512, food: Number(rates.labourFood) || 90, cat: "Labour / Helper" };
}

// Override v8 payroll wage resolver cleanly
window.getDefaultWageForRole = function (role) {
  return getDefaultWageAndFoodForRole(role).wage;
};

// ================= MOUNT 3 CLEAN SUB-TABS INSIDE #tab-payroll =================
window.__activePayrollSubTab = window.__activePayrollSubTab || "monthly";

function initPayrollSubTabsUI() {
  const pane = document.getElementById("tab-payroll");
  if (!pane || pane.dataset.v30Mounted === "1") return;
  pane.dataset.v30Mounted = "1";

  // Wrap existing payroll + OT cards into Sub-Tab 1 container
  const existingChildren = Array.from(pane.children);
  const subBar = document.createElement("div");
  subBar.className = "cms-studio-tabs";
  subBar.style.marginBottom = "14px";
  subBar.innerHTML = `
    <button type="button" class="cms-studio-tab active" data-pay-tab="monthly" onclick="switchPayrollSubTab('monthly')">💰 Monthly Salary & Payroll</button>
    <button type="button" class="cms-studio-tab" data-pay-tab="rates" onclick="switchPayrollSubTab('rates')">⚙️ Salary & Food Rates (Editable)</button>
    <button type="button" class="cms-studio-tab" data-pay-tab="tada" onclick="switchPayrollSubTab('tada')">⛽ TA/DA (Tools, Field Needs & Petrol)</button>
  `;

  const panelMonthly = document.createElement("div");
  panelMonthly.id = "payrollSub-monthly";
  panelMonthly.className = "payroll-sub-panel";
  existingChildren.forEach(ch => panelMonthly.appendChild(ch));

  const panelRates = document.createElement("div");
  panelRates.id = "payrollSub-rates";
  panelRates.className = "payroll-sub-panel";
  panelRates.style.display = "none";
  panelRates.innerHTML = `<div id="salaryRatesMount"></div>`;

  const panelTada = document.createElement("div");
  panelTada.id = "payrollSub-tada";
  panelTada.className = "payroll-sub-panel";
  panelTada.style.display = "none";
  panelTada.innerHTML = `<div id="tadaManagerMount"></div>`;

  pane.appendChild(subBar);
  pane.appendChild(panelMonthly);
  pane.appendChild(panelRates);
  pane.appendChild(panelTada);

  renderSalaryRatesTab();
  renderTadaManagerTab();
}

window.switchPayrollSubTab = function (subId) {
  window.__activePayrollSubTab = subId;
  document.querySelectorAll("[data-pay-tab]").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-pay-tab") === subId);
  });
  document.querySelectorAll(".payroll-sub-panel").forEach(p => {
    p.style.display = p.id === ("payrollSub-" + subId) ? "block" : "none";
  });
  if (subId === "monthly" && typeof renderAdminPayroll === "function") renderAdminPayroll();
  if (subId === "rates") renderSalaryRatesTab();
  if (subId === "tada") renderTadaManagerTab();
};

// ================= SUB-TAB 1: UPGRADED PAYROLL WITH WAGE + FOOD ALLOWANCE =================
window.updateWorkerFoodAllowance = function (workerId, foodVal) {
  const workers = getStore(KEYS.WORKERS, DEFAULT_WORKERS).map(w =>
    w.id === workerId ? { ...w, foodAllowance: Math.max(Number(foodVal) || 0, 0) } : w
  );
  setStore(KEYS.WORKERS, workers);
  renderAdminPayroll();
};

window.renderAdminPayroll = function () {
  const el = document.getElementById("adminPayrollList");
  const mPicker = document.getElementById("payrollMonthInput");
  if (!el || typeof buildMonthlyAttendanceMatrixData !== "function") return;
  const ym = (mPicker && mPicker.value) || getCurrentMonthISO();
  const { rows } = buildMonthlyAttendanceMatrixData(ym);
  const advStore = getStore(KEYS.PAYROLL_ADVANCES, {});
  const monthAdv = advStore[ym] || {};
  const rates = getSalaryRates();

  let grandWage = 0, grandFood = 0, grandAdv = 0, grandNet = 0;

  const tableRows = rows.map(r => {
    const w = r.worker;
    const def = getDefaultWageAndFoodForRole(w.role);
    const wage = (w.dailyWage !== undefined && w.dailyWage !== null && w.dailyWage !== "") ? Number(w.dailyWage) : def.wage;
    const food = (w.foodAllowance !== undefined && w.foodAllowance !== null && w.foodAllowance !== "") ? Number(w.foodAllowance) : def.food;
    const payableDays = r.tp + (r.th * 0.5);
    const wageTotal = Math.round(payableDays * wage);
    const foodTotal = Math.round(payableDays * food);
    const gross = wageTotal + foodTotal;
    const adv = Number(monthAdv[w.id]) || 0;
    const net = Math.max(gross - adv, 0);

    grandWage += wageTotal;
    grandFood += foodTotal;
    grandAdv += adv;
    grandNet += net;

    return `
      <tr>
        <td><strong>${esc(w.name)}</strong><br><small style="color:var(--muted);">${esc(w.role || def.cat)} • ${esc(w.team)}</small></td>
        <td><strong style="color:#15803d;">${r.tp}P</strong> / <strong style="color:#b45309;">${r.th}H</strong> / <span style="color:#dc2626;">${r.ta}A</span><br><small style="color:var(--muted);">${payableDays} payable days</small></td>
        <td><input type="number" min="0" value="${wage}" onchange="updateWorkerWage(${w.id}, this.value)" style="width:76px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;font-weight:700;" /></td>
        <td><input type="number" min="0" value="${food}" onchange="updateWorkerFoodAllowance(${w.id}, this.value)" style="width:68px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;font-weight:700;" /></td>
        <td><input type="number" min="0" value="${adv}" onchange="updateWorkerAdvance('${esc(ym)}', ${w.id}, this.value)" style="width:78px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;" /></td>
        <td>
          <strong style="color:var(--primary);font-size:0.96rem;">₹${net.toLocaleString("en-IN")}</strong>
          <br><small style="color:var(--muted);">Wage ₹${wageTotal.toLocaleString("en-IN")} + Food ₹${foodTotal.toLocaleString("en-IN")}</small>
        </td>
        <td><button class="btn btn-sm btn-outline" onclick="printSalarySlip('${esc(ym)}', ${w.id})">Slip</button></td>
      </tr>
    `;
  }).join("");

  el.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;padding:12px 14px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;">
      <div style="font-size:0.84rem;color:#14532d;">
        <strong>Active Rates:</strong> Technician ₹${rates.technicianWage} + ₹${rates.technicianFood} food = <strong>₹${Number(rates.technicianWage) + Number(rates.technicianFood)}/day</strong> &nbsp;|&nbsp;
        Labour ₹${rates.labourWage} + ₹${rates.labourFood} food = <strong>₹${Number(rates.labourWage) + Number(rates.labourFood)}/day</strong>
      </div>
      <div style="font-size:0.92rem;color:#0f4c3a;">
        Total Net Payable (${esc(ym)}): <strong style="font-size:1.05rem;">₹${grandNet.toLocaleString("en-IN")}</strong>
      </div>
    </div>
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Worker & Team</th>
            <th>Attendance (${esc(ym)})</th>
            <th>Daily Wage (₹)</th>
            <th>Food/Day (₹)</th>
            <th>Advance (₹)</th>
            <th>Net Payable</th>
            <th>Salary Slip</th>
          </tr>
        </thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>
  `;
};

window.printSalarySlip = function (ym, workerId) {
  const s = getSettings();
  const { rows } = buildMonthlyAttendanceMatrixData(ym);
  const row = rows.find(r => r.worker.id === workerId);
  if (!row) return;
  const w = row.worker;
  const def = getDefaultWageAndFoodForRole(w.role);
  const wage = (w.dailyWage !== undefined && w.dailyWage !== null && w.dailyWage !== "") ? Number(w.dailyWage) : def.wage;
  const food = (w.foodAllowance !== undefined && w.foodAllowance !== null && w.foodAllowance !== "") ? Number(w.foodAllowance) : def.food;
  const payableDays = row.tp + (row.th * 0.5);
  const wageTotal = Math.round(payableDays * wage);
  const foodTotal = Math.round(payableDays * food);
  const gross = wageTotal + foodTotal;
  const adv = Number((getStore(KEYS.PAYROLL_ADVANCES, {})[ym] || {})[w.id]) || 0;
  const net = Math.max(gross - adv, 0);

  const win = window.open("", "_blank");
  if (!win) { alert("Allow popups to print Salary Slip."); return; }
  win.document.write(`
    <html><head><title>Salary Slip - ${esc(w.name)} (${esc(ym)})</title>
    <style>body{font-family:system-ui,sans-serif;padding:24px;max-width:640px;margin:auto;color:#0f172a;} table{width:100%;border-collapse:collapse;margin-top:14px;} th,td{border:1px solid #cbd5e1;padding:9px;text-align:left;} .tot{background:#f0fdf4;font-weight:800;font-size:1.05rem;}</style>
    </head><body>
      <h2 style="margin:0;color:#0f4c3a;">${esc(s.companyName || "M/S. Amarnath Solar")}</h2>
      <p style="margin:4px 0 14px;color:#475569;font-size:0.88rem;">${esc(s.address || "Gandhichhak, Basta, Balasore, Odisha")} • Monthly Salary Slip (${esc(ym)})</p>
      <table>
        <tr><th>Worker Name</th><td>${esc(w.name)}</td><th>Role / Team</th><td>${esc(w.role || def.cat)} • ${esc(w.team)}</td></tr>
        <tr><th>Attendance</th><td>${row.tp} Present, ${row.th} Half, ${row.ta} Absent</td><th>Payable Days</th><td><strong>${payableDays} Days</strong></td></tr>
        <tr><th>Daily Wage Rate</th><td>₹${wage}/day</td><th>Basic Wage Total</th><td>₹${wageTotal.toLocaleString("en-IN")}</td></tr>
        <tr><th>Food Allowance Rate</th><td>₹${food}/day</td><th>Food Allowance Total</th><td>₹${foodTotal.toLocaleString("en-IN")}</td></tr>
        <tr><th>Gross Payable</th><td>₹${gross.toLocaleString("en-IN")}</td><th>Advance Deducted</th><td>- ₹${adv.toLocaleString("en-IN")}</td></tr>
        <tr class="tot"><th colspan="3">Net Payable Salary</th><td>₹${net.toLocaleString("en-IN")}</td></tr>
      </table>
      <p style="margin-top:34px;font-size:0.82rem;color:#64748b;">Authorized Accountant Signature ________________________</p>
      <script>window.print();</script>
    </body></html>
  `);
  win.document.close();
};

// ================= SUB-TAB 2: EDITABLE SALARY & FOOD ALLOWANCE RATES =================
function renderSalaryRatesTab() {
  const mount = document.getElementById("salaryRatesMount");
  if (!mount) return;
  const r = getSalaryRates();

  mount.innerHTML = `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <div>
          <h4 style="color:var(--primary);margin:0;">⚙️ Editable Worker Daily Wage, Food Allowance & Petrol Rates</h4>
          <small style="color:var(--muted);">Accountant / Admin kabhi bhi daily wage, food allowance, aur petrol rate kam ya zyada kar sakte hain.</small>
        </div>
        <button type="button" class="btn btn-outline btn-sm" onclick="resetSalaryRatesDefaults()">↺ Reset Defaults</button>
      </div>

      <form id="salaryRatesForm" onsubmit="saveSalaryRatesForm(event)">
        <div class="grid-2">
          <div class="cms-group-card" style="margin-bottom:0;">
            <h4>🔧 Technician Rate (Default: ₹612 + ₹90 Food)</h4>
            <div class="grid-2">
              <div class="form-group"><label>Technician Daily Wage (₹/day)</label><input type="number" step="1" min="0" id="rateTechWage" value="${r.technicianWage}" oninput="updateRatePreviews()" required /></div>
              <div class="form-group"><label>Technician Food Allowance (₹/day)</label><input type="number" step="1" min="0" id="rateTechFood" value="${r.technicianFood}" oninput="updateRatePreviews()" required /></div>
            </div>
            <div id="prevTechTotal" style="font-size:0.86rem;font-weight:800;color:#0f4c3a;">Total Per Day: ₹${Number(r.technicianWage) + Number(r.technicianFood)} / day</div>
          </div>

          <div class="cms-group-card" style="margin-bottom:0;">
            <h4>👷 Labour / Helper Rate (Default: ₹512 + ₹90 Food)</h4>
            <div class="grid-2">
              <div class="form-group"><label>Labour Daily Wage (₹/day)</label><input type="number" step="1" min="0" id="rateLabWage" value="${r.labourWage}" oninput="updateRatePreviews()" required /></div>
              <div class="form-group"><label>Labour Food Allowance (₹/day)</label><input type="number" step="1" min="0" id="rateLabFood" value="${r.labourFood}" oninput="updateRatePreviews()" required /></div>
            </div>
            <div id="prevLabTotal" style="font-size:0.86rem;font-weight:800;color:#0f4c3a;">Total Per Day: ₹${Number(r.labourWage) + Number(r.labourFood)} / day</div>
          </div>

          <div class="cms-group-card" style="margin-bottom:0;">
            <h4>⭐ Team Lead / Supervisor Rate</h4>
            <div class="grid-2">
              <div class="form-group"><label>Lead Daily Wage (₹/day)</label><input type="number" step="1" min="0" id="rateLeadWage" value="${r.leadWage}" oninput="updateRatePreviews()" required /></div>
              <div class="form-group"><label>Lead Food Allowance (₹/day)</label><input type="number" step="1" min="0" id="rateLeadFood" value="${r.leadFood}" oninput="updateRatePreviews()" required /></div>
            </div>
            <div id="prevLeadTotal" style="font-size:0.86rem;font-weight:800;color:#0f4c3a;">Total Per Day: ₹${Number(r.leadWage) + Number(r.leadFood)} / day</div>
          </div>

          <div class="cms-group-card" style="margin-bottom:0;">
            <h4>🏢 Office / Manager & ⛽ Default Petrol Rate</h4>
            <div class="grid-3">
              <div class="form-group"><label>Office Wage (₹/day)</label><input type="number" step="1" min="0" id="rateOffWage" value="${r.officeWage}" required /></div>
              <div class="form-group"><label>Office Food (₹/day)</label><input type="number" step="1" min="0" id="rateOffFood" value="${r.officeFood}" required /></div>
              <div class="form-group"><label>Petrol Rate (₹/KM)</label><input type="number" step="0.1" min="0" id="ratePetrolKm" value="${r.petrolPerKm}" required /></div>
            </div>
            <small style="color:var(--muted);">Petrol rate (default ₹2.5/km) automatically TA/DA calculator me use hoga.</small>
          </div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;align-items:center;">
          <button type="submit" class="btn btn-accent">💾 Save Updated Rates to Cloud</button>
          <button type="button" class="btn btn-outline" onclick="applyRatesToAllWorkersNow()">🔄 Apply These Rates to All Existing Workers</button>
        </div>
      </form>
    </div>
  `;
}

window.updateRatePreviews = function () {
  const n = (id) => Number(document.getElementById(id)?.value) || 0;
  const t = document.getElementById("prevTechTotal");
  const l = document.getElementById("prevLabTotal");
  const ld = document.getElementById("prevLeadTotal");
  if (t) t.textContent = `Total Per Day: ₹${n("rateTechWage") + n("rateTechFood")} / day`;
  if (l) l.textContent = `Total Per Day: ₹${n("rateLabWage") + n("rateLabFood")} / day`;
  if (ld) ld.textContent = `Total Per Day: ₹${n("rateLeadWage") + n("rateLeadFood")} / day`;
};

window.saveSalaryRatesForm = function (e) {
  e.preventDefault();
  const n = (id, fb) => { const v = Number(document.getElementById(id)?.value); return isNaN(v) ? fb : Math.max(0, v); };
  const updated = {
    technicianWage: n("rateTechWage", 612),
    technicianFood: n("rateTechFood", 90),
    labourWage: n("rateLabWage", 512),
    labourFood: n("rateLabFood", 90),
    leadWage: n("rateLeadWage", 750),
    leadFood: n("rateLeadFood", 90),
    officeWage: n("rateOffWage", 1000),
    officeFood: n("rateOffFood", 90),
    petrolPerKm: n("ratePetrolKm", 2.5)
  };
  saveSalaryRates(updated);
  if (typeof logAdminActivity === "function") logAdminActivity("Salary & Food Rates Updated", `Tech ₹${updated.technicianWage}+₹${updated.technicianFood}, Labour ₹${updated.labourWage}+₹${updated.labourFood}, Petrol ₹${updated.petrolPerKm}/km`);
  renderAdminPayroll();
  renderTadaManagerTab();
  alert("Salary, Food Allowance & Petrol rates saved & synced to Cloudflare!");
};

window.applyRatesToAllWorkersNow = function () {
  if (!confirm("Update all existing workers' daily wage & food allowance to match these new role rates?")) return;
  const workers = getStore(KEYS.WORKERS, DEFAULT_WORKERS).map(w => {
    const def = getDefaultWageAndFoodForRole(w.role);
    return { ...w, dailyWage: def.wage, foodAllowance: def.food };
  });
  setStore(KEYS.WORKERS, workers);
  renderAdminPayroll();
  alert("All workers updated to the new daily wage & food allowance rates!");
};

window.resetSalaryRatesDefaults = function () {
  if (!confirm("Reset rates back to Technician ₹612+₹90, Labour ₹512+₹90, Petrol ₹2.5/km?")) return;
  saveSalaryRates({ ...DEFAULT_SALARY_RATES });
  renderSalaryRatesTab();
  renderAdminPayroll();
  renderTadaManagerTab();
};

// ================= SUB-TAB 3: TEAM-WISE TA/DA (TOOLS, FIELD NEEDS & PETROL) =================
window.__editingTadaId = null;

function getAdminTeamNamesForTada() {
  const teams = getStore(KEYS.TEAMS, DEFAULT_TEAMS);
  return teams.map(t => t.name).filter(Boolean);
}

window.renderTadaTeamSelects = function () {
  const teamNames = getAdminTeamNamesForTada();
  const sel = document.getElementById("tadaTeamSelect");
  if (sel) {
    const prev = sel.value;
    sel.innerHTML = `<option value="">-- Select Team --</option>` + teamNames.map(n => `<option value="${esc(n)}">${esc(n)}</option>`).join("");
    if (prev && teamNames.includes(prev)) sel.value = prev;
  }
  const fSel = document.getElementById("tadaFilterTeam");
  if (fSel) {
    const prev = fSel.value;
    fSel.innerHTML = `<option value="ALL">All Teams (${teamNames.length})</option>` + teamNames.map(n => `<option value="${esc(n)}">${esc(n)}</option>`).join("");
    if (prev && (prev === "ALL" || teamNames.includes(prev))) fSel.value = prev;
  }
};

function renderTadaManagerTab() {
  const mount = document.getElementById("tadaManagerMount");
  if (!mount) return;
  const rates = getSalaryRates();
  const teamNames = getAdminTeamNamesForTada();
  const todayISO = new Date().toISOString().slice(0, 10);
  const currentMonth = todayISO.slice(0, 7);
  const prevMonth = document.getElementById("tadaFilterMonth")?.value || currentMonth;
  const prevTeamFilter = document.getElementById("tadaFilterTeam")?.value || "ALL";

  mount.innerHTML = `
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <div>
          <h4 style="color:var(--primary);margin:0;">⛽ Team-Wise TA/DA Calculator (Tools, Field Needs & Petrol)</h4>
          <small style="color:var(--muted);">Admin dwara banaye gaye sabhi teams automatic dropdown me aayenge. Tools/field expense + Petrol (KM × ₹${rates.petrolPerKm} editable) team-wise calculate hota hai.</small>
        </div>
        <span class="cms-live-pill">${teamNames.length} Active Teams Synced</span>
      </div>

      <form id="tadaEntryForm" onsubmit="saveTadaEntry(event)" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin-bottom:18px;">
        <div class="grid-3">
          <div class="form-group">
            <label>Select Team (Admin Teams)*</label>
            <select id="tadaTeamSelect" required>
              <option value="">-- Select Team --</option>
              ${teamNames.map(n => `<option value="${esc(n)}">${esc(n)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>Date*</label>
            <input type="date" id="tadaDate" value="${todayISO}" required />
          </div>
          <div class="form-group">
            <label>Site / Place of Work</label>
            <input type="text" id="tadaSite" placeholder="e.g. Bhograi / Rajghat / Basta" />
          </div>
          <div class="form-group">
            <label>Tools & Field Needs Amount (₹)</label>
            <input type="number" step="1" min="0" id="tadaToolsAmt" value="0" oninput="calcTadaLivePreview()" />
          </div>
          <div class="form-group">
            <label>Tools / Field Items Purchased</label>
            <input type="text" id="tadaToolsDesc" placeholder="e.g. MC4 connector, drill bit, cable tie, tape" />
          </div>
          <div class="form-group">
            <label>Other / Misc Allowance (₹)</label>
            <input type="number" step="1" min="0" id="tadaMiscAmt" value="0" oninput="calcTadaLivePreview()" />
          </div>
          <div class="form-group">
            <label>Petrol Distance (KM)</label>
            <input type="number" step="0.5" min="0" id="tadaPetrolKm" value="0" oninput="calcTadaLivePreview()" />
          </div>
          <div class="form-group">
            <label>Petrol Rate (₹ per KM — Editable)</label>
            <input type="number" step="0.1" min="0" id="tadaPetrolRate" value="${rates.petrolPerKm}" oninput="calcTadaLivePreview()" />
          </div>
          <div class="form-group">
            <label>Auto-Calculated Petrol Cost</label>
            <input type="text" id="tadaPetrolCalc" value="₹0" readonly style="background:#ecfdf5;font-weight:800;color:#0f4c3a;" />
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-top:10px;padding-top:10px;border-top:1px solid #e2e8f0;">
          <div style="font-size:1rem;font-weight:800;color:#0f4c3a;">
            Entry Total TA/DA: <span id="tadaLiveTotal" style="font-size:1.15rem;color:#b45309;">₹0</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="submit" id="tadaSubmitBtn" class="btn btn-accent">💾 Save Team TA/DA Entry</button>
            <button type="button" id="tadaCancelEditBtn" class="btn btn-outline btn-sm" style="display:none;" onclick="cancelTadaEdit()">Cancel Edit</button>
          </div>
        </div>
      </form>

      <!-- Filters & Actions -->
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <input type="month" id="tadaFilterMonth" value="${esc(prevMonth)}" onchange="renderTadaTables()" style="padding:7px 10px;border:1px solid var(--border);border-radius:8px;font-weight:700;" />
          <select id="tadaFilterTeam" onchange="renderTadaTables()" style="padding:7px 10px;border:1px solid var(--border);border-radius:8px;font-weight:700;">
            <option value="ALL">All Teams (${teamNames.length})</option>
            ${teamNames.map(n => `<option value="${esc(n)}" ${prevTeamFilter === n ? "selected" : ""}>${esc(n)}</option>`).join("")}
          </select>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm btn-accent" onclick="shareTadaWhatsApp()">💬 Send Summary on WhatsApp</button>
          <button type="button" class="btn btn-sm btn-outline" onclick="exportTadaCsv()">⬇ Export CSV</button>
        </div>
      </div>

      <div id="tadaSummaryMount"></div>
      <div id="tadaLedgerMount" style="margin-top:18px;"></div>
    </div>
  `;

  calcTadaLivePreview();
  renderTadaTables();
}

window.calcTadaLivePreview = function () {
  const tools = Number(document.getElementById("tadaToolsAmt")?.value) || 0;
  const misc = Number(document.getElementById("tadaMiscAmt")?.value) || 0;
  const km = Number(document.getElementById("tadaPetrolKm")?.value) || 0;
  const rate = Number(document.getElementById("tadaPetrolRate")?.value) || 0;
  const petrolCost = Math.round(km * rate * 100) / 100;
  const total = Math.round((tools + misc + petrolCost) * 100) / 100;
  const pEl = document.getElementById("tadaPetrolCalc");
  const tEl = document.getElementById("tadaLiveTotal");
  if (pEl) pEl.value = `₹${petrolCost.toLocaleString("en-IN")} (${km} km × ₹${rate})`;
  if (tEl) tEl.textContent = `₹${total.toLocaleString("en-IN")}`;
};

window.saveTadaEntry = function (e) {
  e.preventDefault();
  const team = (document.getElementById("tadaTeamSelect")?.value || "").trim();
  const date = document.getElementById("tadaDate")?.value || new Date().toISOString().slice(0, 10);
  if (!team) { alert("Please select a team."); return; }

  const site = (document.getElementById("tadaSite")?.value || "").trim();
  const toolsAmt = Math.max(0, Number(document.getElementById("tadaToolsAmt")?.value) || 0);
  const toolsDesc = (document.getElementById("tadaToolsDesc")?.value || "").trim();
  const miscAmt = Math.max(0, Number(document.getElementById("tadaMiscAmt")?.value) || 0);
  const petrolKm = Math.max(0, Number(document.getElementById("tadaPetrolKm")?.value) || 0);
  const petrolRate = Math.max(0, Number(document.getElementById("tadaPetrolRate")?.value) || 0);
  const petrolAmt = Math.round(petrolKm * petrolRate * 100) / 100;
  const totalAmt = Math.round((toolsAmt + miscAmt + petrolAmt) * 100) / 100;

  let list = getTadaList();
  const entry = {
    id: window.__editingTadaId || Date.now(),
    team, date, site, toolsAmt, toolsDesc, miscAmt, petrolKm, petrolRate, petrolAmt, totalAmt
  };

  if (window.__editingTadaId) {
    list = list.map(x => String(x.id) === String(window.__editingTadaId) ? entry : x);
    window.__editingTadaId = null;
  } else {
    list.unshift(entry);
  }
  saveTadaList(list);
  if (typeof logAdminActivity === "function") logAdminActivity("Team TA/DA Saved", `${team} (${date}): ₹${totalAmt}`);
  renderTadaManagerTab();
};

window.editTadaEntry = function (id) {
  const item = getTadaList().find(x => String(x.id) === String(id));
  if (!item) return;
  window.__editingTadaId = item.id;
  const setV = (elId, v) => { const el = document.getElementById(elId); if (el) el.value = v; };
  setV("tadaTeamSelect", item.team);
  setV("tadaDate", item.date);
  setV("tadaSite", item.site || "");
  setV("tadaToolsAmt", item.toolsAmt || 0);
  setV("tadaToolsDesc", item.toolsDesc || "");
  setV("tadaMiscAmt", item.miscAmt || 0);
  setV("tadaPetrolKm", item.petrolKm || 0);
  setV("tadaPetrolRate", item.petrolRate ?? getSalaryRates().petrolPerKm);
  const sub = document.getElementById("tadaSubmitBtn");
  const can = document.getElementById("tadaCancelEditBtn");
  if (sub) sub.textContent = "✅ Update TA/DA Entry";
  if (can) can.style.display = "inline-flex";
  calcTadaLivePreview();
  document.getElementById("tadaEntryForm")?.scrollIntoView({ behavior: "smooth", block: "center" });
};

window.cancelTadaEdit = function () {
  window.__editingTadaId = null;
  renderTadaManagerTab();
};

window.deleteTadaEntry = function (id) {
  if (!confirm("Delete this TA/DA entry?")) return;
  saveTadaList(getTadaList().filter(x => String(x.id) !== String(id)));
  renderTadaTables();
};

function getFilteredTadaEntries() {
  const ym = document.getElementById("tadaFilterMonth")?.value || "";
  const tf = document.getElementById("tadaFilterTeam")?.value || "ALL";
  return getTadaList().filter(x => {
    const okM = !ym || String(x.date || "").startsWith(ym);
    const okT = tf === "ALL" || x.team === tf;
    return okM && okT;
  });
}

window.renderTadaTables = function () {
  const sumMount = document.getElementById("tadaSummaryMount");
  const ledMount = document.getElementById("tadaLedgerMount");
  if (!sumMount || !ledMount) return;

  const entries = getFilteredTadaEntries();
  const byTeam = {};
  let gTools = 0, gKm = 0, gPetrol = 0, gMisc = 0, gTotal = 0;

  entries.forEach(x => {
    if (!byTeam[x.team]) byTeam[x.team] = { team: x.team, count: 0, tools: 0, km: 0, petrol: 0, misc: 0, total: 0 };
    const b = byTeam[x.team];
    b.count++;
    b.tools += Number(x.toolsAmt) || 0;
    b.km += Number(x.petrolKm) || 0;
    b.petrol += Number(x.petrolAmt) || 0;
    b.misc += Number(x.miscAmt) || 0;
    b.total += Number(x.totalAmt) || 0;

    gTools += Number(x.toolsAmt) || 0;
    gKm += Number(x.petrolKm) || 0;
    gPetrol += Number(x.petrolAmt) || 0;
    gMisc += Number(x.miscAmt) || 0;
    gTotal += Number(x.totalAmt) || 0;
  });

  const teamRows = Object.values(byTeam).sort((a, b) => b.total - a.total);

  sumMount.innerHTML = `
    <h4 style="color:var(--primary);margin:0 0 8px;">📊 Team-Wise TA/DA Summary</h4>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;margin-bottom:12px;">
      <div style="background:#eff6ff;padding:10px 12px;border-radius:10px;"><small style="color:#1e40af;font-weight:700;">Tools & Field Needs</small><div style="font-size:1.1rem;font-weight:800;color:#1e3a8a;">₹${Math.round(gTools).toLocaleString("en-IN")}</div></div>
      <div style="background:#fef3c7;padding:10px 12px;border-radius:10px;"><small style="color:#92400e;font-weight:700;">Petrol (${gKm.toFixed(1)} KM)</small><div style="font-size:1.1rem;font-weight:800;color:#78350f;">₹${Math.round(gPetrol).toLocaleString("en-IN")}</div></div>
      <div style="background:#f3e8ff;padding:10px 12px;border-radius:10px;"><small style="color:#6b21a8;font-weight:700;">Other / Misc</small><div style="font-size:1.1rem;font-weight:800;color:#581c87;">₹${Math.round(gMisc).toLocaleString("en-IN")}</div></div>
      <div style="background:#ecfdf5;padding:10px 12px;border-radius:10px;"><small style="color:#065f46;font-weight:700;">Grand Total TA/DA</small><div style="font-size:1.15rem;font-weight:800;color:#0f4c3a;">₹${Math.round(gTotal).toLocaleString("en-IN")}</div></div>
    </div>
    ${teamRows.length ? `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Team Name</th><th>Entries</th><th>Tools & Field (₹)</th><th>Total KM</th><th>Petrol (₹)</th><th>Misc (₹)</th><th>Team TA/DA Total</th></tr></thead>
          <tbody>
            ${teamRows.map(t => `
              <tr>
                <td><strong>${esc(t.team)}</strong></td>
                <td>${t.count}</td>
                <td>₹${Math.round(t.tools).toLocaleString("en-IN")}</td>
                <td>${t.km.toFixed(1)} km</td>
                <td>₹${Math.round(t.petrol).toLocaleString("en-IN")}</td>
                <td>₹${Math.round(t.misc).toLocaleString("en-IN")}</td>
                <td><strong style="color:var(--primary);">₹${Math.round(t.total).toLocaleString("en-IN")}</strong></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    ` : `<p style="color:var(--muted);font-size:0.86rem;">No TA/DA entries found for the selected month/team yet. Add a team entry above.</p>`}
  `;

  ledMount.innerHTML = entries.length ? `
    <h4 style="color:var(--primary);margin:0 0 8px;">🧾 Detailed TA/DA Entries (${entries.length})</h4>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>Date & Team</th><th>Tools & Field Needs</th><th>Petrol (KM × Rate)</th><th>Misc</th><th>Total</th><th>Actions</th></tr></thead>
        <tbody>
          ${entries.map(x => `
            <tr>
              <td><strong>${esc(x.team)}</strong><br><small style="color:var(--muted);">${esc(x.date)}${x.site ? " • " + esc(x.site) : ""}</small></td>
              <td><strong>₹${Number(x.toolsAmt || 0).toLocaleString("en-IN")}</strong>${x.toolsDesc ? `<br><small style="color:var(--muted);">${esc(x.toolsDesc)}</small>` : ""}</td>
              <td><strong>₹${Number(x.petrolAmt || 0).toLocaleString("en-IN")}</strong><br><small style="color:var(--muted);">${x.petrolKm || 0} km × ₹${x.petrolRate || 0}</small></td>
              <td>₹${Number(x.miscAmt || 0).toLocaleString("en-IN")}</td>
              <td><strong style="color:var(--primary);">₹${Number(x.totalAmt || 0).toLocaleString("en-IN")}</strong></td>
              <td style="white-space:nowrap;">
                <button type="button" class="btn btn-sm btn-outline" onclick="editTadaEntry(${x.id})">Edit</button>
                <button type="button" class="btn btn-sm btn-outline" onclick="deleteTadaEntry(${x.id})" style="color:#dc2626;">✕</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  ` : "";
};

window.shareTadaWhatsApp = function () {
  const entries = getFilteredTadaEntries();
  if (!entries.length) { alert("No TA/DA entries to share for this filter."); return; }
  const ym = document.getElementById("tadaFilterMonth")?.value || "All";
  const byTeam = {};
  let grand = 0;
  entries.forEach(x => {
    if (!byTeam[x.team]) byTeam[x.team] = { tools: 0, km: 0, petrol: 0, misc: 0, total: 0 };
    byTeam[x.team].tools += Number(x.toolsAmt) || 0;
    byTeam[x.team].km += Number(x.petrolKm) || 0;
    byTeam[x.team].petrol += Number(x.petrolAmt) || 0;
    byTeam[x.team].misc += Number(x.miscAmt) || 0;
    byTeam[x.team].total += Number(x.totalAmt) || 0;
    grand += Number(x.totalAmt) || 0;
  });
  const lines = [`*M/S. Amarnath Solar — Team-Wise TA/DA Summary (${ym})*`, ""];
  Object.entries(byTeam).forEach(([team, d], i) => {
    lines.push(`${i + 1}. *${team}* — Total: ₹${Math.round(d.total)} (Tools: ₹${Math.round(d.tools)} | Petrol: ${d.km.toFixed(1)}km = ₹${Math.round(d.petrol)}${d.misc ? ` | Misc: ₹${Math.round(d.misc)}` : ""})`);
  });
  lines.push("", `*Grand Total TA/DA: ₹${Math.round(grand).toLocaleString("en-IN")}*`);
  window.open("https://wa.me/?text=" + encodeURIComponent(lines.join("\n")), "_blank");
};

window.exportTadaCsv = function () {
  const entries = getFilteredTadaEntries();
  if (!entries.length) { alert("No TA/DA entries to export."); return; }
  const header = ["Date", "Team", "Site", "Tools Amount", "Tools Description", "Petrol KM", "Petrol Rate", "Petrol Cost", "Misc", "Total TA/DA"];
  const rows = entries.map(x => [
    x.date, x.team, x.site || "", x.toolsAmt || 0, (x.toolsDesc || "").replace(/,/g, ";"),
    x.petrolKm || 0, x.petrolRate || 0, x.petrolAmt || 0, x.miscAmt || 0, x.totalAmt || 0
  ]);
  const csv = [header.join(","), ...rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `amarnath-solar-tada-${document.getElementById("tadaFilterMonth")?.value || "report"}.csv`;
  a.click();
};

document.addEventListener("DOMContentLoaded", () => {
  initPayrollSubTabsUI();
  if (typeof renderAdminPayroll === "function") renderAdminPayroll();
});
window.addEventListener("amarnath:cloudSynced", () => {
  initPayrollSubTabsUI();
  renderSalaryRatesTab();
  renderTadaManagerTab();
  if (typeof renderAdminPayroll === "function") renderAdminPayroll();
});
