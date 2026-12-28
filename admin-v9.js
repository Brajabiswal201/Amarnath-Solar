// ================= v9 ADMIN ERP: CEO KPI DASHBOARD, GST INVOICE PDF, DISPATCH BOARD, QC LOGS, DISCOM PIPELINE, TOOL REGISTER & COMMISSIONS =================

function refreshAdminV9() {
  renderCeoDashboard();
  renderAdminDispatch();
  renderAdminQcReports();
  renderAdminDiscomPipe();
  renderAdminToolRegister();
  renderAdminCommissions();
}

// 1. CEO EXECUTIVE KPI & REVENUE DASHBOARD (FOR MR. ARUPANANDA PRADHAN)
function renderCeoDashboard() {
  const el = document.getElementById("ceoDashboardContent");
  if (!el) return;

  const projects = getStore(KEYS.PROJECTS, DEFAULT_PROJECTS);
  const totalKw = projects.reduce((sum, p) => sum + (Number(p.kwNum) || parseFloat(p.capacity) || 0), 0);

  const ledger = getStore(KEYS.LEDGER, DEFAULT_LEDGER);
  const totalDeal = ledger.reduce((s, r) => s + Number(r.total || 0), 0);
  const totalPaid = ledger.reduce((s, r) => s + Number(r.paid || 0), 0);
  const totalDue = Math.max(totalDeal - totalPaid, 0);
  const collPct = totalDeal > 0 ? Math.round((totalPaid / totalDeal) * 100) : 0;

  const workers = getStore(KEYS.WORKERS, DEFAULT_WORKERS);
  const todayAtt = getStore(KEYS.ATTENDANCE, {})[getTodayISO()] || {};
  const presentToday = workers.filter(w => todayAtt[w.id]?.status === "P").length;

  const tickets = getStore(KEYS.TICKETS, []);
  const openTickets = tickets.filter(t => t.status !== "Resolved").length;

  const commissions = getStore(KEYS.COMMISSIONS, DEFAULT_COMMISSIONS);
  const pendingComm = commissions.reduce((s, c) => s + Math.max((Number(c.kw) * Number(c.ratePerKw)) - Number(c.paid || 0), 0), 0);

  const dispatches = getStore(KEYS.DISPATCH, DEFAULT_DISPATCH);
  const activeDispatch = dispatches.filter(d => d.status !== "Completed").length;

  el.innerHTML = `
    <div class="ceo-kpi-grid">
      <div class="ceo-kpi-card"><small>Total Commissioned Solar</small><strong>${totalKw} kW</strong></div>
      <div class="ceo-kpi-card" style="border-top-color:#15803d;"><small>Revenue Collected</small><strong style="color:#15803d;">${formatINR(totalPaid)}</strong></div>
      <div class="ceo-kpi-card" style="border-top-color:#dc2626;"><small>Pending Customer Dues</small><strong style="color:#dc2626;">${formatINR(totalDue)}</strong></div>
      <div class="ceo-kpi-card" style="border-top-color:#f59e0b;"><small>Today's Attendance</small><strong>${presentToday} / ${workers.length}</strong></div>
      <div class="ceo-kpi-card"><small>Active Site Dispatches</small><strong>${activeDispatch} Teams</strong></div>
      <div class="ceo-kpi-card" style="border-top-color:#7c3aed;"><small>Open Service Tickets</small><strong>${openTickets}</strong></div>
      <div class="ceo-kpi-card" style="border-top-color:#0284c7;"><small>Pending Partner Payouts</small><strong>${formatINR(pendingComm)}</strong></div>
    </div>
    <div class="card">
      <h4 style="color:var(--primary);margin-bottom:10px;">📈 Revenue Collection Ratio (${collPct}% Collected of ${formatINR(totalDeal)})</h4>
      <div class="doc-progress-track" style="height:16px;"><div class="doc-progress-fill" style="width:${collPct}%;"></div></div>
      <p style="font-size:0.84rem;color:var(--muted);margin-top:8px;">All KPIs auto-sync live from Projects, Accounts Payment Ledger, Attendant Attendance Sheet, Field Dispatch Board, Service Tickets, and Partner Commissions.</p>
    </div>`;
}

// 2. OFFICIAL GST TAX INVOICE & PAYMENT RECEIPT PDF GENERATOR
function generateGstInvoicePdf(e) {
  if (e) e.preventDefault();
  const s = getSettings();
  const invNo = document.getElementById("gstInvNo").value.trim() || ("AS-INV-" + new Date().getFullYear() + "-" + Math.floor(100 + Math.random() * 900));
  const invDate = document.getElementById("gstInvDate").value || getTodayISO();
  const custName = document.getElementById("gstCustName").value.trim();
  const custAddr = document.getElementById("gstCustAddr").value.trim();
  const custGstin = document.getElementById("gstCustGstin").value.trim() || "Unregistered (B2C)";
  const desc = document.getElementById("gstItemDesc").value.trim();
  const hsn = document.getElementById("gstHsn").value.trim() || "85414300";
  const taxable = Number(document.getElementById("gstTaxable").value) || 0;
  const rate = Number(document.getElementById("gstRate").value) || 5;
  const paid = Number(document.getElementById("gstPaid").value) || 0;

  const cgst = Math.round(taxable * (rate / 2) / 100);
  const sgst = Math.round(taxable * (rate / 2) / 100);
  const grandTotal = taxable + cgst + sgst;
  const balance = Math.max(grandTotal - paid, 0);

  const win = window.open("", "_blank", "width=860,height=900");
  if (!win) { alert("Please allow pop-ups to print GST Tax Invoice."); return; }
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>GST Tax Invoice ${esc(invNo)}</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; margin: 0; }
  .inv { max-width: 780px; margin: 0 auto; background: #fff; border: 1.5px solid #0f4c3a; border-radius: 10px; overflow: hidden; }
  .hd { background: #0f4c3a; color: #fff; padding: 20px 24px; display: flex; justify-content: space-between; }
  .hd h1 { margin: 0; font-size: 1.4rem; } .hd p { margin: 4px 0 0; font-size: 0.8rem; color: #fde68a; }
  .bd { padding: 22px 24px; font-size: 0.88rem; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 14px; margin-bottom: 16px; }
  table { width: 100%; border-collapse: collapse; margin: 14px 0; }
  th, td { padding: 10px; border: 1px solid #cbd5e1; text-align: left; }
  th { background: #f1f5f9; color: #0f4c3a; }
  .num { text-align: right; }
  .tot td { background: #ecfdf5; font-weight: 800; color: #0f4c3a; font-size: 1rem; }
  @media print { .no-p { display: none; } body { background: #fff; padding: 0; } }
</style></head><body>
  <div class="no-p" style="text-align:center;margin-bottom:12px;"><button onclick="window.print()" style="background:#0f4c3a;color:#fff;border:none;padding:10px 22px;border-radius:8px;font-weight:700;cursor:pointer;">🖨️ Print / Save GST Tax Invoice PDF</button></div>
  <div class="inv">
    <div class="hd">
      <div><h1>${esc(s.companyName)}</h1><p>GSTIN: ${esc(s.gstin)} • ${esc(s.address)}</p><p style="color:#e2e8f0;">Helplines: ${esc(s.phones[0])} / ${esc(s.phones[1] || "")}</p></div>
      <div style="text-align:right;"><div style="font-size:0.8rem;color:#fde68a;font-weight:700;">TAX INVOICE / RECEIPT</div><div style="font-size:1.05rem;font-weight:800;">${esc(invNo)}</div><div>Date: ${esc(invDate)}</div></div>
    </div>
    <div class="bd">
      <div class="grid">
        <div><strong>Billed To:</strong><br/>${esc(custName)}<br/>${esc(custAddr)}</div>
        <div><strong>Customer GSTIN:</strong> ${esc(custGstin)}<br/><strong>Place of Supply:</strong> Odisha (State Code: 21)</div>
      </div>
      <table>
        <thead><tr><th>Description of Supply / EPC Work</th><th>HSN/SAC</th><th class="num">Taxable Value</th></tr></thead>
        <tbody>
          <tr><td>${esc(desc)}</td><td>${esc(hsn)}</td><td class="num">${formatINR(taxable)}</td></tr>
          <tr><td colspan="2" class="num">CGST @ ${(rate / 2).toFixed(2)}%</td><td class="num">${formatINR(cgst)}</td></tr>
          <tr><td colspan="2" class="num">SGST @ ${(rate / 2).toFixed(2)}%</td><td class="num">${formatINR(sgst)}</td></tr>
          <tr class="tot"><td colspan="2" class="num">Grand Invoice Total (Inclusive of GST)</td><td class="num">${formatINR(grandTotal)}</td></tr>
          <tr><td colspan="2" class="num">Amount Received / Paid</td><td class="num" style="color:#15803d;font-weight:700;">${formatINR(paid)}</td></tr>
          <tr><td colspan="2" class="num">Balance Payable</td><td class="num" style="color:#dc2626;font-weight:700;">${formatINR(balance)}</td></tr>
        </tbody>
      </table>
      <div style="margin-top:28px;display:flex;justify-content:space-between;font-size:0.82rem;color:#475569;">
        <div><strong>Customer Acknowledgement</strong><br/>Signature</div>
        <div style="text-align:right;"><strong>For ${esc(s.companyName)}</strong><br/>${esc(s.ceoName)} (Authorized Signatory)</div>
      </div>
    </div>
  </div>
</body></html>`);
  win.document.close();
}

// 3. DAILY FIELD TEAM JOB DISPATCH BOARD (HEAD OF TECHNICIAN)
function renderAdminDispatch() {
  const el = document.getElementById("adminDispatchList");
  if (!el) return;
  const list = getStore(KEYS.DISPATCH, DEFAULT_DISPATCH);
  if (!list.length) { el.innerHTML = `<p style="color:var(--muted);">No field dispatches scheduled yet.</p>`; return; }
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Date & Team</th><th>Customer & Site</th><th>Capacity & Task</th><th>Status</th><th>Del</th></tr></thead>
        <tbody>
          ${list.map(d => `
            <tr>
              <td><small>${esc(d.date)}</small><br/><strong>${esc(d.team)}</strong></td>
              <td><strong>${esc(d.customer)}</strong><br/><small>${esc(d.site)}</small></td>
              <td><span class="proj-tag">${esc(d.kw)}</span><br/><small>${esc(d.task)}</small></td>
              <td>
                <select onchange="updateDispatchStatus(${d.id}, this.value)" style="padding:5px;border-radius:6px;border:1px solid var(--border);font-size:0.78rem;">
                  ${["Scheduled", "On-Site", "Completed"].map(st => `<option value="${st}" ${d.status === st ? "selected" : ""}>${st}</option>`).join("")}
                </select>
              </td>
              <td><button class="btn btn-sm btn-danger" onclick="deleteDispatch(${d.id})">Del</button></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function updateDispatchStatus(id, status) {
  setStore(KEYS.DISPATCH, getStore(KEYS.DISPATCH, DEFAULT_DISPATCH).map(d => d.id === id ? { ...d, status } : d));
  renderCeoDashboard();
}
function deleteDispatch(id) {
  if (!confirm("Remove this dispatch entry?")) return;
  setStore(KEYS.DISPATCH, getStore(KEYS.DISPATCH, DEFAULT_DISPATCH).filter(d => d.id !== id));
  renderAdminDispatch();
  renderCeoDashboard();
}

// 4. SITE QUALITY & HANDOVER CHECKLIST LOGS (ADMIN VIEW)
function renderAdminQcReports() {
  const el = document.getElementById("adminQcList");
  if (!el) return;
  const list = getStore(KEYS.QC_REPORTS, []);
  if (!list.length) { el.innerHTML = `<p style="color:var(--muted);">No Site Quality & Handover Checklists submitted by Lead Technicians yet.</p>`; return; }
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Date & Team</th><th>Customer & Site</th><th>QC Score</th><th>Remarks</th><th>Del</th></tr></thead>
        <tbody>
          ${list.map(r => `
            <tr>
              <td><small>${esc(r.date)}</small><br/><strong>${esc(r.team)}</strong><br/><small>${esc(r.leadTech)}</small></td>
              <td><strong>${esc(r.customer)}</strong> (${esc(r.kw)})<br/><small>${esc(r.site)}</small></td>
              <td><span class="ok-stock-badge">${esc(r.score)}</span></td>
              <td><small>${esc(r.remarks || "—")}</small></td>
              <td><button class="btn btn-sm btn-danger" onclick="deleteQcReport(${r.id})">Del</button></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}
function deleteQcReport(id) {
  if (!confirm("Delete this QC report?")) return;
  setStore(KEYS.QC_REPORTS, getStore(KEYS.QC_REPORTS, []).filter(r => r.id !== id));
  renderAdminQcReports();
}

// 5. DISCOM & PM SURYA GHAR PAPERWORK PIPELINE (4 OFFICE STAFF)
function renderAdminDiscomPipe() {
  const el = document.getElementById("adminDiscomList");
  if (!el) return;
  const list = getStore(KEYS.DISCOM_PIPE, DEFAULT_DISCOM_PIPE);
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Portal ID & Customer</th><th>DISCOM / kW</th><th>Feasibility & Agreement</th><th>Net Meter Date</th><th>Subsidy Status</th><th>Del</th></tr></thead>
        <tbody>
          ${list.map(r => `
            <tr>
              <td><strong>${esc(r.portalId)}</strong><br/>${esc(r.customer)}</td>
              <td>${esc(r.discom)} • <strong>${esc(r.kw)}</strong></td>
              <td>Feas: <strong>${esc(r.feasibility)}</strong><br/>Agr: <strong>${esc(r.agreement)}</strong></td>
              <td><input type="text" value="${esc(r.meterDate)}" onchange="updateDiscomField(${r.id},'meterDate',this.value)" style="width:105px;padding:4px;border:1px solid var(--border);border-radius:6px;font-size:0.78rem;" /></td>
              <td>
                <select onchange="updateDiscomField(${r.id},'subsidyStatus',this.value)" style="padding:5px;border-radius:6px;border:1px solid var(--border);font-size:0.78rem;">
                  ${["Pending", "Claim Pending", "Claimed", "Disbursed"].map(st => `<option value="${st}" ${r.subsidyStatus === st ? "selected" : ""}>${st}</option>`).join("")}
                </select>
              </td>
              <td><button class="btn btn-sm btn-danger" onclick="deleteDiscomPipe(${r.id})">Del</button></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}
function updateDiscomField(id, field, val) {
  setStore(KEYS.DISCOM_PIPE, getStore(KEYS.DISCOM_PIPE, DEFAULT_DISCOM_PIPE).map(r => r.id === id ? { ...r, [field]: val } : r));
}
function deleteDiscomPipe(id) {
  if (!confirm("Delete this DISCOM paperwork record?")) return;
  setStore(KEYS.DISCOM_PIPE, getStore(KEYS.DISCOM_PIPE, DEFAULT_DISCOM_PIPE).filter(r => r.id !== id));
  renderAdminDiscomPipe();
}

// 6. FIELD TOOLS & PPE KIT ISSUE REGISTER (BASTA STORE)
function renderAdminToolRegister() {
  const el = document.getElementById("adminToolsRegisterList");
  if (!el) return;
  const list = getStore(KEYS.TOOL_ISSUES, DEFAULT_TOOL_ISSUES);
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Tool / PPE Kit</th><th>Issued To Team</th><th>Date & Qty</th><th>Status</th><th>Del</th></tr></thead>
        <tbody>
          ${list.map(t => `
            <tr>
              <td><strong>${esc(t.tool)}</strong></td>
              <td><span class="proj-tag">${esc(t.team)}</span></td>
              <td><small>${esc(t.issueDate)}</small> • Qty: <strong>${t.qty}</strong></td>
              <td>
                <select onchange="updateToolStatus(${t.id}, this.value)" style="padding:5px;border-radius:6px;border:1px solid var(--border);font-size:0.78rem;">
                  ${["Issued", "Returned", "Needs Repair"].map(st => `<option value="${st}" ${t.status === st ? "selected" : ""}>${st}</option>`).join("")}
                </select>
              </td>
              <td><button class="btn btn-sm btn-danger" onclick="deleteToolIssue(${t.id})">Del</button></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}
function updateToolStatus(id, status) {
  setStore(KEYS.TOOL_ISSUES, getStore(KEYS.TOOL_ISSUES, DEFAULT_TOOL_ISSUES).map(t => t.id === id ? { ...t, status } : t));
}
function deleteToolIssue(id) {
  if (!confirm("Delete this tool register entry?")) return;
  setStore(KEYS.TOOL_ISSUES, getStore(KEYS.TOOL_ISSUES, DEFAULT_TOOL_ISSUES).filter(t => t.id !== id));
  renderAdminToolRegister();
}

// 7. CHANNEL PARTNER & AGENT COMMISSION LEDGER
function renderAdminCommissions() {
  const el = document.getElementById("adminCommissionsList");
  if (!el) return;
  const list = getStore(KEYS.COMMISSIONS, DEFAULT_COMMISSIONS);
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Partner / Agent</th><th>Customer & kW</th><th>Commission Earned</th><th>Paid / Pending</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map(c => {
            const earned = Number(c.kw) * Number(c.ratePerKw);
            const pending = Math.max(earned - Number(c.paid || 0), 0);
            return `
              <tr>
                <td><strong>${esc(c.partner)}</strong><br/><small>${esc(c.phone)}</small></td>
                <td>${esc(c.customer)}<br/><span class="proj-tag">${c.kw} kW @ ${formatINR(c.ratePerKw)}/kW</span></td>
                <td><strong>${formatINR(earned)}</strong></td>
                <td>Paid: <strong style="color:#15803d;">${formatINR(c.paid)}</strong><br/>Due: <strong style="color:${pending > 0 ? "#dc2626" : "#15803d"};">${pending > 0 ? formatINR(pending) : "✓ Settled"}</strong></td>
                <td>
                  <button class="btn btn-sm btn-accent" onclick="payPartnerCommission(${c.id})">+ Pay</button>
                  <button class="btn btn-sm btn-danger" onclick="deleteCommission(${c.id})">Del</button>
                </td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>`;
}
function payPartnerCommission(id) {
  const amt = Number(prompt("Enter commission payout amount (₹):")) || 0;
  if (amt <= 0) return;
  setStore(KEYS.COMMISSIONS, getStore(KEYS.COMMISSIONS, DEFAULT_COMMISSIONS).map(c =>
    c.id === id ? { ...c, paid: Number(c.paid || 0) + amt } : c
  ));
  renderAdminCommissions();
  renderCeoDashboard();
}
function deleteCommission(id) {
  if (!confirm("Delete this commission entry?")) return;
  setStore(KEYS.COMMISSIONS, getStore(KEYS.COMMISSIONS, DEFAULT_COMMISSIONS).filter(c => c.id !== id));
  renderAdminCommissions();
  renderCeoDashboard();
}

// FORM BINDINGS
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("addDispatchForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.DISPATCH, DEFAULT_DISPATCH);
    list.unshift({
      id: Date.now(),
      date: document.getElementById("dspDate").value || getTodayISO(),
      team: document.getElementById("dspTeam").value,
      customer: document.getElementById("dspCust").value.trim(),
      site: document.getElementById("dspSite").value.trim(),
      kw: document.getElementById("dspKw").value.trim(),
      task: document.getElementById("dspTask").value.trim(),
      status: "Scheduled"
    });
    setStore(KEYS.DISPATCH, list);
    e.target.reset();
    renderAdminDispatch();
    renderCeoDashboard();
  });

  document.getElementById("addDiscomPipeForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.DISCOM_PIPE, DEFAULT_DISCOM_PIPE);
    list.unshift({
      id: Date.now(),
      portalId: document.getElementById("dpPortalId").value.trim(),
      customer: document.getElementById("dpCust").value.trim(),
      discom: document.getElementById("dpDiscom").value,
      kw: document.getElementById("dpKw").value.trim(),
      feasibility: document.getElementById("dpFeas").value,
      agreement: document.getElementById("dpAgr").value,
      meterDate: "Pending",
      subsidyStatus: "Pending"
    });
    setStore(KEYS.DISCOM_PIPE, list);
    e.target.reset();
    renderAdminDiscomPipe();
  });

  document.getElementById("addToolIssueForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.TOOL_ISSUES, DEFAULT_TOOL_ISSUES);
    list.unshift({
      id: Date.now(),
      tool: document.getElementById("tlName").value.trim(),
      team: document.getElementById("tlTeam").value,
      issueDate: new Date().toLocaleDateString("en-IN"),
      qty: Number(document.getElementById("tlQty").value) || 1,
      status: "Issued"
    });
    setStore(KEYS.TOOL_ISSUES, list);
    e.target.reset();
    renderAdminToolRegister();
  });

  document.getElementById("addCommissionForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.COMMISSIONS, DEFAULT_COMMISSIONS);
    list.unshift({
      id: Date.now(),
      partner: document.getElementById("cmPartner").value.trim(),
      phone: document.getElementById("cmPhone").value.trim(),
      customer: document.getElementById("cmCust").value.trim(),
      kw: Number(document.getElementById("cmKw").value) || 3,
      ratePerKw: Number(document.getElementById("cmRate").value) || 2000,
      paid: Number(document.getElementById("cmPaid").value) || 0,
      note: "Logged in Admin"
    });
    setStore(KEYS.COMMISSIONS, list);
    e.target.reset();
    renderAdminCommissions();
    renderCeoDashboard();
  });

  refreshAdminV9();
});

window.refreshAdminV9 = refreshAdminV9;
window.generateGstInvoicePdf = generateGstInvoicePdf;
window.updateDispatchStatus = updateDispatchStatus;
window.deleteDispatch = deleteDispatch;
window.deleteQcReport = deleteQcReport;
window.updateDiscomField = updateDiscomField;
window.deleteDiscomPipe = deleteDiscomPipe;
window.updateToolStatus = updateToolStatus;
window.deleteToolIssue = deleteToolIssue;
window.payPartnerCommission = payPartnerCommission;
window.deleteCommission = deleteCommission;
