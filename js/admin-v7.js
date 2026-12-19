// ================= v7 ADMIN MODULE: WORKERS MASTER, ATTENDANCE REPORT, TRACKER, TICKETS, REFERRALS, VIDEOS & SETTINGS =================

const ADMIN_TRACKER_STAGES = [
  "1. Site Survey Completed",
  "2. DISCOM Feasibility Approved",
  "3. Rooftop Installation Done",
  "4. Net Meter Installed",
  "5. PM Surya Ghar Subsidy Credited"
];

function refreshAdminV7() {
  renderAdminWorkers();
  renderAdminAttendance();
  renderAdminTrackers();
  renderAdminTickets();
  renderAdminReferrals();
  renderAdminVideos();
  loadV7SettingsFields();
}

// 1. WORKERS MASTER (ADMIN ONLY ENTRY + PRINTABLE OFFICIAL ID CARD)
function renderAdminWorkers() {
  const el = document.getElementById("adminWorkersList");
  if (!el) return;
  const workers = getStore(KEYS.WORKERS, DEFAULT_WORKERS);
  const cnt = document.getElementById("statWorkersCount");
  if (cnt) cnt.textContent = workers.length;

  if (!workers.length) {
    el.innerHTML = `<p style="color:var(--muted);">No workers added yet. Add workers above so the Attendant can mark their daily attendance.</p>`;
    return;
  }

  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Emp ID</th><th>Worker Name</th><th>Role & Team</th><th>Phone / Blood</th><th>Actions</th></tr></thead>
        <tbody>
          ${workers.map(w => `
            <tr>
              <td><strong>${esc(w.id)}</strong></td>
              <td><strong>${esc(w.name)}</strong></td>
              <td>${esc(w.role)}<br/><span class="proj-tag" style="margin-top:2px;">${esc(w.team)}</span></td>
              <td>${esc(w.phone || "—")}<br/><small style="color:var(--muted);">Blood: ${esc(w.blood || "—")}</small></td>
              <td>
                <button class="btn btn-sm btn-accent" onclick="printWorkerIdCard('${esc(w.id)}')">🪪 ID Card</button>
                <button class="btn btn-sm btn-danger" onclick="deleteWorkerMaster('${esc(w.id)}')">Delete</button>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function deleteWorkerMaster(workerId) {
  if (!confirm("Remove this worker from the Master List?")) return;
  const list = getStore(KEYS.WORKERS, DEFAULT_WORKERS).filter(w => w.id !== workerId);
  setStore(KEYS.WORKERS, list);
  renderAdminWorkers();
  renderAdminAttendance();
}

function printWorkerIdCard(workerId) {
  const workers = getStore(KEYS.WORKERS, DEFAULT_WORKERS);
  const w = workers.find(x => x.id === workerId);
  if (!w) return;
  const s = getSettings();
  const win = window.open("", "_blank", "width=520,height=640");
  if (!win) {
    alert("Please allow pop-ups to print the Staff ID Card.");
    return;
  }
  win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Staff ID Card — ${esc(w.name)}</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; background: #f1f5f9; display: flex; flex-direction: column; align-items: center; padding: 28px; margin: 0; }
  .id-card { width: 340px; background: #fff; border: 2px solid #0f4c3a; border-radius: 14px; overflow: hidden; box-shadow: 0 12px 28px rgba(0,0,0,0.12); }
  .id-head { background: #0f4c3a; color: #fff; padding: 16px; text-align: center; }
  .id-head h2 { margin: 0; font-size: 1.15rem; }
  .id-head p { margin: 4px 0 0; font-size: 0.72rem; color: #fde68a; }
  .id-badge { background: #f59e0b; color: #0f172a; font-weight: 800; text-align: center; padding: 5px; font-size: 0.78rem; letter-spacing: 0.8px; }
  .id-body { padding: 18px 20px; font-size: 0.88rem; color: #0f172a; }
  .id-name { text-align: center; font-size: 1.2rem; font-weight: 800; color: #0f4c3a; margin-bottom: 4px; }
  .id-role { text-align: center; font-size: 0.86rem; color: #475569; font-weight: 600; margin-bottom: 14px; }
  .row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px dashed #e2e8f0; }
  .id-foot { background: #f8fafc; padding: 12px 16px; text-align: center; font-size: 0.74rem; color: #475569; border-top: 1px solid #e2e8f0; }
  .print-btn { margin-top: 18px; background: #0f4c3a; color: #fff; border: none; padding: 10px 22px; border-radius: 8px; font-weight: 700; cursor: pointer; }
  @media print { body { background: #fff; padding: 10px; } .print-btn { display: none; } }
</style>
</head>
<body>
  <div class="id-card">
    <div class="id-head">
      <h2>${esc(s.companyName)}</h2>
      <p>GSTIN: ${esc(s.gstin)} • ${esc(s.address)}</p>
    </div>
    <div class="id-badge">OFFICIAL EMPLOYEE IDENTITY CARD</div>
    <div class="id-body">
      <div class="id-name">${esc(w.name)}</div>
      <div class="id-role">${esc(w.role)}</div>
      <div class="row"><span>Employee ID</span><strong>${esc(w.id)}</strong></div>
      <div class="row"><span>Assigned Team</span><strong>${esc(w.team)}</strong></div>
      <div class="row"><span>Mobile</span><strong>${esc(w.phone || "On Office File")}</strong></div>
      <div class="row"><span>Blood Group</span><strong>${esc(w.blood || "—")}</strong></div>
      <div class="row"><span>Authorized By</span><strong>${esc(s.ceoName)} (CEO)</strong></div>
    </div>
    <div class="id-foot">
      Verify Staff Helpline: <strong>${esc(s.phones[0])}</strong><br/>
      If found, please return to Gandhichhak, Basta, Balasore Office.
    </div>
  </div>
  <button class="print-btn" onclick="window.print()">🖨️ Print / Save ID Card PDF</button>
</body>
</html>`);
  win.document.close();
}

// 2. ATTENDANCE REPORT (DATE-WISE & CUMULATIVE WORKER SUMMARY + CSV EXPORT)
function renderAdminAttendance() {
  const dailyEl = document.getElementById("adminAttendanceDaily");
  const summaryEl = document.getElementById("adminAttendanceSummary");
  const datePicker = document.getElementById("adminAttDate");
  if (!dailyEl || !summaryEl) return;

  if (datePicker && !datePicker.value) datePicker.value = getTodayISO();
  const selDate = datePicker ? datePicker.value : getTodayISO();
  const workers = getStore(KEYS.WORKERS, DEFAULT_WORKERS);
  const allAtt = getStore(KEYS.ATTENDANCE, {});
  const dayData = allAtt[selDate] || {};

  let pDay = 0, aDay = 0, hDay = 0;
  workers.forEach(w => {
    const st = dayData[w.id]?.status;
    if (st === "P") pDay++;
    else if (st === "A") aDay++;
    else if (st === "H") hDay++;
  });

  dailyEl.innerHTML = `
    <div class="summary-strip" style="margin-bottom:14px;">
      <div class="summary-box"><strong>${pDay}</strong><small>Present (${esc(selDate)})</small></div>
      <div class="summary-box"><strong style="color:#dc2626;">${aDay}</strong><small>Absent</small></div>
      <div class="summary-box"><strong style="color:#d97706;">${hDay}</strong><small>Half-Day</small></div>
    </div>
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Emp ID & Worker</th><th>Team / Role</th><th>Status (${esc(selDate)})</th><th>Site / Remark</th><th>Time</th></tr></thead>
        <tbody>
          ${workers.map(w => {
            const r = dayData[w.id] || {};
            const stLabel = r.status === "P" ? "✅ Present" : r.status === "A" ? "❌ Absent" : r.status === "H" ? "🌓 Half-Day" : "— Not Marked";
            return `
              <tr>
                <td><strong>${esc(w.name)}</strong> <small style="color:var(--muted);">(${esc(w.id)})</small></td>
                <td>${esc(w.team)} • <small>${esc(w.role)}</small></td>
                <td><strong>${stLabel}</strong></td>
                <td>${esc(r.site || "—")}</td>
                <td><small>${esc(r.markedAt || "—")}</small></td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>`;

  // Cumulative worker-wise summary across all recorded dates
  const dates = Object.keys(allAtt).sort();
  summaryEl.innerHTML = `
    <p style="font-size:0.84rem;color:var(--muted);margin-bottom:8px;">Total Recorded Duty Days: <strong>${dates.length}</strong> ${dates.length ? `(${esc(dates[0])} to ${esc(dates[dates.length - 1])})` : ""}</p>
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Emp ID</th><th>Worker Name</th><th>Team</th><th>Total Present</th><th>Total Half-Day</th><th>Total Absent</th></tr></thead>
        <tbody>
          ${workers.map(w => {
            let tp = 0, th = 0, ta = 0;
            dates.forEach(d => {
              const st = allAtt[d]?.[w.id]?.status;
              if (st === "P") tp++;
              else if (st === "H") th++;
              else if (st === "A") ta++;
            });
            return `
              <tr>
                <td>${esc(w.id)}</td>
                <td><strong>${esc(w.name)}</strong></td>
                <td>${esc(w.team)}</td>
                <td style="color:#15803d;font-weight:700;">${tp}</td>
                <td style="color:#d97706;font-weight:700;">${th}</td>
                <td style="color:#dc2626;font-weight:700;">${ta}</td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>`;
}

function exportAttendanceCSV() {
  const workers = getStore(KEYS.WORKERS, DEFAULT_WORKERS);
  const allAtt = getStore(KEYS.ATTENDANCE, {});
  const dates = Object.keys(allAtt).sort();
  if (!dates.length) {
    alert("No attendance records saved yet.");
    return;
  }
  const rows = [["Date", "Emp ID", "Worker Name", "Role", "Team", "Status", "Site / Remark", "Marked Time"]];
  dates.forEach(d => {
    workers.forEach(w => {
      const r = allAtt[d]?.[w.id];
      if (r && r.status) {
        rows.push([d, w.id, w.name, w.role, w.team, r.status, r.site || "", r.markedAt || ""]);
      }
    });
  });
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "amarnath-solar-attendance-" + getTodayISO() + ".csv";
  a.click();
}

// 3. CUSTOMER STATUS TRACKER ADMIN
function renderAdminTrackers() {
  const el = document.getElementById("adminTrackersList");
  if (!el) return;
  const list = getStore(KEYS.TRACKERS, DEFAULT_TRACKERS);
  if (!list.length) {
    el.innerHTML = `<p style="color:var(--muted);">No customer tracking records yet.</p>`;
    return;
  }
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>App ID & Customer</th><th>DISCOM / Capacity</th><th>Current Stage (1–5)</th><th>Office Note</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map(r => `
            <tr>
              <td><strong>${esc(r.appId)}</strong><br/>${esc(r.name)}<br/><small>${esc(r.phone)}</small></td>
              <td>${esc(r.discom)}<br/><small>${esc(r.capacity)}</small></td>
              <td>
                <select onchange="updateTrackerStage(${r.id}, this.value)" style="padding:6px;border-radius:6px;border:1px solid var(--border);font-size:0.8rem;">
                  ${ADMIN_TRACKER_STAGES.map((lbl, idx) => `<option value="${idx + 1}" ${Number(r.stage) === idx + 1 ? "selected" : ""}>${esc(lbl)}</option>`).join("")}
                </select>
              </td>
              <td>
                <input type="text" value="${esc(r.note || "")}" onchange="updateTrackerNote(${r.id}, this.value)" style="width:100%;min-width:160px;padding:6px;border:1px solid var(--border);border-radius:6px;font-size:0.8rem;" />
              </td>
              <td><button class="btn btn-sm btn-danger" onclick="deleteTrackerRecord(${r.id})">Delete</button></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function updateTrackerStage(id, stage) {
  const list = getStore(KEYS.TRACKERS, DEFAULT_TRACKERS).map(r =>
    r.id === id ? { ...r, stage: Number(stage), updated: new Date().toLocaleDateString("en-IN") } : r
  );
  setStore(KEYS.TRACKERS, list);
}

function updateTrackerNote(id, note) {
  const list = getStore(KEYS.TRACKERS, DEFAULT_TRACKERS).map(r =>
    r.id === id ? { ...r, note: note.trim(), updated: new Date().toLocaleDateString("en-IN") } : r
  );
  setStore(KEYS.TRACKERS, list);
}

function deleteTrackerRecord(id) {
  if (!confirm("Delete this customer status tracker entry?")) return;
  const list = getStore(KEYS.TRACKERS, DEFAULT_TRACKERS).filter(r => r.id !== id);
  setStore(KEYS.TRACKERS, list);
  renderAdminTrackers();
}

// 4. CUSTOMER SERVICE TICKETS ADMIN
function renderAdminTickets() {
  const el = document.getElementById("adminTicketsList");
  if (!el) return;
  const list = getStore(KEYS.TICKETS, []);
  const teams = getStore(KEYS.TEAMS, DEFAULT_TEAMS);
  const teamOpts = ["Unassigned", "Survey Team", ...teams.map(t => t.name)];

  if (!list.length) {
    el.innerHTML = `<p style="color:var(--muted);">No customer service/maintenance tickets raised yet.</p>`;
    return;
  }

  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Ticket & Date</th><th>Customer & District</th><th>Issue & Details</th><th>Assigned Team</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map(t => `
            <tr>
              <td><strong>${esc(t.ticketId)}</strong><br/><small>${esc(t.date)}</small></td>
              <td><strong>${esc(t.name)}</strong><br/>${esc(t.phone)}<br/><small>${esc(t.district)} (${esc(t.capacity)})</small></td>
              <td><span class="proj-tag">${esc(t.issueType)}</span><br/><small>${esc(t.details)}</small></td>
              <td>
                <select onchange="updateTicketField(${t.id}, 'assignedTeam', this.value)" style="padding:5px;border-radius:6px;border:1px solid var(--border);font-size:0.78rem;">
                  ${teamOpts.map(tm => `<option value="${esc(tm)}" ${t.assignedTeam === tm ? "selected" : ""}>${esc(tm)}</option>`).join("")}
                </select>
              </td>
              <td>
                <select onchange="updateTicketField(${t.id}, 'status', this.value)" style="padding:5px;border-radius:6px;border:1px solid var(--border);font-size:0.78rem;">
                  ${["Open", "In Progress", "Resolved"].map(st => `<option value="${st}" ${t.status === st ? "selected" : ""}>${st}</option>`).join("")}
                </select>
              </td>
              <td>
                <a class="btn btn-sm btn-wa" href="https://wa.me/${cleanPhoneForWA(t.phone)}" target="_blank" rel="noopener">WA</a>
                <button class="btn btn-sm btn-danger" onclick="deleteTicketRecord(${t.id})">Del</button>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function updateTicketField(id, field, val) {
  const list = getStore(KEYS.TICKETS, []).map(t => t.id === id ? { ...t, [field]: val } : t);
  setStore(KEYS.TICKETS, list);
}

function deleteTicketRecord(id) {
  if (!confirm("Delete this service ticket?")) return;
  setStore(KEYS.TICKETS, getStore(KEYS.TICKETS, []).filter(t => t.id !== id));
  renderAdminTickets();
}

// 5. REFER & EARN LEADS ADMIN
function renderAdminReferrals() {
  const el = document.getElementById("adminReferralsList");
  if (!el) return;
  const list = getStore(KEYS.REFERRALS, []);
  if (!list.length) {
    el.innerHTML = `<p style="color:var(--muted);">No Refer & Earn submissions yet.</p>`;
    return;
  }
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Date</th><th>Referrer</th><th>Referred Customer</th><th>Reward</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          ${list.map(r => `
            <tr>
              <td><small>${esc(r.date)}</small></td>
              <td><strong>${esc(r.referrerName)}</strong><br/><small>${esc(r.referrerPhone)}</small></td>
              <td><strong>${esc(r.friendName)}</strong><br/>${esc(r.friendPhone)}<br/><small>${esc(r.district)}</small></td>
              <td><strong>${esc(r.reward)}</strong></td>
              <td>
                <select onchange="updateReferralStatus(${r.id}, this.value)" style="padding:5px;border-radius:6px;border:1px solid var(--border);font-size:0.78rem;">
                  ${["Pending", "Surveyed", "Installed", "Reward Paid"].map(st => `<option value="${st}" ${r.status === st ? "selected" : ""}>${st}</option>`).join("")}
                </select>
              </td>
              <td>
                <a class="btn btn-sm btn-wa" href="https://wa.me/${cleanPhoneForWA(r.friendPhone)}" target="_blank" rel="noopener">WA</a>
                <button class="btn btn-sm btn-danger" onclick="deleteReferralRecord(${r.id})">Del</button>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function updateReferralStatus(id, status) {
  const list = getStore(KEYS.REFERRALS, []).map(r => r.id === id ? { ...r, status } : r);
  setStore(KEYS.REFERRALS, list);
}

function deleteReferralRecord(id) {
  if (!confirm("Delete this referral entry?")) return;
  setStore(KEYS.REFERRALS, getStore(KEYS.REFERRALS, []).filter(r => r.id !== id));
  renderAdminReferrals();
}

// 6. VIDEO GALLERY ADMIN
function renderAdminVideos() {
  const el = document.getElementById("adminVideosList");
  if (!el) return;
  const list = getStore(KEYS.VIDEOS, DEFAULT_VIDEOS);
  if (!list.length) {
    el.innerHTML = `<p style="color:var(--muted);">No videos published yet.</p>`;
    return;
  }
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead><tr><th>Video Title</th><th>Category & Location</th><th>URL</th><th>Action</th></tr></thead>
        <tbody>
          ${list.map(v => `
            <tr>
              <td><strong>${esc(v.title)}</strong></td>
              <td>${esc(v.category)} • <small>${esc(v.location)}</small></td>
              <td><a href="${esc(v.url)}" target="_blank" rel="noopener" style="color:var(--primary);font-size:0.8rem;">Open Link ↗</a></td>
              <td><button class="btn btn-sm btn-danger" onclick="deleteVideoRecord(${v.id})">Delete</button></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`;
}

function deleteVideoRecord(id) {
  if (!confirm("Remove this video from the gallery?")) return;
  setStore(KEYS.VIDEOS, getStore(KEYS.VIDEOS, DEFAULT_VIDEOS).filter(v => v.id !== id));
  renderAdminVideos();
}

// 7. EXTENDED v7 SETTINGS (ATTENDANT CREDS, REFERRAL REWARD, AMC, MAP, QUOTE TERMS)
function loadV7SettingsFields() {
  const s = getSettings();
  const creds = getAttendantCreds();
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
  setVal("setAttUser", creds.user);
  setVal("setAttPass", "");
  setVal("setReferralReward", s.referralReward || "₹2,500");
  setVal("setMapQuery", s.mapQuery || s.address);
  setVal("setMapDirUrl", s.mapDirectionsUrl || "");
  setVal("setAmcBasic", s.amcPlans.basic || 2499);
  setVal("setAmcStandard", s.amcPlans.standard || 4499);
  setVal("setAmcPremium", s.amcPlans.premium || 7999);
  setVal("setQuoteTerms", s.quoteTerms || DEFAULT_SETTINGS.quoteTerms);
}

// Override Backup Export & Import to include ALL v7 keys
window.exportAllData = function () {
  const payload = {
    exportedAt: new Date().toISOString(),
    version: "v7",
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
    referrals: getStore(KEYS.REFERRALS, [])
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "amarnath-solar-v7-backup.json";
  a.click();
};

window.importBackupJSON = function (input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data.settings) setStore(KEYS.SETTINGS, data.settings);
      if (data.attendantCreds) setStore(KEYS.ATTENDANT_CREDS, data.attendantCreds);
      if (data.surveys) setStore(KEYS.SURVEYS, data.surveys);
      if (data.leads) setStore(KEYS.LEADS, data.leads);
      if (data.careers) setStore(KEYS.CAREERS, data.careers);
      if (data.staffRequests) setStore(KEYS.STAFF_REQUESTS, data.staffRequests);
      if (data.projects) setStore(KEYS.PROJECTS, data.projects);
      if (data.gallery) setStore(KEYS.GALLERY, data.gallery);
      if (data.videos) setStore(KEYS.VIDEOS, data.videos);
      if (data.hrNotices) setStore(KEYS.HR_NOTICES, data.hrNotices);
      if (data.stars) setStore(KEYS.STARS, data.stars);
      if (data.teams) setStore(KEYS.TEAMS, data.teams);
      if (data.updates) setStore(KEYS.UPDATES, data.updates);
      if (data.testimonials) setStore(KEYS.TESTIMONIALS, data.testimonials);
      if (data.workers) setStore(KEYS.WORKERS, data.workers);
      if (data.attendance) setStore(KEYS.ATTENDANCE, data.attendance);
      if (data.trackers) setStore(KEYS.TRACKERS, data.trackers);
      if (data.tickets) setStore(KEYS.TICKETS, data.tickets);
      if (data.referrals) setStore(KEYS.REFERRALS, data.referrals);
      if (typeof refreshAdminDashboard === "function") refreshAdminDashboard();
      refreshAdminV7();
      if (typeof renderSharedLayout === "function") renderSharedLayout();
      alert("Full v7 Backup restored successfully!");
    } catch {
      alert("Invalid backup JSON file.");
    }
  };
  reader.readAsText(file);
};

// FORM BINDINGS ON DOM READY
document.addEventListener("DOMContentLoaded", () => {
  // Single Worker Add
  document.getElementById("addWorkerForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.WORKERS, DEFAULT_WORKERS);
    const idVal = document.getElementById("wrkId").value.trim() || ("AS-W" + String(list.length + 101));
    list.push({
      id: idVal,
      name: document.getElementById("wrkName").value.trim(),
      role: document.getElementById("wrkRole").value.trim(),
      team: document.getElementById("wrkTeam").value.trim(),
      phone: document.getElementById("wrkPhone").value.trim(),
      blood: document.getElementById("wrkBlood").value.trim() || "—"
    });
    setStore(KEYS.WORKERS, list);
    e.target.reset();
    renderAdminWorkers();
    renderAdminAttendance();
    alert("Worker added to Master List! Now visible in Attendant Portal.");
  });

  // Bulk Worker Add (One per line: Name, Role, Team, Phone)
  document.getElementById("bulkWorkerForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const raw = document.getElementById("bulkWorkersText").value.trim();
    if (!raw) return;
    const list = getStore(KEYS.WORKERS, DEFAULT_WORKERS);
    let added = 0;
    raw.split(/\r?\n/).forEach(line => {
      const parts = line.split(",").map(x => x.trim());
      if (parts[0]) {
        list.push({
          id: "AS-W" + String(list.length + 1).padStart(3, "0"),
          name: parts[0],
          role: parts[1] || "Helper Technician",
          team: parts[2] || "Field Team #01",
          phone: parts[3] || "",
          blood: parts[4] || "—"
        });
        added++;
      }
    });
    setStore(KEYS.WORKERS, list);
    e.target.reset();
    renderAdminWorkers();
    renderAdminAttendance();
    alert(`${added} workers added to Master List!`);
  });

  // Add Customer Tracker
  document.getElementById("addTrackerForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.TRACKERS, DEFAULT_TRACKERS);
    list.unshift({
      id: Date.now(),
      appId: document.getElementById("trkAppId").value.trim(),
      name: document.getElementById("trkName").value.trim(),
      phone: document.getElementById("trkPhone").value.trim(),
      discom: document.getElementById("trkDiscom").value,
      capacity: document.getElementById("trkCap").value.trim(),
      stage: Number(document.getElementById("trkStage").value || 1),
      updated: new Date().toLocaleDateString("en-IN"),
      note: document.getElementById("trkNote").value.trim()
    });
    setStore(KEYS.TRACKERS, list);
    e.target.reset();
    renderAdminTrackers();
    alert("Customer Status Tracker record added!");
  });

  // Add Video Gallery Item
  document.getElementById("addVideoForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.VIDEOS, DEFAULT_VIDEOS);
    list.unshift({
      id: Date.now(),
      title: document.getElementById("vidTitle").value.trim(),
      category: document.getElementById("vidCat").value,
      location: document.getElementById("vidLoc").value.trim(),
      url: document.getElementById("vidUrl").value.trim(),
      desc: document.getElementById("vidDesc").value.trim()
    });
    setStore(KEYS.VIDEOS, list);
    e.target.reset();
    renderAdminVideos();
    alert("Video published to Gallery & Videos!");
  });

  // Save v7 Extended Settings (Attendant Creds, Referral, AMC, Map, Quote Terms)
  document.getElementById("v7SettingsForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const prev = getSettings();
    setStore(KEYS.SETTINGS, {
      ...prev,
      referralReward: document.getElementById("setReferralReward").value.trim() || "₹2,500",
      mapQuery: document.getElementById("setMapQuery").value.trim() || prev.address,
      mapDirectionsUrl: document.getElementById("setMapDirUrl").value.trim(),
      amcPlans: {
        basic: Number(document.getElementById("setAmcBasic").value) || 2499,
        standard: Number(document.getElementById("setAmcStandard").value) || 4499,
        premium: Number(document.getElementById("setAmcPremium").value) || 7999
      },
      quoteTerms: document.getElementById("setQuoteTerms").value.trim() || DEFAULT_SETTINGS.quoteTerms
    });

    const curCreds = getAttendantCreds();
    const newAttUser = document.getElementById("setAttUser").value.trim() || curCreds.user;
    const newAttPass = document.getElementById("setAttPass").value.trim();
    setStore(KEYS.ATTENDANT_CREDS, {
      user: newAttUser,
      pass: newAttPass || curCreds.pass
    });
    document.getElementById("setAttPass").value = "";
    alert("Attendant Portal credentials, AMC plans, Referral reward, Map & Quotation terms updated!");
  });

  // Hook into initial load
  refreshAdminV7();
});

window.refreshAdminV7 = refreshAdminV7;
window.deleteWorkerMaster = deleteWorkerMaster;
window.printWorkerIdCard = printWorkerIdCard;
window.renderAdminAttendance = renderAdminAttendance;
window.exportAttendanceCSV = exportAttendanceCSV;
window.updateTrackerStage = updateTrackerStage;
window.updateTrackerNote = updateTrackerNote;
window.deleteTrackerRecord = deleteTrackerRecord;
window.updateTicketField = updateTicketField;
window.deleteTicketRecord = deleteTicketRecord;
window.updateReferralStatus = updateReferralStatus;
window.deleteReferralRecord = deleteReferralRecord;
window.deleteVideoRecord = deleteVideoRecord;
