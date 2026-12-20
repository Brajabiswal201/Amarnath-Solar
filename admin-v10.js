// ================= v10 ADMIN ERP: EPC AGREEMENT PDF, DELIVERY CHALLAN PDF, SUPPLIERS, OT APPROVAL, REVIEW APPROVAL, ROLE ACCESS & AUDIT LOG =================

function refreshAdminV10() {
  renderAdminSuppliers();
  renderAdminOvertime();
  renderPendingReviewsAdmin();
  renderAdminAuditLog();
  loadRoleCredsFields();
  applyRolePermissionsUI();
}

// 1. PORTAL-AWARE ROLE-BASED ACCESS (CEO ADMIN / ACCOUNTANT / HR & OPS)
function getCurrentPortalType() {
  return (document.body && document.body.getAttribute("data-portal")) || "ceo";
}

function getAllowedTabsForCurrentContext() {
  const portal = getCurrentPortalType();
  const role = sessionStorage.getItem("amarnath_admin_role_v10") || "CEO Admin";
  const hrTabs = ["employees", "workers", "attendance", "staff", "careers", "dispatch", "discom", "inventory", "sitesurveys", "surveys", "tickets"];
  const accTabs = ["ledger", "payroll", "expenses", "suppliers", "commissions", "attendance", "tools"];

  if (portal === "hr") return hrTabs;
  if (portal === "accountant") return accTabs;
  if (role === "HR & Operations") return hrTabs;
  if (role === "Accountant") return accTabs;
  return null; // CEO Admin on admin.html sees all tabs
}

function initRoleBasedAdminLogin() {
  const form = document.getElementById("adminLoginForm");
  if (!form) return;

  form.addEventListener("submit", e => {
    const u = (document.getElementById("loginUser")?.value || "").trim();
    const p = (document.getElementById("loginPass")?.value || "").trim();
    const rc = getRoleCreds();
    const portal = getCurrentPortalType();
    const errEl = document.getElementById("loginError");

    const isAcc = (u === rc.accountantUser && p === rc.accountantPass);
    const isHr = (u === rc.hrUser && p === rc.hrPass);

    // Block cross-role login on dedicated portals
    if (portal === "hr" && isAcc) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (errEl) { errEl.textContent = "Please use Accountant Portal for Accountant login."; errEl.style.display = "block"; }
      return;
    }
    if (portal === "accountant" && isHr) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (errEl) { errEl.textContent = "Please use HR Portal for HR login."; errEl.style.display = "block"; }
      return;
    }

    let matchedRole = "";
    if (isAcc) matchedRole = "Accountant";
    else if (isHr) matchedRole = "HR & Operations";

    if (matchedRole) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (typeof window.setAdminSession === "function") window.setAdminSession(matchedRole);
      else {
        sessionStorage.setItem("amarnath_solar_admin_session_v6", "1");
        sessionStorage.setItem("amarnath_admin_role_v10", matchedRole);
      }
      if (errEl) errEl.style.display = "none";
      logAdminActivity("Role Login", `${matchedRole} logged into ${portal.toUpperCase()} portal`);
      if (typeof updateAdminAuthView === "function") updateAdminAuthView();
      refreshAdminV10();
    } else {
      sessionStorage.setItem("amarnath_admin_role_v10", "CEO Admin");
    }
  }, true);
}

function applyRolePermissionsUI() {
  const portal = getCurrentPortalType();
  const role = sessionStorage.getItem("amarnath_admin_role_v10") || "CEO Admin";
  const badge = document.getElementById("activeRoleBadge");
  if (badge) {
    if (portal === "hr") badge.textContent = "Portal: HR & Operations";
    else if (portal === "accountant") badge.textContent = "Portal: Accountant";
    else badge.textContent = "Role: " + role;
  }

  const allowed = getAllowedTabsForCurrentContext();
  const subBtns = Array.from(document.querySelectorAll("#erpSubtabs .tab-btn"));
  const allowedGroups = new Set();

  subBtns.forEach(btn => {
    const oc = btn.getAttribute("onclick") || "";
    const m = oc.match(/switchAdminTab\('([^']+)'/);
    const tabId = m ? m[1] : "";
    const ok = !allowed || allowed.includes(tabId);
    btn.dataset.roleAllowed = ok ? "1" : "0";
    if (ok) allowedGroups.add(btn.getAttribute("data-group"));
  });

  // Hide empty top-level groups and activate the first allowed group
  let firstAllowedGroup = null;
  let activeGroupStillAllowed = false;
  document.querySelectorAll(".erp-group-btn").forEach(gb => {
    const g = gb.getAttribute("data-erp-group");
    const show = !allowed || allowedGroups.has(g);
    gb.style.display = show ? "" : "none";
    if (show && !firstAllowedGroup) firstAllowedGroup = g;
    if (show && gb.classList.contains("active")) activeGroupStillAllowed = true;
  });

  const targetGroup = activeGroupStillAllowed
    ? (document.querySelector(".erp-group-btn.active")?.getAttribute("data-erp-group") || firstAllowedGroup || "exec")
    : (firstAllowedGroup || "exec");

  if (typeof window.switchErpGroup === "function") {
    window.switchErpGroup(targetGroup, false);
  }
}

// 2. OFFICIAL EPC WORK ORDER & CUSTOMER AGREEMENT PDF GENERATOR
function generateEpcAgreementPdf(e) {
  if (e) e.preventDefault();
  const s = getSettings();
  const cust = document.getElementById("agCustName").value.trim();
  const phone = document.getElementById("agCustPhone").value.trim();
  const addr = document.getElementById("agCustAddr").value.trim();
  const kw = document.getElementById("agKw").value.trim();
  const discom = document.getElementById("agDiscom").value;
  const total = Number(document.getElementById("agTotal").value) || 195000;
  const m1 = Math.round(total * 0.20);
  const m2 = Math.round(total * 0.60);
  const m3 = Math.max(total - m1 - m2, 0);
  const agNo = "AS-WO-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
  const today = new Date().toLocaleDateString("en-IN");

  logAdminActivity("EPC Agreement PDF", `Generated Work Order ${agNo} for ${cust} (${kw})`);

  const win = window.open("", "_blank", "width=860,height=920");
  if (!win) { alert("Allow pop-ups to print EPC Agreement."); return; }
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>EPC Work Order ${esc(agNo)}</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; padding: 26px; background: #f8fafc; color: #0f172a; margin: 0; }
  .doc { max-width: 780px; margin: 0 auto; background: #fff; border: 2px solid #0f4c3a; border-radius: 10px; padding: 28px 34px; }
  h1 { margin: 0; color: #0f4c3a; font-size: 1.45rem; }
  .sub { font-size: 0.82rem; color: #475569; margin-bottom: 16px; border-bottom: 2px solid #f59e0b; padding-bottom: 10px; }
  table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 0.88rem; }
  th, td { border: 1px solid #cbd5e1; padding: 9px 10px; text-align: left; }
  th { background: #f1f5f9; color: #0f4c3a; }
  .clauses { font-size: 0.85rem; line-height: 1.65; }
  .sigs { display: flex; justify-content: space-between; margin-top: 42px; font-size: 0.86rem; }
  @media print { .no-p { display: none; } body { background: #fff; padding: 0; } }
</style></head><body>
  <div class="no-p" style="text-align:center;margin-bottom:12px;"><button onclick="window.print()" style="background:#0f4c3a;color:#fff;border:none;padding:10px 22px;border-radius:8px;font-weight:700;cursor:pointer;">🖨️ Print / Save Official EPC Agreement PDF</button></div>
  <div class="doc">
    <h1>${esc(s.companyName)} — EPC WORK ORDER & AGREEMENT</h1>
    <div class="sub">GSTIN: ${esc(s.gstin)} • ${esc(s.address)} • Work Order No: <strong>${esc(agNo)}</strong> • Date: ${esc(today)}</div>
    <p style="font-size:0.9rem;">This EPC Solar Installation Agreement is executed between <strong>${esc(s.companyName)}</strong> (represented by CEO ${esc(s.ceoName)}) and Customer <strong>${esc(cust)}</strong> (Mobile: ${esc(phone)}, Site: ${esc(addr)}).</p>
    <table>
      <tr><th>System Capacity & DISCOM</th><td><strong>${esc(kw)}</strong> Rooftop Solar Plant under <strong>${esc(discom)}</strong></td></tr>
      <tr><th>Total Turnkey EPC Value</th><td><strong>${formatINR(total)}</strong> (Subject to applicable PM Surya Ghar DBT subsidy directly to customer bank)</td></tr>
    </table>
    <h3 style="color:#0f4c3a;font-size:1rem;">Payment Milestone Schedule</h3>
    <table>
      <thead><tr><th>Stage</th><th>Milestone Description</th><th>Amount (₹)</th></tr></thead>
      <tbody>
        <tr><td>Milestone 1 (20%)</td><td>Booking Advance & National Portal / DISCOM Feasibility Filing</td><td><strong>${formatINR(m1)}</strong></td></tr>
        <tr><td>Milestone 2 (60%)</td><td>Dispatch & Delivery of ALMM Panels, Inverter & HDG Structure to Site</td><td><strong>${formatINR(m2)}</strong></td></tr>
        <tr><td>Milestone 3 (20%)</td><td>Completion of Installation, Earthing, Testing & Net-Meter Commissioning</td><td><strong>${formatINR(m3)}</strong></td></tr>
      </tbody>
    </table>
    <div class="clauses">
      <strong>Key Warranty & Execution Terms:</strong><br/>
      1. Solar PV modules carry a 25-Year OEM linear performance warranty; inverter carries standard 5–10 year OEM warranty.<br/>
      2. ${esc(s.companyName)} provides 5-year workmanship & cyclone-grade HDG structure support as per MNRE norms.<br/>
      3. Complete TPNODL/TPCODL/TPWODL/TPSODL net-metering and PM Surya Ghar subsidy paperwork is coordinated by our Basta office desk.
    </div>
    <div class="sigs">
      <div><strong>Customer Acceptance</strong><br/><br/>Signature: ___________________<br/>Name: ${esc(cust)}</div>
      <div style="text-align:right;"><strong>For ${esc(s.companyName)}</strong><br/><br/>Signature: ___________________<br/>${esc(s.ceoName)} (Founder & CEO)</div>
    </div>
  </div>
</body></html>`);
  win.document.close();
}

// 3. BASTA STORE MATERIAL DELIVERY CHALLAN & GATE PASS PDF
function generateDeliveryChallanPdf(e) {
  if (e) e.preventDefault();
  const s = getSettings();
  const team = document.getElementById("chTeam").value;
  const site = document.getElementById("chSite").value.trim();
  const veh = document.getElementById("chVehicle").value.trim();
  const driver = document.getElementById("chDriver").value.trim();
  const itemsRaw = document.getElementById("chItems").value.trim();
  const chNo = "AS-DC-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
  const today = new Date().toLocaleDateString("en-IN");

  logAdminActivity("Delivery Challan", `Issued Gate Pass ${chNo} to ${team} (${site})`);

  const rowsHtml = itemsRaw.split(/\r?\n/).filter(Boolean).map((line, i) =>
    `<tr><td>${i + 1}</td><td>${esc(line)}</td><td>Checked ✓</td></tr>`
  ).join("");

  const win = window.open("", "_blank", "width=820,height=800");
  if (!win) { alert("Allow pop-ups to print Delivery Challan."); return; }
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8" /><title>Delivery Challan ${esc(chNo)}</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; margin: 0; }
  .box { max-width: 740px; margin: 0 auto; background: #fff; border: 2px solid #0f4c3a; border-radius: 10px; padding: 24px 28px; }
  h2 { margin: 0; color: #0f4c3a; }
  table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 0.9rem; }
  th, td { border: 1px solid #cbd5e1; padding: 9px 10px; text-align: left; }
  th { background: #f1f5f9; color: #0f4c3a; }
  .sigs { display: flex; justify-content: space-between; margin-top: 38px; font-size: 0.84rem; }
  @media print { .no-p { display: none; } body { background: #fff; padding: 0; } }
</style></head><body>
  <div class="no-p" style="text-align:center;margin-bottom:12px;"><button onclick="window.print()" style="background:#0f4c3a;color:#fff;border:none;padding:9px 20px;border-radius:8px;font-weight:700;cursor:pointer;">🖨️ Print / Save Delivery Challan PDF</button></div>
  <div class="box">
    <h2>${esc(s.companyName)} — MATERIAL DELIVERY CHALLAN / GATE PASS</h2>
    <p style="font-size:0.82rem;color:#475569;margin:4px 0 14px;">Basta Store Dispatch • GSTIN: ${esc(s.gstin)} • Challan No: <strong>${esc(chNo)}</strong> • Date: ${esc(today)}</p>
    <p style="font-size:0.88rem;"><strong>Issued To:</strong> ${esc(team)} &nbsp;|&nbsp; <strong>Destination Site:</strong> ${esc(site)}<br/><strong>Vehicle No:</strong> ${esc(veh)} &nbsp;|&nbsp; <strong>Driver / Receiver:</strong> ${esc(driver)}</p>
    <table>
      <thead><tr><th>#</th><th>Material & Quantity Dispatched</th><th>Store QC</th></tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    <div class="sigs">
      <div><strong>Storekeeper (Basta HQ)</strong><br/><br/>Sign: _______________</div>
      <div><strong>Driver / Transport</strong><br/><br/>Sign: _______________</div>
      <div><strong>Field Team Leader</strong><br/><br/>Sign: _______________</div>
    </div>
  </div>
</body></html>`);
  win.document.close();
}

// 4. SUPPLIER / VENDOR PURCHASE & PAYABLE TRACKER
function renderAdminSuppliers() {
  const el = document.getElementById("adminSuppliersList");
  if (!el) return;
  const list = getStore(KEYS.SUPPLIERS, DEFAULT_SUPPLIERS);
  let tot = 0, paid = 0;
  list.forEach(x => { tot += Number(x.total || 0); paid += Number(x.paid || 0); });
  const due = Math.max(tot - paid, 0);

  el.innerHTML = `
    <div class="summary-strip" style="margin-bottom:14px;">
      <div class="summary-box"><strong>${formatINR(tot)}</strong><small>Total Purchases</small></div>
      <div class="summary-box"><strong style="color:#15803d;">${formatINR(paid)}</strong><small>Paid to Suppliers</small></div>
      <div class="summary-box"><strong style="color:#dc2626;">${formatINR(due)}</strong><small>Pending Payable</small></div>
    </div>
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Supplier & Invoice</th><th>Material Supplied</th><th>Total / Paid / Due</th><th>Note</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map(x => {
            const bal = Math.max(Number(x.total || 0) - Number(x.paid || 0), 0);
            return `
              <tr>
                <td><strong>${esc(x.supplier)}</strong><br/><small>${esc(x.invoice)}</small></td>
                <td><small>${esc(x.material)}</small></td>
                <td>Total: ${formatINR(x.total)}<br/>Paid: <strong style="color:#15803d;">${formatINR(x.paid)}</strong><br/>Due: <strong style="color:${bal > 0 ? "#dc2626" : "#15803d"};">${bal > 0 ? formatINR(bal) : "✓ Settled"}</strong></td>
                <td><small>${esc(x.note || "—")}</small></td>
                <td>
                  <button class="btn btn-sm btn-accent" onclick="paySupplier(${x.id})">+ Pay</button>
                  <button class="btn btn-sm btn-danger" onclick="deleteSupplier(${x.id})">Del</button>
                </td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>`;
}

function paySupplier(id) {
  const amt = Number(prompt("Enter amount paid to supplier (₹):")) || 0;
  if (amt <= 0) return;
  const note = prompt("Payment reference (NEFT/RTGS/UPI):") || "Payment made";
  setStore(KEYS.SUPPLIERS, getStore(KEYS.SUPPLIERS, DEFAULT_SUPPLIERS).map(x =>
    x.id === id ? { ...x, paid: Number(x.paid || 0) + amt, note } : x
  ));
  logAdminActivity("Supplier Payment", `Recorded ${formatINR(amt)} supplier payment`);
  renderAdminSuppliers();
  renderAdminAuditLog();
}

function deleteSupplier(id) {
  if (!confirm("Delete this supplier record?")) return;
  setStore(KEYS.SUPPLIERS, getStore(KEYS.SUPPLIERS, DEFAULT_SUPPLIERS).filter(x => x.id !== id));
  renderAdminSuppliers();
}

// 5. OVERTIME (OT) APPROVAL MANAGER (LINKED WITH PAYROLL)
function renderAdminOvertime() {
  const el = document.getElementById("adminOvertimeList");
  if (!el) return;
  const list = getStore(KEYS.OVERTIME, []);
  if (!list.length) {
    el.innerHTML = `<p style="color:var(--muted);">No worker Overtime (OT) requests submitted yet.</p>`;
    return;
  }
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Date & Worker</th><th>Site</th><th>OT Hours & Pay</th><th>Status</th><th>Del</th></tr></thead>
        <tbody>
          ${list.map(o => `
            <tr>
              <td><small>${esc(o.date)}</small><br/><strong>${esc(o.workerName)}</strong> <small>(${esc(o.workerId)})</small></td>
              <td><small>${esc(o.site)}</small></td>
              <td><strong>${o.hours} hrs</strong> × ₹${o.ratePerHr || 100} = <strong style="color:var(--primary);">${formatINR(o.hours * (o.ratePerHr || 100))}</strong></td>
              <td>
                <select onchange="updateOtStatus(${o.id}, this.value)" style="padding:5px;border-radius:6px;border:1px solid var(--border);font-size:0.78rem;">
                  ${["Pending", "Approved", "Rejected"].map(st => `<option value="${st}" ${o.status === st ? "selected" : ""}>${st}</option>`).join("")}
                </select>
              </td>
              <td><button class="btn btn-sm btn-danger" onclick="deleteOtRecord(${o.id})">Del</button></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function updateOtStatus(id, status) {
  setStore(KEYS.OVERTIME, getStore(KEYS.OVERTIME, []).map(o => o.id === id ? { ...o, status } : o));
  logAdminActivity("Overtime Status", `Marked OT #${id} as ${status}`);
  renderAdminAuditLog();
}

function deleteOtRecord(id) {
  if (!confirm("Delete this overtime record?")) return;
  setStore(KEYS.OVERTIME, getStore(KEYS.OVERTIME, []).filter(o => o.id !== id));
  renderAdminOvertime();
}

// 6. PENDING CUSTOMER 5-STAR REVIEWS -> 1-CLICK APPROVE & PUBLISH LIVE
function renderPendingReviewsAdmin() {
  const el = document.getElementById("adminPendingReviewsList");
  if (!el) return;
  const list = getStore(KEYS.PENDING_REVIEWS, []);
  if (!list.length) {
    el.innerHTML = `<p style="color:var(--muted);">No pending customer reviews awaiting approval.</p>`;
    return;
  }
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Customer & Rating</th><th>Review Text</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map(r => `
            <tr>
              <td><strong>${esc(r.name)}</strong><br/><small>${esc(r.meta)}</small></td>
              <td><small>${esc(r.quote)}</small></td>
              <td>
                <button class="btn btn-sm btn-accent" onclick="approveCustomerReview(${r.id})">✅ Approve Live</button>
                <button class="btn btn-sm btn-danger" onclick="deletePendingReview(${r.id})">Reject</button>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function approveCustomerReview(id) {
  const pending = getStore(KEYS.PENDING_REVIEWS, []);
  const item = pending.find(r => r.id === id);
  if (!item) return;
  const live = getStore(KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS);
  live.unshift({ id: Date.now(), name: item.name, meta: item.meta, quote: item.quote });
  setStore(KEYS.TESTIMONIALS, live);
  setStore(KEYS.PENDING_REVIEWS, pending.filter(r => r.id !== id));
  logAdminActivity("Review Approved", `Published 5-Star review by ${item.name} to Home page`);
  renderPendingReviewsAdmin();
  if (typeof refreshAdminDashboard === "function") refreshAdminDashboard();
  renderAdminAuditLog();
  alert("Review approved and published live on the Home page!");
}

function deletePendingReview(id) {
  setStore(KEYS.PENDING_REVIEWS, getStore(KEYS.PENDING_REVIEWS, []).filter(r => r.id !== id));
  renderPendingReviewsAdmin();
}

// 7. ADMIN ACTIVITY AUDIT LOG
function renderAdminAuditLog() {
  const el = document.getElementById("adminAuditLogList");
  if (!el) return;
  const logs = getStore(KEYS.AUDIT_LOG, []);
  if (!logs.length) {
    el.innerHTML = `<p style="color:var(--muted);">No admin activity recorded yet.</p>`;
    return;
  }
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Timestamp</th><th>Role</th><th>Action</th><th>Details</th></tr></thead>
        <tbody>
          ${logs.map(l => `
            <tr>
              <td><small>${esc(l.time)}</small></td>
              <td><span class="proj-tag">${esc(l.role)}</span></td>
              <td><strong>${esc(l.action)}</strong></td>
              <td><small>${esc(l.detail)}</small></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function loadRoleCredsFields() {
  const rc = getRoleCreds();
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal("setAccUser", rc.accountantUser);
  setVal("setHrUser", rc.hrUser);
}

document.addEventListener("DOMContentLoaded", () => {
  initRoleBasedAdminLogin();

  document.getElementById("addSupplierForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.SUPPLIERS, DEFAULT_SUPPLIERS);
    list.unshift({
      id: Date.now(),
      supplier: document.getElementById("supName").value.trim(),
      invoice: document.getElementById("supInv").value.trim(),
      material: document.getElementById("supMat").value.trim(),
      total: Number(document.getElementById("supTotal").value) || 0,
      paid: Number(document.getElementById("supPaid").value) || 0,
      note: document.getElementById("supNote").value.trim()
    });
    setStore(KEYS.SUPPLIERS, list);
    logAdminActivity("Supplier Added", document.getElementById("supName").value.trim());
    e.target.reset();
    renderAdminSuppliers();
    renderAdminAuditLog();
  });

  document.getElementById("roleCredsForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const cur = getRoleCreds();
    setStore(KEYS.ROLE_CREDS, {
      accountantUser: document.getElementById("setAccUser").value.trim() || cur.accountantUser,
      accountantPass: document.getElementById("setAccPass").value.trim() || cur.accountantPass,
      hrUser: document.getElementById("setHrUser").value.trim() || cur.hrUser,
      hrPass: document.getElementById("setHrPass").value.trim() || cur.hrPass
    });
    document.getElementById("setAccPass").value = "";
    document.getElementById("setHrPass").value = "";
    logAdminActivity("Role Credentials Updated", "Updated Accountant / HR & Ops login settings");
    renderAdminAuditLog();
    alert("Accountant & HR/Operations role credentials updated!");
  });

  refreshAdminV10();
});

window.refreshAdminV10 = refreshAdminV10;
window.generateEpcAgreementPdf = generateEpcAgreementPdf;
window.generateDeliveryChallanPdf = generateDeliveryChallanPdf;
window.paySupplier = paySupplier;
window.deleteSupplier = deleteSupplier;
window.updateOtStatus = updateOtStatus;
window.deleteOtRecord = deleteOtRecord;
window.approveCustomerReview = approveCustomerReview;
window.deletePendingReview = deletePendingReview;
