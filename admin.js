// ================= 100% FULL-CONTROL CORPORATE ADMIN PORTAL (v6) =================
let isAdminLoggedIn = sessionStorage.getItem("amarnath_solar_admin_session_v6") === "1";

window.setAdminSession = function (roleName) {
  isAdminLoggedIn = true;
  sessionStorage.setItem("amarnath_solar_admin_session_v6", "1");
  sessionStorage.setItem("amarnath_admin_role_v10", roleName || "CEO Admin");
};

function updateAdminAuthView() {
  isAdminLoggedIn = sessionStorage.getItem("amarnath_solar_admin_session_v6") === "1";
  const loginView = document.getElementById("adminLoginView");
  const dashView = document.getElementById("adminDashView");
  const logoutBtn = document.getElementById("logoutBtn");
  if (!loginView || !dashView) return;
  loginView.style.display = isAdminLoggedIn ? "none" : "block";
  dashView.style.display = isAdminLoggedIn ? "block" : "none";
  if (logoutBtn) logoutBtn.style.display = isAdminLoggedIn ? "inline-block" : "none";
  if (isAdminLoggedIn) {
    renderAdminDashboard();
    if (typeof applyRolePermissionsUI === "function") applyRolePermissionsUI();
  }
}

function adminLogout() {
  isAdminLoggedIn = false;
  sessionStorage.removeItem("amarnath_solar_admin_session_v6");
  sessionStorage.removeItem("amarnath_admin_role_v10");
  sessionStorage.removeItem("amarnath_admin_auth");
  updateAdminAuthView();
}

function switchAdminTab(tabName, btn) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".tab-pane").forEach(p => p.classList.remove("active"));
  if (btn) btn.classList.add("active");
  const pane = document.getElementById("tab-" + tabName);
  if (pane) pane.classList.add("active");
}

function renderRequestCard(item, type, prefix, detailHtml) {
  return `
    <div class="req-card">
      <div class="req-top">
        <div>
          <strong>${esc(item.name)}</strong> — <span style="color:var(--primary);font-weight:600;">${esc(item.size || item.role)}</span>
          <div style="font-size:0.84rem;color:var(--muted);">${detailHtml}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="status-pill status-${esc(item.status)}">${esc(item.status)}</span>
          <select onchange="updateStatus('${type}', ${item.id}, this.value)" style="padding:4px 8px;border-radius:6px;border:1px solid var(--border);font-size:0.8rem;">
            <option value="Pending" ${item.status === "Pending" ? "selected" : ""}>Pending</option>
            <option value="Replied" ${item.status === "Replied" ? "selected" : ""}>Replied</option>
            <option value="Completed" ${item.status === "Completed" ? "selected" : ""}>Completed</option>
          </select>
          <button class="btn btn-sm btn-danger" onclick="deleteItem('${type}', ${item.id})">Delete</button>
        </div>
      </div>
      ${item.reply ? `<div style="background:#f1f5f9;padding:8px 10px;border-radius:6px;font-size:0.84rem;margin-bottom:8px;"><strong>Last Reply:</strong> ${esc(item.reply)}</div>` : ""}
      <div class="reply-row">
        <input type="text" id="reply-${prefix}-${item.id}" value="${esc(item.reply)}" placeholder="Type reply for ${esc(item.name)}..." />
        <button class="btn btn-sm" onclick="saveReply('${type}', ${item.id}, 'reply-${prefix}-${item.id}', false)">Save Reply</button>
        <button class="btn btn-sm btn-wa" onclick="saveReply('${type}', ${item.id}, 'reply-${prefix}-${item.id}', true)">💬 WhatsApp</button>
        <a class="btn btn-sm btn-outline" href="tel:${esc(item.phone)}">📞 Call</a>
      </div>
    </div>
  `;
}

function renderAdminDashboard() {
  const surveys = getStore(KEYS.SURVEYS, []);
  const leads = getStore(KEYS.LEADS, []);
  const careers = getStore(KEYS.CAREERS, []);
  const staffReqs = getStore(KEYS.STAFF_REQUESTS, []);
  const projects = getStore(KEYS.PROJECTS, DEFAULT_PROJECTS);
  const gallery = getStore(KEYS.GALLERY, DEFAULT_GALLERY);
  const hrNotices = getStore(KEYS.HR_NOTICES, DEFAULT_HR_NOTICES);
  const stars = getStore(KEYS.STARS, DEFAULT_STARS);
  const teams = getStore(KEYS.TEAMS, DEFAULT_TEAMS);
  const testimonials = getStore(KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS);
  const updates = getStore(KEYS.UPDATES, DEFAULT_UPDATES);
  const settings = getSettings();

  document.getElementById("statSurveys").textContent = surveys.length;
  document.getElementById("statLeads").textContent = leads.length;
  document.getElementById("statCareers").textContent = careers.length;
  document.getElementById("statStaffReq").textContent = staffReqs.length;
  document.getElementById("statGallery").textContent = gallery.length;
  document.getElementById("statPending").textContent =
    surveys.filter(x => x.status === "Pending").length +
    leads.filter(x => x.status === "Pending").length +
    careers.filter(x => x.status === "Pending").length +
    staffReqs.filter(x => x.status === "Pending").length;

  document.getElementById("adminSurveysList").innerHTML = surveys.length
    ? surveys.map(item => renderRequestCard(item, "SURVEYS", "s", `📞 ${esc(item.phone)} | ⚡ ${esc(item.discom)} | 🕒 ${esc(item.date)}${item.msg ? `<br/>📍 ${esc(item.msg)}` : ""}`)).join("")
    : `<p style="color:var(--muted);">No site survey requests yet.</p>`;

  document.getElementById("adminLeadsList").innerHTML = leads.length
    ? leads.map(item => renderRequestCard(item, "LEADS", "l", `📞 ${esc(item.phone)} ${item.consumer ? `| Consumer ID: ${esc(item.consumer)}` : ""} | 🕒 ${esc(item.date)}`)).join("")
    : `<p style="color:var(--muted);">No partner leads submitted yet.</p>`;

  document.getElementById("adminCareersList").innerHTML = careers.length
    ? careers.map(item => renderRequestCard(item, "CAREERS", "c", `📞 ${esc(item.phone)} | 📍 ${esc(item.city)} | Exp: ${esc(item.exp || "Fresher")} | 🕒 ${esc(item.date)}`)).join("")
    : `<p style="color:var(--muted);">No career applications yet.</p>`;

  document.getElementById("adminStaffList").innerHTML = staffReqs.length
    ? staffReqs.map(item => renderRequestCard(item, "STAFF_REQUESTS", "st", `📞 ${esc(item.phone)} | 👷 ${esc(item.team)} | 🕒 ${esc(item.date)}${item.msg ? `<br/>📝 ${esc(item.msg)}` : ""}`)).join("")
    : `<p style="color:var(--muted);">No employee/staff requests yet.</p>`;

  document.getElementById("adminProjectsList").innerHTML = projects.length ? projects.map(p => `
    <div class="req-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
      <div>
        <span class="proj-tag">${esc(p.category)} • ${esc(p.capacity)}</span>
        <div><strong>${esc(p.title)}</strong> (${esc(p.location)} — ${esc(p.discom)})</div>
        <div style="font-size:0.84rem;color:var(--muted);">${esc(p.desc)}</div>
      </div>
      <button class="btn btn-sm btn-danger" onclick="deleteFromList('PROJECTS', ${p.id})">Delete</button>
    </div>
  `).join("") : `<p style="color:var(--muted);">No projects listed.</p>`;

  document.getElementById("adminGalleryList").innerHTML = gallery.length ? gallery.map(g => `
    <div class="req-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
      <div style="display:flex;gap:12px;align-items:center;">
        <img src="${esc(g.image)}" alt="${esc(g.title)}" style="width:72px;height:48px;object-fit:cover;border-radius:6px;background:#0f3d2e;" />
        <div>
          <span class="proj-tag">${esc(g.category)}</span> <small style="color:var(--muted);">${esc(g.date)} • ${esc(g.location)}</small>
          <div><strong>${esc(g.title)}</strong></div>
        </div>
      </div>
      <button class="btn btn-sm btn-danger" onclick="deleteFromList('GALLERY', ${g.id})">Delete</button>
    </div>
  `).join("") : `<p style="color:var(--muted);">No photos in gallery.</p>`;

  document.getElementById("adminHRNoticesList").innerHTML = hrNotices.length ? hrNotices.map(n => `
    <div class="req-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
      <div>
        <span class="update-badge">${esc(n.tag)}</span> <small style="color:var(--muted);">${esc(n.date)}</small>
        <div><strong>${esc(n.title)}</strong></div>
        <div style="font-size:0.84rem;color:var(--muted);">${esc(n.desc)}</div>
      </div>
      <button class="btn btn-sm btn-danger" onclick="deleteFromList('HR_NOTICES', ${n.id})">Delete</button>
    </div>
  `).join("") : `<p style="color:var(--muted);">No HR notices posted.</p>`;

  document.getElementById("adminStarsList").innerHTML = stars.length ? stars.map(st => `
    <div class="req-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
      <div>
        <span class="update-badge">${esc(st.award)}</span>
        <div><strong>${esc(st.name)}</strong> — <small>${esc(st.role)}</small></div>
        <div style="font-size:0.84rem;color:var(--muted);">${esc(st.note)}</div>
      </div>
      <button class="btn btn-sm btn-danger" onclick="deleteFromList('STARS', ${st.id})">Delete</button>
    </div>
  `).join("") : `<p style="color:var(--muted);">No star performers listed.</p>`;

  document.getElementById("adminTeamsList").innerHTML = teams.length ? teams.map(t => `
    <div class="req-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
      <div>
        <strong>${esc(t.name)}</strong> — <span style="color:var(--primary-light);font-weight:700;">📍 ${esc(t.zone)}</span>
        <div style="font-size:0.82rem;color:var(--muted);">${esc(t.structure || "1 Lead Technician + 3 Helper Techs")}</div>
        ${(t.lead || t.members) ? `<div style="font-size:0.8rem;color:#334155;margin-top:2px;">${t.lead ? "<strong>Lead:</strong> " + esc(t.lead) : ""}${t.lead && t.members ? " • " : ""}${t.members ? "<strong>Members:</strong> " + esc(t.members) : ""}</div>` : ""}
      </div>
      <div style="display:flex;gap:6px;">
        <button class="btn btn-sm btn-outline" onclick="editTeam(${t.id})">✏️ Edit</button>
        <button class="btn btn-sm btn-danger" onclick="deleteFromList('TEAMS', ${t.id})">Delete</button>
      </div>
    </div>
  `).join("") : `<p style="color:var(--muted);">No field teams listed.</p>`;
  if (typeof syncAllTeamSelectsAndViews === "function") syncAllTeamSelectsAndViews();

  document.getElementById("adminTestimonialsList").innerHTML = testimonials.length ? testimonials.map(t => `
    <div class="req-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
      <div>
        <strong>${esc(t.name)}</strong> <small style="color:var(--muted);">(${esc(t.meta)})</small>
        <div style="font-size:0.84rem;color:var(--muted);">"${esc(t.quote)}"</div>
      </div>
      <button class="btn btn-sm btn-danger" onclick="deleteFromList('TESTIMONIALS', ${t.id})">Delete</button>
    </div>
  `).join("") : `<p style="color:var(--muted);">No testimonials listed.</p>`;

  document.getElementById("adminUpdatesList").innerHTML = updates.length ? updates.map(u => `
    <div class="req-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
      <div>
        <span class="update-badge">${esc(u.tag)}</span> <small style="color:var(--muted);">${esc(u.date)}</small>
        <div><strong>${esc(u.title)}</strong></div>
        <div style="font-size:0.84rem;color:var(--muted);">${esc(u.desc)}</div>
      </div>
      <button class="btn btn-sm btn-danger" onclick="deleteFromList('UPDATES', ${u.id})">Delete</button>
    </div>
  `).join("") : `<p style="color:var(--muted);">No updates published.</p>`;

  // Populate Settings (including all 4 phones, hero text, CEO message, rates)
  document.getElementById("setCompanyName").value = settings.companyName;
  document.getElementById("setTagline").value = settings.tagline;
  document.getElementById("setCeoName").value = settings.ceoName;
  document.getElementById("setWorkforce").value = settings.workforceCount;
  document.getElementById("setFieldTeamsCount").value = settings.fieldTeamsCount;
  document.getElementById("setAnnouncement").value = settings.announcement;
  document.getElementById("setHeroTitle").value = settings.heroTitle;
  document.getElementById("setHeroSubtitle").value = settings.heroSubtitle;
  document.getElementById("setCeoMessage").value = settings.ceoMessage;
  document.getElementById("setPhone1").value = settings.phones[0] || "";
  document.getElementById("setPhone2").value = settings.phones[1] || "";
  document.getElementById("setPhone3").value = settings.phones[2] || "";
  document.getElementById("setPhone4").value = settings.phones[3] || "";
  document.getElementById("setEmail").value = settings.email;
  document.getElementById("setAddress").value = settings.address;
  document.getElementById("setGstin").value = settings.gstin;
  document.getElementById("setPrice1").value = settings.prices[1];
  document.getElementById("setPrice2").value = settings.prices[2];
  document.getElementById("setPrice3").value = settings.prices[3];
  document.getElementById("setPrice5").value = settings.prices[5];
}

function updateStatus(type, id, status) {
  const key = KEYS[type];
  setStore(key, getStore(key, []).map(item => item.id === id ? { ...item, status } : item));
  renderAdminDashboard();
}

function saveReply(type, id, inputId, openWA) {
  const key = KEYS[type];
  const text = document.getElementById(inputId).value.trim();
  const s = getSettings();
  let targetItem = null;
  const list = getStore(key, []).map(item => {
    if (item.id === id) {
      targetItem = { ...item, reply: text, status: item.status === "Pending" ? "Replied" : item.status };
      return targetItem;
    }
    return item;
  });
  setStore(key, list);
  renderAdminDashboard();
  if (openWA && targetItem) {
    const waNum = cleanPhoneForWA(targetItem.phone);
    const msg = text || `Hello ${targetItem.name}, thank you for contacting ${s.companyName}.`;
    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, "_blank");
  }
}

function deleteItem(type, id) {
  if (!confirm("Delete this record permanently?")) return;
  const key = KEYS[type];
  setStore(key, getStore(key, []).filter(item => item.id !== id));
  renderAdminDashboard();
}

function deleteFromList(type, id) {
  if (!confirm("Remove this item?")) return;
  const defaultsMap = {
    PROJECTS: DEFAULT_PROJECTS,
    GALLERY: DEFAULT_GALLERY,
    HR_NOTICES: DEFAULT_HR_NOTICES,
    STARS: DEFAULT_STARS,
    TEAMS: DEFAULT_TEAMS,
    TESTIMONIALS: DEFAULT_TESTIMONIALS,
    UPDATES: DEFAULT_UPDATES
  };
  setStore(KEYS[type], getStore(KEYS[type], defaultsMap[type] || []).filter(x => x.id !== id));
  renderAdminDashboard();
}

function exportTableCSV(type, filename) {
  const rows = getStore(KEYS[type], []);
  if (!rows.length) {
    alert("No records available to export for " + type);
    return;
  }
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map(r => headers.map(h => `"${String(r[h] || "").replace(/"/g, '""')}"`).join(","))
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

function exportAllData() {
  const payload = {
    exportedAt: new Date().toISOString(),
    surveys: getStore(KEYS.SURVEYS, []),
    leads: getStore(KEYS.LEADS, []),
    careers: getStore(KEYS.CAREERS, []),
    staffRequests: getStore(KEYS.STAFF_REQUESTS, []),
    projects: getStore(KEYS.PROJECTS, DEFAULT_PROJECTS),
    gallery: getStore(KEYS.GALLERY, DEFAULT_GALLERY),
    hrNotices: getStore(KEYS.HR_NOTICES, DEFAULT_HR_NOTICES),
    stars: getStore(KEYS.STARS, DEFAULT_STARS),
    teams: getStore(KEYS.TEAMS, DEFAULT_TEAMS),
    testimonials: getStore(KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS),
    updates: getStore(KEYS.UPDATES, DEFAULT_UPDATES),
    settings: getSettings()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "amarnath-solar-v6-backup.json";
  a.click();
}

function importBackupJSON(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data.surveys) setStore(KEYS.SURVEYS, data.surveys);
      if (data.leads) setStore(KEYS.LEADS, data.leads);
      if (data.careers) setStore(KEYS.CAREERS, data.careers);
      if (data.staffRequests) setStore(KEYS.STAFF_REQUESTS, data.staffRequests);
      if (data.projects) setStore(KEYS.PROJECTS, data.projects);
      if (data.gallery) setStore(KEYS.GALLERY, data.gallery);
      if (data.hrNotices) setStore(KEYS.HR_NOTICES, data.hrNotices);
      if (data.stars) setStore(KEYS.STARS, data.stars);
      if (data.teams) setStore(KEYS.TEAMS, data.teams);
      if (data.testimonials) setStore(KEYS.TESTIMONIALS, data.testimonials);
      if (data.updates) setStore(KEYS.UPDATES, data.updates);
      if (data.settings) setStore(KEYS.SETTINGS, data.settings);
      renderSharedLayout();
      renderAdminDashboard();
      alert("Backup restored successfully across the website!");
    } catch {
      alert("Invalid JSON backup file.");
    }
  };
  reader.readAsText(file);
}

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("adminLoginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = document.getElementById("loginUser").value.trim();
      const pass = document.getElementById("loginPass").value;
      const savedPass = localStorage.getItem(KEYS.PASS) || "amarnath123";
      const err = document.getElementById("loginError");
      if (user === "admin" && pass === savedPass) {
        isAdminLoggedIn = true;
        sessionStorage.setItem("amarnath_solar_admin_session_v6", "1");
        err.style.display = "none";
        e.target.reset();
        updateAdminAuthView();
      } else {
        err.textContent = "Invalid username or password.";
        err.style.display = "block";
      }
    });
  }

  const bindForm = (id, handler) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("submit", handler);
  };

  bindForm("addProjectForm", (e) => {
    e.preventDefault();
    const list = getStore(KEYS.PROJECTS, DEFAULT_PROJECTS);
    const cap = document.getElementById("projCap").value.trim();
    list.unshift({
      id: Date.now(),
      category: document.getElementById("projCat").value,
      title: document.getElementById("projTitle").value.trim(),
      capacity: cap,
      kwNum: parseFloat(cap) || 3,
      location: document.getElementById("projLoc").value.trim(),
      discom: document.getElementById("projDiscom").value,
      team: document.getElementById("projTeam").value.trim() || "M/S. Amarnath Solar Field Team",
      image: document.getElementById("projImg").value.trim() || "completed-rooftop.svg",
      desc: document.getElementById("projDesc").value.trim()
    });
    setStore(KEYS.PROJECTS, list);
    e.target.reset();
    renderAdminDashboard();
    alert("Project added live!");
  });

  bindForm("addGalleryForm", (e) => {
    e.preventDefault();
    const fileInput = document.getElementById("galFile");
    const urlInput = document.getElementById("galUrl").value.trim();
    const savePhoto = (imgSrc) => {
      const gallery = getStore(KEYS.GALLERY, DEFAULT_GALLERY);
      gallery.unshift({
        id: Date.now(),
        category: document.getElementById("galCat").value,
        title: document.getElementById("galTitle").value.trim(),
        location: document.getElementById("galLoc").value.trim() || "Basta, Balasore",
        date: new Date().toLocaleDateString("en-IN", { month: "short", year: "numeric" }),
        image: imgSrc || "field-installation.svg",
        desc: document.getElementById("galDesc").value.trim()
      });
      setStore(KEYS.GALLERY, gallery);
      e.target.reset();
      renderAdminDashboard();
      alert("Photo published to Gallery!");
    };
    if (fileInput && fileInput.files && fileInput.files[0]) {
      if (fileInput.files[0].size > 10000000) {
        alert("Please upload an image smaller than 10 MB.");
        return;
      }
      compressImageFileToDataUrl(fileInput.files[0], 1280, 0.80, async (compressedDataUrl) => {
        const up = typeof window.uploadMediaToCloud === "function"
          ? await window.uploadMediaToCloud(compressedDataUrl, "gallery")
          : { url: compressedDataUrl, storage: "local" };
        savePhoto(up.url);
      });
    } else {
      savePhoto(urlInput);
    }
  });

  bindForm("addHRNoticeForm", (e) => {
    e.preventDefault();
    const list = getStore(KEYS.HR_NOTICES, DEFAULT_HR_NOTICES);
    list.unshift({
      id: Date.now(),
      tag: document.getElementById("hrTag").value,
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      title: document.getElementById("hrTitle").value.trim(),
      desc: document.getElementById("hrDesc").value.trim()
    });
    setStore(KEYS.HR_NOTICES, list);
    e.target.reset();
    renderAdminDashboard();
    alert("HR Notice published!");
  });

  bindForm("addStarForm", (e) => {
    e.preventDefault();
    const list = getStore(KEYS.STARS, DEFAULT_STARS);
    list.unshift({
      id: Date.now(),
      award: document.getElementById("starAward").value.trim(),
      name: document.getElementById("starName").value.trim(),
      role: document.getElementById("starRole").value.trim(),
      note: document.getElementById("starNote").value.trim()
    });
    setStore(KEYS.STARS, list);
    e.target.reset();
    renderAdminDashboard();
    alert("Star Performer added to Employees Corner!");
  });

  window.editTeam = function (id) {
    const list = getStore(KEYS.TEAMS, DEFAULT_TEAMS);
    const t = list.find(x => String(x.id) === String(id));
    if (!t) return;
    document.getElementById("teamEditId").value = t.id;
    document.getElementById("teamName").value = t.name;
    document.getElementById("teamZone").value = t.zone;
    if (document.getElementById("teamLead")) document.getElementById("teamLead").value = t.lead || "";
    if (document.getElementById("teamMembers")) document.getElementById("teamMembers").value = t.members || "";
    document.getElementById("teamStruct").value = t.structure || "1 Lead Technician + 3 Helper Techs";
    const titleEl = document.getElementById("teamFormTitle");
    const btnEl = document.getElementById("teamSubmitBtn");
    const cancelEl = document.getElementById("teamCancelEditBtn");
    if (titleEl) titleEl.textContent = "✏️ Editing Team: " + t.name + " (" + t.zone + ")";
    if (btnEl) btnEl.textContent = "💾 Save Team Changes";
    if (cancelEl) cancelEl.style.display = "inline-flex";
    const card = document.getElementById("teamEditorCard");
    if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  window.cancelEditTeam = function () {
    const form = document.getElementById("addTeamForm");
    if (form) form.reset();
    const editId = document.getElementById("teamEditId");
    if (editId) editId.value = "";
    const structEl = document.getElementById("teamStruct");
    if (structEl) structEl.value = "1 Lead Technician + 3 Helper Techs";
    const titleEl = document.getElementById("teamFormTitle");
    const btnEl = document.getElementById("teamSubmitBtn");
    const cancelEl = document.getElementById("teamCancelEditBtn");
    if (titleEl) titleEl.textContent = "Add / Edit Field Team & Circle (Syncs Everywhere on Site)";
    if (btnEl) btnEl.textContent = "Add Field Team";
    if (cancelEl) cancelEl.style.display = "none";
  };

  bindForm("addTeamForm", (e) => {
    e.preventDefault();
    const list = getStore(KEYS.TEAMS, DEFAULT_TEAMS);
    const editId = (document.getElementById("teamEditId") && document.getElementById("teamEditId").value) || "";
    const newName = document.getElementById("teamName").value.trim();
    const newZone = document.getElementById("teamZone").value.trim();
    const newLead = (document.getElementById("teamLead") && document.getElementById("teamLead").value.trim()) || "";
    const newMembers = (document.getElementById("teamMembers") && document.getElementById("teamMembers").value.trim()) || "";
    const newStruct = document.getElementById("teamStruct").value.trim() || "1 Lead Technician + 3 Helper Techs";

    if (editId) {
      const idx = list.findIndex(x => String(x.id) === String(editId));
      if (idx !== -1) {
        const oldName = list[idx].name;
        list[idx] = { ...list[idx], name: newName, zone: newZone, lead: newLead, members: newMembers, structure: newStruct };
        setStore(KEYS.TEAMS, list);
        // Cascade renamed team name across Workers & Dispatch Board automatically
        if (oldName && oldName !== newName) {
          if (typeof KEYS.WORKERS !== "undefined") {
            const workers = getStore(KEYS.WORKERS, []);
            let wChanged = false;
            workers.forEach(w => { if (w.team === oldName) { w.team = newName; wChanged = true; } });
            if (wChanged) setStore(KEYS.WORKERS, workers);
          }
          const dispKey = "amarnath_solar_dispatch_v9";
          const disp = getStore(dispKey, []);
          if (Array.isArray(disp) && disp.length) {
            let dChanged = false;
            disp.forEach(d => { if (d.team === oldName) { d.team = newName; dChanged = true; } });
            if (dChanged) setStore(dispKey, disp);
          }
        }
        cancelEditTeam();
        renderAdminDashboard();
        if (typeof syncAllTeamSelectsAndViews === "function") syncAllTeamSelectsAndViews();
        alert("Team Name & Circle updated everywhere across the site!");
        return;
      }
    }

    list.push({
      id: Date.now(),
      name: newName,
      lead: newLead,
      members: newMembers,
      structure: newStruct,
      zone: newZone
    });
    setStore(KEYS.TEAMS, list);
    cancelEditTeam();
    renderAdminDashboard();
    if (typeof syncAllTeamSelectsAndViews === "function") syncAllTeamSelectsAndViews();
    alert("Field Team added & synced everywhere on the site!");
  });

  bindForm("addTestimonialForm", (e) => {
    e.preventDefault();
    const list = getStore(KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS);
    list.unshift({
      id: Date.now(),
      name: document.getElementById("testName").value.trim(),
      meta: document.getElementById("testMeta").value.trim(),
      quote: document.getElementById("testQuote").value.trim()
    });
    setStore(KEYS.TESTIMONIALS, list);
    e.target.reset();
    renderAdminDashboard();
    alert("Customer Testimonial published on Home page!");
  });

  bindForm("addUpdateForm", (e) => {
    e.preventDefault();
    const list = getStore(KEYS.UPDATES, DEFAULT_UPDATES);
    list.unshift({
      id: Date.now(),
      tag: document.getElementById("updTag").value,
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      title: document.getElementById("updTitle").value.trim(),
      desc: document.getElementById("updDesc").value.trim()
    });
    setStore(KEYS.UPDATES, list);
    e.target.reset();
    renderAdminDashboard();
    alert("Public Update published!");
  });

  bindForm("settingsForm", (e) => {
    e.preventDefault();
    const prev = getSettings();
    const phones = [
      document.getElementById("setPhone1").value.trim(),
      document.getElementById("setPhone2").value.trim(),
      document.getElementById("setPhone3").value.trim(),
      document.getElementById("setPhone4").value.trim()
    ].filter(Boolean);
    setStore(KEYS.SETTINGS, {
      ...prev,
      companyName: document.getElementById("setCompanyName").value.trim() || "M/S. Amarnath Solar",
      tagline: document.getElementById("setTagline").value.trim(),
      ceoName: document.getElementById("setCeoName").value.trim() || "Mr. Arupananda Pradhan",
      workforceCount: document.getElementById("setWorkforce").value.trim() || "250+",
      fieldTeamsCount: document.getElementById("setFieldTeamsCount").value.trim() || "20",
      announcement: document.getElementById("setAnnouncement").value.trim(),
      heroTitle: document.getElementById("setHeroTitle").value.trim() || prev.heroTitle,
      heroSubtitle: document.getElementById("setHeroSubtitle").value.trim() || prev.heroSubtitle,
      ceoMessage: document.getElementById("setCeoMessage").value.trim() || prev.ceoMessage,
      phones: phones.length ? phones : DEFAULT_SETTINGS.phones,
      email: document.getElementById("setEmail").value.trim(),
      address: document.getElementById("setAddress").value.trim(),
      gstin: document.getElementById("setGstin").value.trim(),
      prices: {
        1: Number(document.getElementById("setPrice1").value) || 75000,
        2: Number(document.getElementById("setPrice2").value) || 140000,
        3: Number(document.getElementById("setPrice3").value) || 195000,
        5: Number(document.getElementById("setPrice5").value) || 300000
      }
    });
    const newPass = document.getElementById("setNewPass").value.trim();
    if (newPass) {
      localStorage.setItem(KEYS.PASS, newPass);
      document.getElementById("setNewPass").value = "";
    }
    renderSharedLayout();
    alert("All website settings, 4 phone numbers, hero & CEO content updated live!");
  });

  updateAdminAuthView();
});


// ================= v17 ENTERPRISE GROUPED ADMIN NAVIGATION =================
window.switchErpGroup = function (groupKey, keepCurrentTab) {
  document.querySelectorAll(".erp-group-btn").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-erp-group") === groupKey);
  });
  const subBtns = Array.from(document.querySelectorAll("#erpSubtabs .tab-btn"));
  let firstVisible = null;
  subBtns.forEach(b => {
    const roleOk = b.dataset.roleAllowed !== "0";
    const match = roleOk && b.getAttribute("data-group") === groupKey;
    b.style.display = match ? "inline-flex" : "none";
    if (match && !firstVisible) firstVisible = b;
  });
  if (!keepCurrentTab && firstVisible) {
    firstVisible.click();
  }
};

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("erpGroupBar")) {
    switchErpGroup("exec", true);
  }
});


// ================= v25 ADMIN HOMEPAGE BANNER & EVENT SHOWCASE MANAGER =================
function compressImageFileToDataUrl(file, maxWidth, quality, cb) {
  const reader = new FileReader();
  reader.onload = function (ev) {
    const img = new Image();
    img.onload = function () {
      const scale = img.width > maxWidth ? (maxWidth / img.width) : 1;
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      cb(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = function () { cb(ev.target.result); };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function renderAdminHomeBanners() {
  const wrap = document.getElementById("adminHomeBannersList");
  if (!wrap) return;
  const key = (typeof KEYS !== "undefined" && KEYS.HOME_BANNERS) ? KEYS.HOME_BANNERS : "amarnath_solar_home_banners_v25";
  const list = getStore(key, []);
  if (!list.length) {
    wrap.innerHTML = '<p style="color:var(--muted);font-size:0.84rem;margin:0;">No homepage banners uploaded yet. Upload a photo or event banner above to show it in the homepage auto-scroll strip.</p>';
    return;
  }
  wrap.innerHTML = list.map((b, idx) => `
    <div class="req-card" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:8px;">
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="${esc(b.image)}" alt="Banner" style="width:76px;height:46px;object-fit:cover;border-radius:6px;border:1px solid var(--border);" />
        <div>
          <strong>${esc(b.title || "Homepage Banner #" + (idx + 1))}</strong>
          ${b.badge ? `<span class="update-badge" style="margin-left:6px;">${esc(b.badge)}</span>` : ""}
        </div>
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn btn-sm btn-outline" onclick="moveHomeBanner(${idx}, -1)">↑</button>
        <button type="button" class="btn btn-sm btn-outline" onclick="moveHomeBanner(${idx}, 1)">↓</button>
        <button type="button" class="btn btn-sm btn-danger" onclick="deleteHomeBanner(${b.id})">Delete</button>
      </div>
    </div>
  `).join("");
}

window.moveHomeBanner = function (idx, dir) {
  const key = KEYS.HOME_BANNERS || "amarnath_solar_home_banners_v25";
  const list = getStore(key, []);
  const target = idx + dir;
  if (target < 0 || target >= list.length) return;
  const tmp = list[idx];
  list[idx] = list[target];
  list[target] = tmp;
  setStore(key, list);
  renderAdminHomeBanners();
};

window.deleteHomeBanner = function (id) {
  const key = KEYS.HOME_BANNERS || "amarnath_solar_home_banners_v25";
  const list = getStore(key, []).filter(x => String(x.id) !== String(id));
  setStore(key, list);
  renderAdminHomeBanners();
};

document.addEventListener("DOMContentLoaded", () => {
  renderAdminHomeBanners();
  const hbForm = document.getElementById("addHomeBannerForm");
  if (hbForm) {
    hbForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fileInput = document.getElementById("hbFile");
      const urlVal = (document.getElementById("hbUrl") && document.getElementById("hbUrl").value.trim()) || "";
      const titleVal = (document.getElementById("hbTitle") && document.getElementById("hbTitle").value.trim()) || "";
      const badgeVal = (document.getElementById("hbBadge") && document.getElementById("hbBadge").value) || "";
      const key = KEYS.HOME_BANNERS || "amarnath_solar_home_banners_v25";

      const saveBanner = (imgData) => {
        if (!imgData) {
          alert("Please choose an image file or paste an Image URL.");
          return;
        }
        const list = getStore(key, []);
        list.unshift({
          id: Date.now(),
          image: imgData,
          title: titleVal,
          badge: badgeVal
        });
        setStore(key, list);
        hbForm.reset();
        renderAdminHomeBanners();
        alert("Homepage banner published live!");
      };

      if (fileInput && fileInput.files && fileInput.files[0]) {
        compressImageFileToDataUrl(fileInput.files[0], 1100, 0.78, async (compressedDataUrl) => {
          const up = typeof window.uploadMediaToCloud === "function"
            ? await window.uploadMediaToCloud(compressedDataUrl, "banners")
            : { url: compressedDataUrl, storage: "local" };
          saveBanner(up.url);
        });
      } else {
        saveBanner(urlVal);
      }
    });
  }
});
window.addEventListener("amarnath:cloudSynced", renderAdminHomeBanners);
