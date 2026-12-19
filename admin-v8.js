// ================= v8 ADMIN SUITE: MONTHLY MATRIX CSV (✔/❌), PAYROLL, INVENTORY, EXPENSES, SURVEYS, WARRANTY PDF, LEDGER & WA TEMPLATES =================

function refreshAdminV8() {
  const mPicker = document.getElementById("adminAttMonth");
  if (mPicker && !mPicker.value) mPicker.value = getCurrentMonthISO();
  const pPicker = document.getElementById("payrollMonthInput");
  if (pPicker && !pPicker.value) pPicker.value = getCurrentMonthISO();

  renderMonthlyAttendanceMatrix();
  renderAdminPayroll();
  renderAdminInventory();
  renderAdminExpenses();
  renderAdminSiteSurveys();
  renderAdminLedger();
}

// 1. MONTHLY ATTENDANCE REGISTER MATRIX (ROWS = WORKER NAME, COLS = DAY 1..31, CELLS = ✔ / ❌ / ½)
function buildMonthlyAttendanceMatrixData(ym) {
  const monthStr = ym || getCurrentMonthISO();
  const daysCount = getDaysInMonth(monthStr);
  const workers = getStore(KEYS.WORKERS, DEFAULT_WORKERS);
  const allAtt = getStore(KEYS.ATTENDANCE, {});
  const dayCols = [];
  for (let d = 1; d <= daysCount; d++) {
    dayCols.push(String(d).padStart(2, "0"));
  }

  const rows = workers.map(w => {
    let tp = 0, th = 0, ta = 0;
    const marks = dayCols.map(dd => {
      const dateKey = `${monthStr}-${dd}`;
      const st = allAtt[dateKey]?.[w.id]?.status || "";
      if (st === "P") { tp++; return "✔"; }
      if (st === "A") { ta++; return "❌"; }
      if (st === "H") { th++; return "½"; }
      return "—";
    });
    return { worker: w, marks, tp, th, ta };
  });

  return { monthStr, daysCount, dayCols, rows };
}

function renderMonthlyAttendanceMatrix() {
  const wrap = document.getElementById("adminMonthlyMatrixWrap");
  const mPicker = document.getElementById("adminAttMonth");
  if (!wrap) return;
  const ym = (mPicker && mPicker.value) || getCurrentMonthISO();
  const { monthStr, dayCols, rows } = buildMonthlyAttendanceMatrixData(ym);

  if (!rows.length) {
    wrap.innerHTML = `<p style="color:var(--muted);">No workers in Master List yet.</p>`;
    return;
  }

  wrap.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table matrix-table">
        <thead>
          <tr>
            <th>Worker Name</th>
            <th>Team</th>
            ${dayCols.map(d => `<th>${d}</th>`).join("")}
            <th style="color:#15803d;">✔ P</th>
            <th style="color:#d97706;">½ H</th>
            <th style="color:#dc2626;">❌ A</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              <td><strong>${esc(r.worker.name)}</strong><br/><small style="color:var(--muted);">${esc(r.worker.id)}</small></td>
              <td><small>${esc(r.worker.team)}</small></td>
              ${r.marks.map(m => {
                const col = m === "✔" ? "#15803d" : m === "❌" ? "#dc2626" : m === "½" ? "#d97706" : "#94a3b8";
                return `<td style="color:${col};font-weight:700;">${m}</td>`;
              }).join("")}
              <td style="color:#15803d;font-weight:800;">${r.tp}</td>
              <td style="color:#d97706;font-weight:800;">${r.th}</td>
              <td style="color:#dc2626;font-weight:800;">${r.ta}</td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function exportMonthlyAttendanceMatrixCSV() {
  const mPicker = document.getElementById("adminAttMonth");
  const ym = (mPicker && mPicker.value) || getCurrentMonthISO();
  const { monthStr, dayCols, rows } = buildMonthlyAttendanceMatrixData(ym);
  if (!rows.length) {
    alert("No workers found in Master List.");
    return;
  }

  const header = [
    "Worker Name",
    "Emp ID",
    "Team",
    "Role",
    ...dayCols.map(d => `${d}-${monthStr}`),
    "Total Present (✔)",
    "Total Half-Day (½)",
    "Total Absent (❌)"
  ];

  const csvRows = [header];
  rows.forEach(r => {
    csvRows.push([
      r.worker.name,
      r.worker.id,
      r.worker.team,
      r.worker.role,
      ...r.marks,
      r.tp,
      r.th,
      r.ta
    ]);
  });

  // Prepend UTF-8 BOM (\uFEFF) so Microsoft Excel renders ✔, ❌, and ½ cleanly
  const csvBody = "\uFEFF" + csvRows.map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csvBody], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `amarnath-solar-attendance-register-${monthStr}.csv`;
  a.click();
}

// 2. AUTO SALARY & PAYROLL CALCULATOR (ACCOUNTANT)
function getDefaultWageForRole(role) {
  const r = String(role || "").toLowerCase();
  if (r.includes("head") || r.includes("manager") || r.includes("accountant")) return 1000;
  if (r.includes("lead") || r.includes("survey")) return 750;
  if (r.includes("coordinator")) return 700;
  return 500;
}

function renderAdminPayroll() {
  const el = document.getElementById("adminPayrollList");
  const mPicker = document.getElementById("payrollMonthInput");
  if (!el) return;
  const ym = (mPicker && mPicker.value) || getCurrentMonthISO();
  const { rows } = buildMonthlyAttendanceMatrixData(ym);
  const advStore = getStore(KEYS.PAYROLL_ADVANCES, {});
  const monthAdv = advStore[ym] || {};

  let grandNet = 0;
  const tableRows = rows.map(r => {
    const w = r.worker;
    const wage = Number(w.dailyWage) || getDefaultWageForRole(w.role);
    const payableDays = r.tp + (r.th * 0.5);
    const gross = Math.round(payableDays * wage);
    const adv = Number(monthAdv[w.id]) || 0;
    const net = Math.max(gross - adv, 0);
    grandNet += net;
    return `
      <tr>
        <td><strong>${esc(w.name)}</strong><br/><small style="color:var(--muted);">${esc(w.id)} • ${esc(w.team)}</small></td>
        <td><strong>${r.tp}</strong> ✔ / <strong>${r.th}</strong> ½ / <strong>${r.ta}</strong> ❌<br/><small>Payable: <strong>${payableDays} days</strong></small></td>
        <td><input type="number" value="${wage}" style="width:82px;padding:5px;border:1px solid var(--border);border-radius:6px;" onchange="updateWorkerWage('${esc(w.id)}', this.value)" /></td>
        <td><input type="number" value="${adv}" style="width:82px;padding:5px;border:1px solid var(--border);border-radius:6px;" onchange="updateWorkerAdvance('${esc(ym)}','${esc(w.id)}', this.value)" /></td>
        <td><strong style="color:var(--primary);">${formatINR(net)}</strong></td>
        <td><button class="btn btn-sm btn-accent" onclick="printSalarySlip('${esc(ym)}','${esc(w.id)}')">🧾 Slip</button></td>
      </tr>`;
  }).join("");

  el.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
      <div style="font-size:0.92rem;">Total Estimated Net Payroll (${esc(ym)}): <strong style="color:var(--primary);font-size:1.05rem;">${formatINR(grandNet)}</strong></div>
      <button class="btn btn-sm btn-outline" onclick="exportPayrollCSV('${esc(ym)}')">⬇ Export Payroll Excel (CSV)</button>
    </div>
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Worker & Team</th><th>Attendance (${esc(ym)})</th><th>Daily Wage (₹)</th><th>Advance (₹)</th><th>Net Payable</th><th>Salary Slip</th></tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>`;
}

function updateWorkerWage(workerId, wageVal) {
  const workers = getStore(KEYS.WORKERS, DEFAULT_WORKERS).map(w =>
    w.id === workerId ? { ...w, dailyWage: Math.max(Number(wageVal) || 0, 0) } : w
  );
  setStore(KEYS.WORKERS, workers);
  renderAdminPayroll();
}

function updateWorkerAdvance(ym, workerId, advVal) {
  const advStore = getStore(KEYS.PAYROLL_ADVANCES, {});
  if (!advStore[ym]) advStore[ym] = {};
  advStore[ym][workerId] = Math.max(Number(advVal) || 0, 0);
  setStore(KEYS.PAYROLL_ADVANCES, advStore);
  renderAdminPayroll();
}

function printSalarySlip(ym, workerId) {
  const s = getSettings();
  const { rows } = buildMonthlyAttendanceMatrixData(ym);
  const row = rows.find(r => r.worker.id === workerId);
  if (!row) return;
  const w = row.worker;
  const wage = Number(w.dailyWage) || getDefaultWageForRole(w.role);
  const payableDays = row.tp + (row.th * 0.5);
  const gross = Math.round(payableDays * wage);
  const adv = Number((getStore(KEYS.PAYROLL_ADVANCES, {})[ym] || {})[w.id]) || 0;
  const net = Math.max(gross - adv, 0);

  const win = window.open("", "_blank", "width=640,height=720");
  if (!win) { alert("Allow pop-ups to print Salary Slip."); return; }
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>Salary Slip ${esc(w.name)} (${esc(ym)})</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; }
  .slip { max-width: 560px; margin: 0 auto; background: #fff; border: 2px solid #0f4c3a; border-radius: 10px; overflow: hidden; }
  .hd { background: #0f4c3a; color: #fff; padding: 16px 20px; }
  .hd h2 { margin: 0; font-size: 1.2rem; } .hd p { margin: 4px 0 0; font-size: 0.78rem; color: #fde68a; }
  .bd { padding: 18px 20px; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 0.9rem; }
  td, th { padding: 9px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }
  .tot td { background: #ecfdf5; font-weight: 800; color: #0f4c3a; font-size: 1rem; }
  @media print { .no-p { display: none; } body { background: #fff; padding: 0; } }
</style></head><body>
  <div class="no-p" style="text-align:center;margin-bottom:12px;"><button onclick="window.print()" style="background:#0f4c3a;color:#fff;border:none;padding:9px 20px;border-radius:8px;font-weight:700;cursor:pointer;">🖨️ Print / Save Salary Slip PDF</button></div>
  <div class="slip">
    <div class="hd"><h2>${esc(s.companyName)}</h2><p>Monthly Salary Slip (${esc(ym)}) • GSTIN: ${esc(s.gstin)} • ${esc(s.address)}</p></div>
    <div class="bd">
      <p><strong>Employee:</strong> ${esc(w.name)} (${esc(w.id)})<br/><strong>Role / Team:</strong> ${esc(w.role)} — ${esc(w.team)}</p>
      <table>
        <tr><th>Component</th><th style="text-align:right;">Details / Amount</th></tr>
        <tr><td>Present Days (✔) / Half-Days (½) / Absent (❌)</td><td style="text-align:right;">${row.tp} P / ${row.th} H / ${row.ta} A</td></tr>
        <tr><td>Payable Duty Days</td><td style="text-align:right;">${payableDays} Days</td></tr>
        <tr><td>Daily Wage Rate</td><td style="text-align:right;">${formatINR(wage)} / day</td></tr>
        <tr><td>Gross Earned Wages</td><td style="text-align:right;">${formatINR(gross)}</td></tr>
        <tr><td>Less: Advance / Deduction</td><td style="text-align:right;color:#dc2626;">- ${formatINR(adv)}</td></tr>
        <tr class="tot"><td>Net Payable Salary</td><td style="text-align:right;">${formatINR(net)}</td></tr>
      </table>
      <div style="margin-top:26px;display:flex;justify-content:space-between;font-size:0.8rem;color:#475569;">
        <span>Employee Signature</span><span>Accountant / CEO (${esc(s.ceoName)})</span>
      </div>
    </div>
  </div>
</body></html>`);
  win.document.close();
}

function exportPayrollCSV(ym) {
  const { rows } = buildMonthlyAttendanceMatrixData(ym);
  const monthAdv = getStore(KEYS.PAYROLL_ADVANCES, {})[ym] || {};
  const out = [["Month", "Emp ID", "Worker Name", "Team", "Role", "Present (✔)", "Half-Day (½)", "Absent (❌)", "Payable Days", "Daily Wage", "Gross Salary", "Advance", "Net Payable"]];
  rows.forEach(r => {
    const w = r.worker;
    const wage = Number(w.dailyWage) || getDefaultWageForRole(w.role);
    const days = r.tp + r.th * 0.5;
    const gross = Math.round(days * wage);
    const adv = Number(monthAdv[w.id]) || 0;
    out.push([ym, w.id, w.name, w.team, w.role, r.tp, r.th, r.ta, days, wage, gross, adv, Math.max(gross - adv, 0)]);
  });
  const csv = "\uFEFF" + out.map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  a.download = `amarnath-solar-payroll-${ym}.csv`;
  a.click();
}

// 3. BASTA STORE MATERIAL & STOCK INVENTORY
function renderAdminInventory() {
  const el = document.getElementById("adminInventoryList");
  if (!el) return;
  const list = getStore(KEYS.INVENTORY, DEFAULT_INVENTORY);
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Material / Equipment</th><th>Current Stock</th><th>Status</th><th>Last Dispatch</th><th>Quick Stock Update</th></tr></thead>
        <tbody>
          ${list.map(i => {
            const low = Number(i.qty) <= Number(i.minStock);
            return `
              <tr>
                <td><strong>${esc(i.item)}</strong><br/><small style="color:var(--muted);">Alert below: ${i.minStock} ${esc(i.unit)}</small></td>
                <td><strong style="font-size:1rem;">${i.qty}</strong> ${esc(i.unit)}</td>
                <td>${low ? '<span class="low-stock-badge">⚠ Low Stock</span>' : '<span class="ok-stock-badge">✓ In Stock</span>'}</td>
                <td><small>${esc(i.lastDispatch || "—")}</small></td>
                <td style="display:flex;gap:5px;flex-wrap:wrap;">
                  <button class="btn btn-sm btn-outline" onclick="adjustInventory(${i.id}, 1)">+ In</button>
                  <button class="btn btn-sm btn-accent" onclick="adjustInventory(${i.id}, -1)">- Dispatch</button>
                  <button class="btn btn-sm btn-danger" onclick="deleteInventoryItem(${i.id})">Del</button>
                </td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>`;
}

function adjustInventory(id, dir) {
  const qtyStr = prompt(dir > 0 ? "Enter quantity received in Basta Store:" : "Enter quantity dispatched to Field Team:");
  const delta = Math.abs(Number(qtyStr) || 0);
  if (!delta) return;
  const note = dir < 0 ? (prompt("Dispatched to which Field Team / Site? (e.g., Field Team #03)") || "Field Team Dispatch") : "Basta Store Restock";
  const list = getStore(KEYS.INVENTORY, DEFAULT_INVENTORY).map(i => {
    if (i.id !== id) return i;
    return {
      ...i,
      qty: Math.max(Number(i.qty) + (dir * delta), 0),
      lastDispatch: `${note} (${dir > 0 ? "+" : "-"}${delta} ${i.unit})`
    };
  });
  setStore(KEYS.INVENTORY, list);
  renderAdminInventory();
}

function deleteInventoryItem(id) {
  if (!confirm("Delete this stock item?")) return;
  setStore(KEYS.INVENTORY, getStore(KEYS.INVENTORY, DEFAULT_INVENTORY).filter(i => i.id !== id));
  renderAdminInventory();
}

// 4. FIELD TEAM EXPENSE & TA VOUCHERS
function renderAdminExpenses() {
  const el = document.getElementById("adminExpensesList");
  if (!el) return;
  const list = getStore(KEYS.EXPENSES, []);
  if (!list.length) {
    el.innerHTML = `<p style="color:var(--muted);">No field team expense vouchers submitted yet.</p>`;
    return;
  }
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Date & Team</th><th>Leader & Site</th><th>Category & Note</th><th>Amount</th><th>Status</th><th>Del</th></tr></thead>
        <tbody>
          ${list.map(x => `
            <tr>
              <td><small>${esc(x.date)}</small><br/><strong>${esc(x.team)}</strong></td>
              <td>${esc(x.leader)}<br/><small>${esc(x.site)}</small></td>
              <td><span class="proj-tag">${esc(x.category)}</span><br/><small>${esc(x.note)}</small></td>
              <td><strong>${formatINR(x.amount)}</strong></td>
              <td>
                <select onchange="updateExpenseStatus(${x.id}, this.value)" style="padding:5px;border-radius:6px;border:1px solid var(--border);font-size:0.78rem;">
                  ${["Pending", "Approved", "Paid"].map(st => `<option value="${st}" ${x.status === st ? "selected" : ""}>${st}</option>`).join("")}
                </select>
              </td>
              <td><button class="btn btn-sm btn-danger" onclick="deleteExpenseRecord(${x.id})">Del</button></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function updateExpenseStatus(id, status) {
  setStore(KEYS.EXPENSES, getStore(KEYS.EXPENSES, []).map(x => x.id === id ? { ...x, status } : x));
}

function deleteExpenseRecord(id) {
  if (!confirm("Delete this expense voucher?")) return;
  setStore(KEYS.EXPENSES, getStore(KEYS.EXPENSES, []).filter(x => x.id !== id));
  renderAdminExpenses();
}

// 5. SURVEY TEAM DIGITAL SITE SURVEYS
function renderAdminSiteSurveys() {
  const el = document.getElementById("adminSiteSurveysList");
  if (!el) return;
  const list = getStore(KEYS.SITE_SURVEYS, []);
  if (!list.length) {
    el.innerHTML = `<p style="color:var(--muted);">No technical field surveys submitted by Survey Team yet.</p>`;
    return;
  }
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Date & Engineer</th><th>Customer & Consumer No</th><th>Roof & Load Specs</th><th>Rec. Size & Notes</th><th>Action</th></tr></thead>
        <tbody>
          ${list.map(r => `
            <tr>
              <td><small>${esc(r.date)}</small><br/><strong>${esc(r.engineer)}</strong></td>
              <td><strong>${esc(r.customer)}</strong><br/>${esc(r.phone)}<br/><small>${esc(r.discom)} • CA: ${esc(r.consumerNo)}</small></td>
              <td>Load: ${esc(r.sanctionedLoad)}<br/>Area: ${esc(r.roofArea)} sq ft (${esc(r.roofType)})</td>
              <td><span class="proj-tag">${esc(r.recKw)}</span><br/><small>${esc(r.shadowNotes)}</small></td>
              <td><button class="btn btn-sm btn-danger" onclick="deleteSiteSurvey(${r.id})">Del</button></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function deleteSiteSurvey(id) {
  if (!confirm("Delete this technical site survey?")) return;
  setStore(KEYS.SITE_SURVEYS, getStore(KEYS.SITE_SURVEYS, []).filter(r => r.id !== id));
  renderAdminSiteSurveys();
}

// 6. OFFICIAL COMMISSIONING & 25-YEAR WARRANTY CERTIFICATE PDF GENERATOR
function generateWarrantyCertificate(e) {
  if (e) e.preventDefault();
  const s = getSettings();
  const cust = document.getElementById("wcCustName").value.trim();
  const addr = document.getElementById("wcCustAddr").value.trim();
  const kw = document.getElementById("wcKw").value.trim();
  const discom = document.getElementById("wcDiscom").value;
  const panelSn = document.getElementById("wcPanelSn").value.trim();
  const invSn = document.getElementById("wcInvSn").value.trim();
  const commDate = document.getElementById("wcDate").value || getTodayISO();
  const certNo = "AS-WC-" + new Date().getFullYear() + "-" + String(Math.floor(1000 + Math.random() * 9000));

  const win = window.open("", "_blank", "width=880,height=740");
  if (!win) { alert("Allow pop-ups to print Warranty Certificate."); return; }
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>Warranty Certificate ${esc(certNo)}</title>
<style>
  body { font-family: Georgia, 'Times New Roman', serif; background: #f1f5f9; padding: 24px; color: #0f172a; margin: 0; }
  .cert { max-width: 780px; margin: 0 auto; background: #fff; border: 8px double #0f4c3a; padding: 34px 40px; box-shadow: 0 12px 32px rgba(0,0,0,0.12); }
  .top { text-align: center; border-bottom: 2px solid #f59e0b; padding-bottom: 16px; margin-bottom: 22px; }
  .top h1 { margin: 0; color: #0f4c3a; font-size: 1.8rem; letter-spacing: 1px; }
  .top p { margin: 4px 0 0; font-family: Arial, sans-serif; font-size: 0.84rem; color: #475569; }
  .title { text-align: center; font-size: 1.35rem; color: #b45309; font-weight: bold; margin: 16px 0; text-transform: uppercase; letter-spacing: 1.5px; }
  .info { font-family: Arial, sans-serif; font-size: 0.92rem; line-height: 1.7; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 16px 20px; margin: 18px 0; }
  .sigs { display: flex; justify-content: space-between; margin-top: 40px; font-family: Arial, sans-serif; font-size: 0.86rem; }
  @media print { .no-p { display: none; } body { background: #fff; padding: 0; } }
</style></head><body>
  <div class="no-p" style="text-align:center;margin-bottom:14px;"><button onclick="window.print()" style="background:#0f4c3a;color:#fff;border:none;padding:10px 22px;border-radius:8px;font-weight:700;cursor:pointer;">🖨️ Print / Save Warranty Certificate PDF</button></div>
  <div class="cert">
    <div class="top">
      <h1>${esc(s.companyName)}</h1>
      <p>GSTIN: ${esc(s.gstin)} • ${esc(s.address)} • Helplines: ${esc(s.phones[0])} / ${esc(s.phones[1] || "")}</p>
    </div>
    <div class="title">Commissioning & 25-Year Solar Warranty Certificate</div>
    <p style="text-align:center;font-size:0.95rem;">Certificate No: <strong>${esc(certNo)}</strong> &nbsp;|&nbsp; Commissioning Date: <strong>${esc(commDate)}</strong></p>
    <p style="margin-top:16px;line-height:1.7;">This certifies that the Rooftop Solar Power Plant detailed below has been engineered, installed, safety-tested, and commissioned by <strong>${esc(s.companyName)}</strong> in compliance with MNRE & Odisha DISCOM (${esc(discom)}) standards.</p>
    <div class="info">
      <strong>Customer Name:</strong> ${esc(cust)}<br/>
      <strong>Installation Site:</strong> ${esc(addr)}<br/>
      <strong>Plant Capacity & DISCOM:</strong> ${esc(kw)} — ${esc(discom)}<br/>
      <strong>Solar Module Serial No(s):</strong> ${esc(panelSn)}<br/>
      <strong>Inverter Serial No:</strong> ${esc(invSn)}<br/>
      <strong>Warranty Coverage:</strong> 25-Year Linear Power Performance Warranty on Solar PV Modules (OEM) • 5-Year Workmanship & Structure Support by ${esc(s.companyName)}.
    </div>
    <div class="sigs">
      <div><strong>Verified By:</strong><br/>Head of Technician, Basta Office</div>
      <div style="text-align:right;"><strong>Authorized Signatory</strong><br/>${esc(s.ceoName)} (Founder & CEO)<br/>${esc(s.companyName)}</div>
    </div>
  </div>
</body></html>`);
  win.document.close();
}

// 7. CUSTOMER PAYMENT & BALANCE LEDGER (ACCOUNTS)
function renderAdminLedger() {
  const el = document.getElementById("adminLedgerList");
  if (!el) return;
  const list = getStore(KEYS.LEDGER, DEFAULT_LEDGER);
  let sumTotal = 0, sumPaid = 0;
  list.forEach(r => { sumTotal += Number(r.total || 0); sumPaid += Number(r.paid || 0); });
  const sumBal = Math.max(sumTotal - sumPaid, 0);

  el.innerHTML = `
    <div class="summary-strip" style="margin-bottom:14px;">
      <div class="summary-box"><strong>${formatINR(sumTotal)}</strong><small>Total Deal Value</small></div>
      <div class="summary-box"><strong style="color:#15803d;">${formatINR(sumPaid)}</strong><small>Received Amount</small></div>
      <div class="summary-box"><strong style="color:#dc2626;">${formatINR(sumBal)}</strong><small>Pending Balance</small></div>
    </div>
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>App ID & Customer</th><th>Total (₹)</th><th>Paid (₹)</th><th>Balance (₹)</th><th>Note</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map(r => {
            const bal = Math.max(Number(r.total || 0) - Number(r.paid || 0), 0);
            return `
              <tr>
                <td><strong>${esc(r.appId)}</strong><br/>${esc(r.customer)} <small>(${esc(r.capacity)})</small></td>
                <td>${formatINR(r.total)}</td>
                <td style="color:#15803d;font-weight:700;">${formatINR(r.paid)}</td>
                <td style="color:${bal > 0 ? "#dc2626" : "#15803d"};font-weight:800;">${bal > 0 ? formatINR(bal) : "✓ Paid"}</td>
                <td><small>${esc(r.note || "—")}</small></td>
                <td>
                  <button class="btn btn-sm btn-accent" onclick="recordLedgerPayment(${r.id})">+ Payment</button>
                  <button class="btn btn-sm btn-danger" onclick="deleteLedgerEntry(${r.id})">Del</button>
                </td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>`;
}

function recordLedgerPayment(id) {
  const amt = Number(prompt("Enter payment received amount (₹):")) || 0;
  if (amt <= 0) return;
  const note = prompt("Payment remark (e.g., UPI / Cheque / Material Delivery):") || "Installment received";
  setStore(KEYS.LEDGER, getStore(KEYS.LEDGER, DEFAULT_LEDGER).map(r =>
    r.id === id ? { ...r, paid: Number(r.paid || 0) + amt, note } : r
  ));
  renderAdminLedger();
}

function deleteLedgerEntry(id) {
  if (!confirm("Delete this customer ledger entry?")) return;
  setStore(KEYS.LEDGER, getStore(KEYS.LEDGER, DEFAULT_LEDGER).filter(r => r.id !== id));
  renderAdminLedger();
}

// 8. 1-CLICK WHATSAPP QUICK-REPLY TEMPLATES (ENGLISH + ODIA)
function sendWhatsAppTemplate(e) {
  if (e) e.preventDefault();
  const s = getSettings();
  const name = document.getElementById("waTplName").value.trim() || "Sir/Madam";
  const phone = document.getElementById("waTplPhone").value.trim();
  const tpl = document.getElementById("waTplType").value;
  if (!phone) { alert("Enter customer mobile number."); return; }

  const templates = {
    survey_en: `Namaskar ${name}, thank you for contacting ${s.companyName} (Gandhichhak, Basta). Our Odisha Survey Team has scheduled your FREE rooftop solar inspection. For help call ${s.phones[0]}.`,
    survey_or: `ନମସ୍କାର ${name}, ${s.companyName} (ବସ୍ତା, ବାଲେଶ୍ୱର) ସହ ଯୋଗାଯୋଗ କରିଥିବାରୁ ଧନ୍ୟବାଦ। ଆମର ସର୍ଭେ ଟିମ୍ ଶୀଘ୍ର ଆପଣଙ୍କ ଛାତ ଯାଞ୍ଚ ପାଇଁ ପହଞ୍ଚିବେ। ହେଲ୍ପଲାଇନ୍: ${s.phones[0]}।`,
    install_en: `Namaskar ${name}, great news! Your rooftop solar materials have been dispatched from ${s.companyName} Basta Store. Our Field Team will reach your site shortly for installation.`,
    subsidy_en: `Congratulations ${name}! Your PM Surya Ghar Muft Bijli Yojana subsidy process with ${s.companyName} is complete. Thank you for choosing clean solar energy in Odisha!`,
    amc_en: `Namaskar ${name}, your rooftop solar plant is due for scheduled panel cleaning & safety health check by ${s.companyName}. Reply YES to book our O&M team visit.`
  };

  const msg = templates[tpl] || templates.survey_en;
  window.open(`https://wa.me/${cleanPhoneForWA(phone)}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
}

// EXTEND FULL BACKUP EXPORT / IMPORT FOR v8 KEYS
const _v7ExportAllData = window.exportAllData;
window.exportAllData = function () {
  const payload = {
    exportedAt: new Date().toISOString(),
    version: "v8",
    settings: getSettings(),
    attendantCreds: getAttendantCreds(),
    surveys: getStore(KEYS.SURVEYS, []),
    leads: getStore(KEYS.LEADS, []),
    careers: getStore(KEYS.CAREERS, []),
    staffRequests: getStore(KEYS.STAFF_REQUESTS, []),
    projects: getStore(KEYS.PROJECTS, DEFAULT_PROJECTS),
    gallery: getStore(KEYS.GALLERY, DEFAULT_GALLERY),
    videos: getStore(KEYS.VIDEOS, DEFAULT_VIDEOS),
    hrNotices: getStore(KEYS.HR_NOTICES, DEFAULT_HR_NOTICES),
    stars: getStore(KEYS.STARS, DEFAULT_STARS),
    teams: getStore(KEYS.TEAMS, DEFAULT_TEAMS),
    updates: getStore(KEYS.UPDATES, DEFAULT_UPDATES),
    testimonials: getStore(KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS),
    workers: getStore(KEYS.WORKERS, DEFAULT_WORKERS),
    attendance: getStore(KEYS.ATTENDANCE, {}),
    trackers: getStore(KEYS.TRACKERS, DEFAULT_TRACKERS),
    tickets: getStore(KEYS.TICKETS, []),
    referrals: getStore(KEYS.REFERRALS, []),
    inventory: getStore(KEYS.INVENTORY, DEFAULT_INVENTORY),
    expenses: getStore(KEYS.EXPENSES, []),
    siteSurveys: getStore(KEYS.SITE_SURVEYS, []),
    ledger: getStore(KEYS.LEDGER, DEFAULT_LEDGER),
    payrollAdvances: getStore(KEYS.PAYROLL_ADVANCES, {})
  };
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
  a.download = "amarnath-solar-v8-backup.json";
  a.click();
};

const _v7ImportBackupJSON = window.importBackupJSON;
window.importBackupJSON = function (input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data.inventory) setStore(KEYS.INVENTORY, data.inventory);
      if (data.expenses) setStore(KEYS.EXPENSES, data.expenses);
      if (data.siteSurveys) setStore(KEYS.SITE_SURVEYS, data.siteSurveys);
      if (data.ledger) setStore(KEYS.LEDGER, data.ledger);
      if (data.payrollAdvances) setStore(KEYS.PAYROLL_ADVANCES, data.payrollAdvances);
    } catch {}
    if (typeof _v7ImportBackupJSON === "function") _v7ImportBackupJSON(input);
    setTimeout(refreshAdminV8, 250);
  };
  reader.readAsText(file);
};

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("addInventoryForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.INVENTORY, DEFAULT_INVENTORY);
    list.unshift({
      id: Date.now(),
      item: document.getElementById("invItem").value.trim(),
      unit: document.getElementById("invUnit").value.trim() || "Units",
      qty: Number(document.getElementById("invQty").value) || 0,
      minStock: Number(document.getElementById("invMin").value) || 5,
      lastDispatch: "Added to Basta Store"
    });
    setStore(KEYS.INVENTORY, list);
    e.target.reset();
    renderAdminInventory();
  });

  document.getElementById("addLedgerForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.LEDGER, DEFAULT_LEDGER);
    list.unshift({
      id: Date.now(),
      appId: document.getElementById("ldgAppId").value.trim(),
      customer: document.getElementById("ldgCust").value.trim(),
      phone: document.getElementById("ldgPhone").value.trim(),
      capacity: document.getElementById("ldgCap").value.trim(),
      total: Number(document.getElementById("ldgTotal").value) || 0,
      paid: Number(document.getElementById("ldgPaid").value) || 0,
      note: document.getElementById("ldgNote").value.trim()
    });
    setStore(KEYS.LEDGER, list);
    e.target.reset();
    renderAdminLedger();
  });

  refreshAdminV8();
});

window.refreshAdminV8 = refreshAdminV8;
window.renderMonthlyAttendanceMatrix = renderMonthlyAttendanceMatrix;
window.exportMonthlyAttendanceMatrixCSV = exportMonthlyAttendanceMatrixCSV;
window.renderAdminPayroll = renderAdminPayroll;
window.updateWorkerWage = updateWorkerWage;
window.updateWorkerAdvance = updateWorkerAdvance;
window.printSalarySlip = printSalarySlip;
window.exportPayrollCSV = exportPayrollCSV;
window.adjustInventory = adjustInventory;
window.deleteInventoryItem = deleteInventoryItem;
window.updateExpenseStatus = updateExpenseStatus;
window.deleteExpenseRecord = deleteExpenseRecord;
window.deleteSiteSurvey = deleteSiteSurvey;
window.generateWarrantyCertificate = generateWarrantyCertificate;
window.recordLedgerPayment = recordLedgerPayment;
window.deleteLedgerEntry = deleteLedgerEntry;
window.sendWhatsAppTemplate = sendWhatsAppTemplate;
