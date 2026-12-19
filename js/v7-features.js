// ================= v7 PUBLIC FEATURES: QUOTATION PDF, TRACKER, ATTENDANT PORTAL, VIDEOS, REFER, CHECKLIST, AMC & TICKETS =================

// 1. BRANDED OFFICIAL PDF QUOTATION / ESTIMATE SLIP GENERATOR
function generateOfficialQuotation(e) {
  if (e) e.preventDefault();
  const s = getSettings();
  const custName = (document.getElementById("qCustName")?.value || "").trim() || "Valued Customer";
  const custPhone = (document.getElementById("qCustPhone")?.value || "").trim() || "Not Provided";
  const custDist = (document.getElementById("qCustDist")?.value || "").trim() || "Odisha";
  const discom = document.getElementById("qCustDiscom")?.value || "TPNODL";
  const kw = Number(document.getElementById("qSystemKw")?.value || 3);

  const base1 = Number(s.prices[1] || 75000);
  const base2 = Number(s.prices[2] || 140000);
  const base3 = Number(s.prices[3] || 195000);
  const base5 = Number(s.prices[5] || 300000);
  let gross = 0;
  if (kw === 1) gross = base1;
  else if (kw === 2) gross = base2;
  else if (kw === 3) gross = base3;
  else if (kw === 5) gross = base5;
  else gross = kw * Math.round(base5 / 5);

  const subsidy = kw === 1 ? 30000 : kw === 2 ? 60000 : 78000;
  const net = Math.max(gross - subsidy, 0);
  const monthlyUnits = Math.round(kw * 125);
  const monthlySavings = Math.round(monthlyUnits * 6.5);
  const emiRate = 7.5 / 12 / 100;
  const emiMonths = 84;
  const estEmi = Math.round((net * emiRate * Math.pow(1 + emiRate, emiMonths)) / (Math.pow(1 + emiRate, emiMonths) - 1));
  const quoteId = "ASQ-" + new Date().getFullYear() + "-" + String(Math.floor(1000 + Math.random() * 9000));
  const todayStr = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

  const win = window.open("", "_blank", "width=860,height=920");
  if (!win) {
    alert("Please allow pop-ups in your browser to view & download the Official PDF Quotation.");
    return;
  }
  win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Official Solar Quotation ${esc(quoteId)} — ${esc(s.companyName)}</title>
<style>
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 0; padding: 24px; background: #f8fafc; }
  .sheet { max-width: 780px; margin: 0 auto; background: #fff; border: 1px solid #cbd5e1; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.08); }
  .head { background: #0f4c3a; color: #fff; padding: 22px 26px; display: flex; justify-content: space-between; align-items: center; gap: 16px; }
  .head h1 { margin: 0; font-size: 1.45rem; letter-spacing: 0.3px; }
  .head p { margin: 4px 0 0; font-size: 0.84rem; color: #fde68a; }
  .body { padding: 24px 26px; }
  .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; background: #f8fafc; padding: 14px 16px; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 0.88rem; }
  table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 0.92rem; }
  th, td { padding: 11px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }
  th { background: #f1f5f9; color: #0f4c3a; font-weight: 700; }
  .highlight-row td { background: #ecfdf5; font-weight: 800; color: #0f4c3a; font-size: 1.02rem; }
  .sub-row td { color: #15803d; font-weight: 700; }
  .terms { background: #fffbeb; border: 1px solid #fde68a; border-radius: 8px; padding: 12px 14px; font-size: 0.83rem; color: #78350f; margin-top: 16px; }
  .foot { margin-top: 22px; display: flex; justify-content: space-between; align-items: flex-end; font-size: 0.82rem; color: #475569; border-top: 1px dashed #cbd5e1; padding-top: 14px; }
  .print-bar { text-align: center; margin-bottom: 16px; }
  .btn-print { background: #0f4c3a; color: #fff; border: none; padding: 10px 22px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 0.95rem; }
  @media print { body { background: #fff; padding: 0; } .sheet { border: none; box-shadow: none; } .print-bar { display: none; } }
</style>
</head>
<body>
  <div class="print-bar">
    <button class="btn-print" onclick="window.print()">🖨️ Print / Save as PDF</button>
  </div>
  <div class="sheet">
    <div class="head">
      <div>
        <h1>${esc(s.companyName)}</h1>
        <p>GSTIN: ${esc(s.gstin)} • ${esc(s.address)}</p>
        <p style="color:#e2e8f0;">Helplines: ${s.phones.map(esc).join(" | ")}</p>
      </div>
      <div style="text-align:right;">
        <div style="font-size:0.78rem;text-transform:uppercase;color:#fde68a;">Official Solar Estimate</div>
        <div style="font-size:1.1rem;font-weight:800;">${esc(quoteId)}</div>
        <div style="font-size:0.8rem;">Date: ${esc(todayStr)}</div>
      </div>
    </div>
    <div class="body">
      <div class="meta-grid">
        <div>
          <strong>Prepared For:</strong> ${esc(custName)}<br/>
          <strong>Mobile:</strong> ${esc(custPhone)}<br/>
          <strong>Location:</strong> ${esc(custDist)}, Odisha
        </div>
        <div>
          <strong>DISCOM Circle:</strong> ${esc(discom)}<br/>
          <strong>Proposed Capacity:</strong> ${kw} kW On-Grid Rooftop Solar<br/>
          <strong>Quotation Validity:</strong> 15 Days from Issue Date
        </div>
      </div>

      <table>
        <thead>
          <tr><th>Description</th><th style="text-align:right;">Estimated Amount / Value</th></tr>
        </thead>
        <tbody>
          <tr><td>Turnkey ${kw} kW Rooftop Solar EPC Package (Gross Cost)</td><td style="text-align:right;">${formatINR(gross)}</td></tr>
          <tr class="sub-row"><td>Less: PM Surya Ghar Muft Bijli Yojana DBT Subsidy</td><td style="text-align:right;">- ${formatINR(subsidy)}</td></tr>
          <tr class="highlight-row"><td>Net Effective Customer Cost (After Subsidy)</td><td style="text-align:right;">${formatINR(net)}</td></tr>
          <tr><td>Estimated Monthly Solar Generation</td><td style="text-align:right;">~${monthlyUnits} Units / Month</td></tr>
          <tr><td>Estimated Monthly Electricity Bill Savings</td><td style="text-align:right;">~${formatINR(monthlySavings)} / Month</td></tr>
          <tr><td>Indicative Bank Solar Loan EMI (7 Yrs @ ~7.5% p.a.)</td><td style="text-align:right;">~${formatINR(estEmi)} / Month</td></tr>
        </tbody>
      </table>

      <div class="terms">
        <strong>Scope & Terms:</strong> ${esc(s.quoteTerms)}
        <br/><small>Note: This is an indicative computer-generated estimate. Final price is confirmed after our Survey Team completes physical rooftop & shadow inspection.</small>
      </div>

      <div class="foot">
        <div>
          <strong>${esc(s.companyName)}</strong><br/>
          CEO: ${esc(s.ceoName)}<br/>
          Email: ${esc(s.email)}
        </div>
        <div style="text-align:right;">
          <strong>Authorized Signatory</strong><br/>
          Gandhichhak, Basta, Balasore, Odisha
        </div>
      </div>
    </div>
  </div>
</body>
</html>`);
  win.document.close();
}

// 2. CUSTOMER INSTALLATION & SUBSIDY STATUS TRACKER
const TRACKER_STAGES = [
  "Site Survey Completed",
  "DISCOM Feasibility Approved",
  "Rooftop Installation Done",
  "Bi-Directional Net Meter Installed",
  "PM Surya Ghar Subsidy Credited"
];

function lookupProjectStatus(e) {
  if (e) e.preventDefault();
  const inputEl = document.getElementById("trackerQueryInput");
  const outEl = document.getElementById("trackerResultBox");
  if (!inputEl || !outEl) return;

  const q = inputEl.value.trim().toLowerCase();
  if (!q) {
    outEl.innerHTML = `<div class="card" style="text-align:center;color:var(--muted);">Please enter your Application ID (e.g., <strong>AS-2026-101</strong>) or registered Mobile Number.</div>`;
    return;
  }

  const records = getStore(KEYS.TRACKERS, DEFAULT_TRACKERS);
  const found = records.find(r =>
    (r.appId || "").toLowerCase() === q ||
    (r.phone || "").replace(/\D/g, "").endsWith(q.replace(/\D/g, "")) && q.replace(/\D/g, "").length >= 6
  );

  if (!found) {
    const s = getSettings();
    outEl.innerHTML = `
      <div class="card" style="border-left:4px solid var(--danger);">
        <strong style="color:var(--danger);">No matching application found for "${esc(inputEl.value.trim())}".</strong>
        <p style="font-size:0.88rem;color:var(--muted);margin-top:6px;">Check your Application ID (example: <strong>AS-2026-101</strong>) or call our Basta office helpline at <a href="tel:${esc(s.phones[0])}" style="color:var(--primary);font-weight:700;">${esc(s.phones[0])}</a>.</p>
      </div>`;
    return;
  }

  const stageNum = Math.min(Math.max(Number(found.stage || 1), 1), 5);
  outEl.innerHTML = `
    <div class="card featured">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <div>
          <span class="proj-tag">${esc(found.appId)}</span>
          <h3 style="color:var(--primary);margin:4px 0 2px;">${esc(found.name)}</h3>
          <small style="color:var(--muted);">${esc(found.capacity)} • DISCOM: <strong>${esc(found.discom)}</strong> • Updated: ${esc(found.updated || "Recent")}</small>
        </div>
        <div style="text-align:right;">
          <span class="badge-status ${stageNum === 5 ? "badge-done" : "badge-new"}">Stage ${stageNum} / 5</span>
        </div>
      </div>
      <div class="tracker-steps">
        ${TRACKER_STAGES.map((label, idx) => {
          const stepNo = idx + 1;
          const cls = stepNo < stageNum ? "done" : stepNo === stageNum ? "current" : "";
          return `
            <div class="tracker-step ${cls}">
              <div class="tracker-dot">${stepNo <= stageNum ? "✓" : stepNo}</div>
              <span>${esc(label)}</span>
            </div>`;
        }).join("")}
      </div>
      <div style="margin-top:16px;padding:12px 14px;background:var(--bg-alt);border-radius:8px;font-size:0.88rem;">
        <strong>Latest Office Update:</strong> ${esc(found.note || "Your application is progressing smoothly.")}
      </div>
    </div>`;
}

// 3. DEDICATED ATTENDANT PORTAL (SEPARATE ID/PASS — DIGITAL ATTENDANCE ONLY)
function isAttendantLoggedIn() {
  return sessionStorage.getItem("amarnath_attendant_auth_v7") === "1";
}

function initAttendantPortal() {
  const loginForm = document.getElementById("attendantLoginForm");
  if (!loginForm) return;

  const loginView = document.getElementById("attendantLoginView");
  const dashView = document.getElementById("attendantDashView");
  const dateInput = document.getElementById("attDateInput");
  if (dateInput && !dateInput.value) dateInput.value = getTodayISO();

  function syncView() {
    if (isAttendantLoggedIn()) {
      loginView.style.display = "none";
      dashView.style.display = "block";
      renderAttendantWorkerList();
    } else {
      loginView.style.display = "block";
      dashView.style.display = "none";
    }
  }

  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const u = document.getElementById("attUser").value.trim();
    const p = document.getElementById("attPass").value.trim();
    const creds = getAttendantCreds();
    const errEl = document.getElementById("attLoginError");

    if (u === creds.user && p === creds.pass) {
      sessionStorage.setItem("amarnath_attendant_auth_v7", "1");
      if (errEl) errEl.style.display = "none";
      syncView();
    } else if (errEl) {
      errEl.textContent = "Invalid Attendant ID or Password. Contact Admin Office.";
      errEl.style.display = "block";
    }
  });

  syncView();
}

function attendantLogout() {
  sessionStorage.removeItem("amarnath_attendant_auth_v7");
  const loginView = document.getElementById("attendantLoginView");
  const dashView = document.getElementById("attendantDashView");
  if (loginView) loginView.style.display = "block";
  if (dashView) dashView.style.display = "none";
}

let pendingAttendanceDraft = {};

function renderAttendantWorkerList() {
  const listEl = document.getElementById("attWorkerList");
  const dateInput = document.getElementById("attDateInput");
  const teamFilter = document.getElementById("attTeamFilter");
  const searchInput = document.getElementById("attWorkerSearch");
  if (!listEl || !dateInput) return;

  const dateKey = dateInput.value || getTodayISO();
  const workers = getStore(KEYS.WORKERS, DEFAULT_WORKERS);
  const allAttendance = getStore(KEYS.ATTENDANCE, {});
  const savedForDate = allAttendance[dateKey] || {};

  // Populate team filter dynamically once
  if (teamFilter && teamFilter.options.length <= 1) {
    const uniqueTeams = [...new Set(workers.map(w => w.team).filter(Boolean))];
    uniqueTeams.forEach(tm => {
      const opt = document.createElement("option");
      opt.value = tm;
      opt.textContent = tm;
      teamFilter.appendChild(opt);
    });
  }

  // Initialize draft for date if needed
  if (!pendingAttendanceDraft[dateKey]) {
    pendingAttendanceDraft[dateKey] = JSON.parse(JSON.stringify(savedForDate));
  }
  const dayMap = pendingAttendanceDraft[dateKey];

  const selTeam = teamFilter ? teamFilter.value : "All";
  const q = (searchInput ? searchInput.value : "").trim().toLowerCase();

  const filtered = workers.filter(w => {
    const teamOk = selTeam === "All" || w.team === selTeam;
    const qOk = !q || `${w.id} ${w.name} ${w.role} ${w.team}`.toLowerCase().includes(q);
    return teamOk && qOk;
  });

  // Update summary counters across all workers for this date
  let pCount = 0, aCount = 0, hCount = 0;
  workers.forEach(w => {
    const st = dayMap[w.id]?.status;
    if (st === "P") pCount++;
    else if (st === "A") aCount++;
    else if (st === "H") hCount++;
  });
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt("attSumTotal", workers.length);
  setTxt("attSumP", pCount);
  setTxt("attSumA", aCount);
  setTxt("attSumH", hCount);

  if (!filtered.length) {
    listEl.innerHTML = `<p style="text-align:center;color:var(--muted);padding:20px;">No workers found. Admin can add worker names in the Admin Panel.</p>`;
    return;
  }

  listEl.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="data-table">
        <thead>
          <tr><th>Emp ID & Name</th><th>Team / Role</th><th>Mark Attendance (${esc(dateKey)})</th><th>Site / Remark</th></tr>
        </thead>
        <tbody>
          ${filtered.map(w => {
            const rec = dayMap[w.id] || { status: "", site: "" };
            return `
              <tr>
                <td><strong>${esc(w.name)}</strong><br/><small style="color:var(--muted);">${esc(w.id)}</small></td>
                <td><span class="proj-tag" style="margin-bottom:2px;">${esc(w.team)}</span><br/><small>${esc(w.role)}</small></td>
                <td>
                  <div class="att-btn-group">
                    <button type="button" class="att-pill ${rec.status === "P" ? "att-p-active" : ""}" onclick="setWorkerAtt('${esc(dateKey)}','${esc(w.id)}','P')">P (Present)</button>
                    <button type="button" class="att-pill ${rec.status === "A" ? "att-a-active" : ""}" onclick="setWorkerAtt('${esc(dateKey)}','${esc(w.id)}','A')">A (Absent)</button>
                    <button type="button" class="att-pill ${rec.status === "H" ? "att-h-active" : ""}" onclick="setWorkerAtt('${esc(dateKey)}','${esc(w.id)}','H')">H (Half)</button>
                  </div>
                </td>
                <td>
                  <input type="text" class="att-site-input" value="${esc(rec.site || "")}" placeholder="Site / Note" onchange="setWorkerAttSite('${esc(dateKey)}','${esc(w.id)}', this.value)" />
                </td>
              </tr>`;
          }).join("")}
        </tbody>
      </table>
    </div>`;
}

function setWorkerAtt(dateKey, workerId, status) {
  if (!pendingAttendanceDraft[dateKey]) pendingAttendanceDraft[dateKey] = {};
  const existing = pendingAttendanceDraft[dateKey][workerId] || { site: "" };
  pendingAttendanceDraft[dateKey][workerId] = {
    ...existing,
    status,
    markedAt: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
  };
  renderAttendantWorkerList();
}

function setWorkerAttSite(dateKey, workerId, site) {
  if (!pendingAttendanceDraft[dateKey]) pendingAttendanceDraft[dateKey] = {};
  const existing = pendingAttendanceDraft[dateKey][workerId] || { status: "P" };
  pendingAttendanceDraft[dateKey][workerId] = { ...existing, site: site.trim() };
}

function markAllFilteredPresent() {
  const dateKey = document.getElementById("attDateInput")?.value || getTodayISO();
  const teamFilter = document.getElementById("attTeamFilter")?.value || "All";
  const workers = getStore(KEYS.WORKERS, DEFAULT_WORKERS);
  if (!pendingAttendanceDraft[dateKey]) pendingAttendanceDraft[dateKey] = {};
  const nowTime = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  workers.forEach(w => {
    if (teamFilter === "All" || w.team === teamFilter) {
      const existing = pendingAttendanceDraft[dateKey][w.id] || { site: "" };
      pendingAttendanceDraft[dateKey][w.id] = { ...existing, status: "P", markedAt: nowTime };
    }
  });
  renderAttendantWorkerList();
}

function saveDailyAttendance() {
  const dateKey = document.getElementById("attDateInput")?.value || getTodayISO();
  const allAttendance = getStore(KEYS.ATTENDANCE, {});
  allAttendance[dateKey] = pendingAttendanceDraft[dateKey] || {};
  setStore(KEYS.ATTENDANCE, allAttendance);

  const msgEl = document.getElementById("attSaveConfirm");
  if (msgEl) {
    msgEl.style.display = "block";
    msgEl.innerHTML = `✅ Attendance for <strong>${esc(dateKey)}</strong> saved successfully! All records are now visible in the Corporate Admin Panel.`;
    setTimeout(() => { msgEl.style.display = "none"; }, 5000);
  }
}

// 4. VIDEO GALLERY / SITE REELS EMBEDDER
function toYouTubeEmbedUrl(url) {
  if (!url) return "";
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtu.be")) {
      return "https://www.youtube.com/embed/" + u.pathname.replace("/", "");
    }
    if (u.pathname.startsWith("/shorts/")) {
      return "https://www.youtube.com/embed/" + u.pathname.replace("/shorts/", "").split("/")[0];
    }
    if (u.searchParams.get("v")) {
      return "https://www.youtube.com/embed/" + u.searchParams.get("v");
    }
    if (u.pathname.startsWith("/embed/")) return url;
  } catch {}
  return "";
}

function renderVideoGallery() {
  const grid = document.getElementById("videoGalleryGrid");
  if (!grid) return;
  const videos = getStore(KEYS.VIDEOS, DEFAULT_VIDEOS);
  if (!videos.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);">No videos published yet. Add YouTube or Site Reel links from the Admin Panel.</p>`;
    return;
  }
  grid.innerHTML = videos.map(v => {
    const embed = toYouTubeEmbedUrl(v.url);
    return `
      <div class="card" style="padding:14px;">
        <div class="video-embed-wrap">
          ${embed
            ? `<iframe src="${esc(embed)}" title="${esc(v.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`
            : `<a href="${esc(v.url)}" target="_blank" rel="noopener" class="btn btn-accent">▶ Watch External Video</a>`
          }
        </div>
        <div style="margin-top:12px;">
          <span class="proj-tag">${esc(v.category || "Site Video")}</span>
          <h3 style="font-size:1rem;color:var(--primary);margin:4px 0;">${esc(v.title)}</h3>
          <small style="color:var(--muted);display:block;margin-bottom:4px;">📍 ${esc(v.location || "Odisha")}</small>
          <p style="font-size:0.86rem;color:var(--muted);">${esc(v.desc)}</p>
        </div>
      </div>`;
  }).join("");
}

// 5. PM SURYA GHAR INTERACTIVE DOCUMENT CHECKLIST
function updateDocChecklist() {
  const boxes = document.querySelectorAll(".pm-doc-check");
  if (!boxes.length) return;
  let checked = 0;
  boxes.forEach(b => { if (b.checked) checked++; });
  const pct = Math.round((checked / boxes.length) * 100);
  const bar = document.getElementById("docCheckBar");
  const txt = document.getElementById("docCheckText");
  if (bar) bar.style.width = pct + "%";
  if (txt) {
    txt.innerHTML = pct === 100
      ? `🎉 <strong>100% Ready!</strong> All ${boxes.length} documents are ready for instant PM Surya Ghar registration.`
      : `<strong>${checked} of ${boxes.length}</strong> documents checked (${pct}% ready).`;
  }
}

// 6. REFER & EARN CUSTOMER REFERRAL FORM
function initReferralForm() {
  const s = getSettings();
  document.querySelectorAll(".js-referral-reward").forEach(el => { el.textContent = s.referralReward || "₹2,500"; });

  const form = document.getElementById("referralForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const list = getStore(KEYS.REFERRALS, []);
    const item = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-IN"),
      referrerName: document.getElementById("refYourName").value.trim(),
      referrerPhone: document.getElementById("refYourPhone").value.trim(),
      friendName: document.getElementById("refFriendName").value.trim(),
      friendPhone: document.getElementById("refFriendPhone").value.trim(),
      district: document.getElementById("refDistrict").value.trim(),
      reward: s.referralReward || "₹2,500",
      status: "Pending"
    };
    list.unshift(item);
    setStore(KEYS.REFERRALS, list);

    const waNum = cleanPhoneForWA(s.phones[0]);
    const waText = encodeURIComponent(`Hi ${s.companyName}, I am referring ${item.friendName} (${item.friendPhone}, ${item.district}) for Rooftop Solar under Refer & Earn. My Name: ${item.referrerName} (${item.referrerPhone}).`);
    const box = document.getElementById("referralConfirm");
    if (box) {
      box.style.display = "block";
      box.innerHTML = `✅ Referral submitted for <strong>${esc(item.friendName)}</strong>! Once installed, you qualify for <strong>${esc(item.reward)}</strong> bonus. <a href="https://wa.me/${waNum}?text=${waText}" target="_blank" rel="noopener" style="color:var(--primary);font-weight:700;text-decoration:underline;">Notify Basta Office on WhatsApp</a>.`;
    }
    form.reset();
  });
}

// 7. CUSTOMER SERVICE / COMPLAINT TICKET & AMC PLANS
function initServiceAndAmc() {
  const s = getSettings();
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt("amcBasicPrice", formatINR(s.amcPlans.basic || 2499));
  setTxt("amcStandardPrice", formatINR(s.amcPlans.standard || 4499));
  setTxt("amcPremiumPrice", formatINR(s.amcPlans.premium || 7999));

  const form = document.getElementById("serviceTicketForm");
  if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    const tickets = getStore(KEYS.TICKETS, []);
    const ticketId = "TKT-" + new Date().getFullYear() + "-" + String(tickets.length + 101);
    const rec = {
      id: Date.now(),
      ticketId,
      date: new Date().toLocaleDateString("en-IN"),
      name: document.getElementById("tktName").value.trim(),
      phone: document.getElementById("tktPhone").value.trim(),
      district: document.getElementById("tktDistrict").value.trim(),
      capacity: document.getElementById("tktSize").value,
      issueType: document.getElementById("tktIssue").value,
      details: document.getElementById("tktDetails").value.trim(),
      assignedTeam: "Unassigned",
      status: "Open"
    };
    tickets.unshift(rec);
    setStore(KEYS.TICKETS, tickets);

    const waNum = cleanPhoneForWA(s.phones[0]);
    const waText = encodeURIComponent(`Hi ${s.companyName}, Service Ticket ${ticketId} raised by ${rec.name} (${rec.phone}, ${rec.district}) — Issue: ${rec.issueType}. Details: ${rec.details}`);
    const box = document.getElementById("ticketConfirm");
    if (box) {
      box.style.display = "block";
      box.innerHTML = `✅ Service Ticket <strong>${esc(ticketId)}</strong> registered! Our Head of Technician will assign a Field Team shortly. <a href="https://wa.me/${waNum}?text=${waText}" target="_blank" rel="noopener" style="color:var(--primary);font-weight:700;text-decoration:underline;">Send Urgent Alert on WhatsApp</a>.`;
    }
    form.reset();
  });
}

// 8. DYNAMIC GOOGLE MAP & DIRECTIONS BUTTON ON CONTACT PAGE
function hydrateContactMap() {
  const s = getSettings();
  const iframe = document.getElementById("officeMapIframe");
  const dirBtn = document.getElementById("officeDirectionsBtn");
  if (iframe && s.mapQuery) {
    iframe.src = "https://maps.google.com/maps?q=" + encodeURIComponent(s.mapQuery) + "&output=embed";
  }
  if (dirBtn) {
    dirBtn.href = s.mapDirectionsUrl || ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(s.mapQuery || s.address));
  }
}

// HASH ROUTING FOR DIRECT LINKS TO NEW TABS (#attendant, #tracker, #service, #refer, #videos)
function handleV7HashTabs() {
  const hash = window.location.hash;
  if (hash === "#attendant") {
    const btn = document.getElementById("attendantTabBtn");
    if (btn && typeof switchSectionTab === "function") switchSectionTab("emp", "emp-attendant", btn);
  } else if (hash === "#tracker") {
    const btn = document.getElementById("trackerTabBtn");
    if (btn && typeof switchSectionTab === "function") switchSectionTab("proj", "proj-tracker", btn);
  } else if (hash === "#service") {
    const btn = document.getElementById("serviceTabBtn");
    if (btn && typeof switchSectionTab === "function") switchSectionTab("services", "srv-service", btn);
  } else if (hash === "#refer") {
    const btn = document.getElementById("referTabBtn");
    if (btn && typeof switchSectionTab === "function") switchSectionTab("services", "srv-refer", btn);
  } else if (hash === "#videos") {
    const btn = document.getElementById("videosTabBtn");
    if (btn && typeof switchSectionTab === "function") switchSectionTab("gal", "gal-videos", btn);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initAttendantPortal();
  renderVideoGallery();
  updateDocChecklist();
  initReferralForm();
  initServiceAndAmc();
  hydrateContactMap();
  handleV7HashTabs();
  if (typeof window.applyTranslations === "function") window.applyTranslations();
});

window.generateOfficialQuotation = generateOfficialQuotation;
window.lookupProjectStatus = lookupProjectStatus;
window.attendantLogout = attendantLogout;
window.renderAttendantWorkerList = renderAttendantWorkerList;
window.setWorkerAtt = setWorkerAtt;
window.setWorkerAttSite = setWorkerAttSite;
window.markAllFilteredPresent = markAllFilteredPresent;
window.saveDailyAttendance = saveDailyAttendance;
window.renderVideoGallery = renderVideoGallery;
window.updateDocChecklist = updateDocChecklist;
