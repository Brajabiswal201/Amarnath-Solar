// ================= v24 TOMORROW'S DUTY ROSTER & DIRECT WHATSAPP DISPATCH =================
(function () {
  const ROSTER_KEY = (typeof KEYS !== "undefined" && KEYS.DUTY_ROSTER) ? KEYS.DUTY_ROSTER : "amarnath_solar_duty_roster_v24";

  function getTomorrowISO() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function formatPrettyDate(iso) {
    if (!iso) return "";
    const parts = iso.split("-");
    if (parts.length !== 3) return iso;
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  function isDrAuthorized() {
    return sessionStorage.getItem("amarnath_dr_auth_v24") === "1" ||
      sessionStorage.getItem("amarnath_solar_admin_session_v6") === "1" ||
      sessionStorage.getItem("amarnath_attendant_auth_v7") === "1";
  }

  function checkDrCredentials(u, p) {
    // 1. Check CEO Admin credentials
    const adminPass = (typeof getAdminPassword === "function") ? getAdminPassword() : "Amarnath@2026";
    if ((u.toLowerCase() === "admin" || u.toLowerCase() === "ceo") && p === adminPass) return true;

    // 2. Check HR & Accountant role credentials
    if (typeof getRoleCreds === "function") {
      const rc = getRoleCreds();
      if (u === rc.hrUser && p === rc.hrPass) return true;
      if (u === rc.accountantUser && p === rc.accountantPass) return true;
    }

    // 3. Check Attendant credentials
    if (typeof getAttendantCreds === "function") {
      const ac = getAttendantCreds();
      if (u === ac.user && p === ac.pass) return true;
    } else {
      const storedAtt = getStore("amarnath_solar_attendant_creds_v7", { user: "attendant", pass: "Duty@2026" });
      if (u === storedAtt.user && p === storedAtt.pass) return true;
    }
    return false;
  }

  function getAllRosters() {
    const obj = getStore(ROSTER_KEY, {});
    return (obj && typeof obj === "object" && !Array.isArray(obj)) ? obj : {};
  }

  function saveAllRosters(obj) {
    setStore(ROSTER_KEY, obj);
  }

  function getSelectedDate() {
    const el = document.getElementById("drDateInput");
    return (el && el.value) ? el.value : getTomorrowISO();
  }

  function populateDrTeams() {
    const sel = document.getElementById("drTeamSelect");
    if (!sel) return;
    const teams = getStore(KEYS.TEAMS, DEFAULT_TEAMS);
    const prev = sel.value;
    sel.innerHTML = teams.map(t =>
      `<option value="${esc(t.name)}">${esc(t.name)} (${esc(t.zone)})</option>`
    ).join("") + `<option value="Survey Team">Survey Team (Odisha)</option><option value="O&M Service Team">O&M Service Team</option>`;
    if (prev && Array.from(sel.options).some(o => o.value === prev)) sel.value = prev;
    window.onDrTeamChange();
  }

  window.onDrTeamChange = function () {
    const sel = document.getElementById("drTeamSelect");
    const info = document.getElementById("drTeamMetaInfo");
    if (!sel || !info) return;
    const teams = getStore(KEYS.TEAMS, DEFAULT_TEAMS);
    const t = teams.find(x => x.name === sel.value);
    if (t) {
      const parts = [];
      if (t.zone) parts.push("Circle: " + t.zone);
      if (t.lead) parts.push("Lead: " + t.lead);
      if (t.members) parts.push("Members: " + t.members);
      info.textContent = parts.join(" • ");
    } else {
      info.textContent = "";
    }
  };

  window.updateWaPreview = function () {
    const dateKey = getSelectedDate();
    const rosters = getAllRosters();
    const entries = rosters[dateKey] || [];
    const fmt = (document.getElementById("drWaFormat") && document.getElementById("drWaFormat").value) || "detailed";
    const box = document.getElementById("drWaPreview");
    if (!box) return;

    if (!entries.length) {
      box.value = "No teams assigned for " + formatPrettyDate(dateKey) + " yet. Add teams above.";
      return;
    }

    const header = `*M/S. AMARNATH SOLAR — DUTY ROSTER (${formatPrettyDate(dateKey)})*\n`;
    const lines = entries.map((e, i) => {
      const placeUp = (e.place || "").toUpperCase();
      if (fmt === "compact") {
        return `${i + 1}. ${e.team} – ${placeUp}`;
      }
      return `${i + 1}. ${e.team} – ${placeUp} (${e.members} | ${e.material})`;
    });
    box.value = (fmt === "compact" ? lines.join("\n") : header + "\n" + lines.join("\n"));
  };

  window.renderDutyRosterList = function () {
    const dateKey = getSelectedDate();
    const label = document.getElementById("drDateLabel");
    if (label) label.textContent = "Roster Date: " + formatPrettyDate(dateKey);

    const rosters = getAllRosters();
    const entries = rosters[dateKey] || [];
    const badge = document.getElementById("drCountBadge");
    if (badge) badge.textContent = entries.length + " Team" + (entries.length === 1 ? "" : "s") + " Assigned";

    const listEl = document.getElementById("drAssignedList");
    if (listEl) {
      if (!entries.length) {
        listEl.innerHTML = `<p style="color:var(--muted);font-size:0.88rem;">No teams added for ${esc(formatPrettyDate(dateKey))} yet. Select a team and place above to add.</p>`;
      } else {
        listEl.innerHTML = entries.map((e, idx) => `
          <div class="req-card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
            <div>
              <strong>${idx + 1}. ${esc(e.team)} – <span style="color:var(--primary);">${esc((e.place || "").toUpperCase())}</span></strong>
              <div style="font-size:0.82rem;color:var(--muted);margin-top:2px;">
                👥 ${esc(e.members)} &nbsp;|&nbsp; 📦 ${esc(e.material)}
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-outline" onclick="moveDrEntry(${idx}, -1)" title="Move Up">↑</button>
              <button type="button" class="btn btn-sm btn-outline" onclick="moveDrEntry(${idx}, 1)" title="Move Down">↓</button>
              <button type="button" class="btn btn-sm btn-outline" onclick="editDrEntry(${idx})">✏️</button>
              <button type="button" class="btn btn-sm btn-danger" onclick="deleteDrEntry(${idx})">🗑️</button>
            </div>
          </div>
        `).join("");
      }
    }
    window.updateWaPreview();
  };

  window.editDrEntry = function (idx) {
    const dateKey = getSelectedDate();
    const entries = getAllRosters()[dateKey] || [];
    const item = entries[idx];
    if (!item) return;
    document.getElementById("drEditIndex").value = String(idx);
    document.getElementById("drTeamSelect").value = item.team;
    window.onDrTeamChange();
    document.getElementById("drMembersSelect").value = item.members;
    document.getElementById("drPlaceInput").value = item.place;
    document.getElementById("drMaterialSelect").value = item.material;
    document.getElementById("drSubmitBtn").textContent = "💾 Update Team Duty";
    document.getElementById("drCancelEditBtn").style.display = "inline-flex";
    document.getElementById("drEntryForm").scrollIntoView({ behavior: "smooth", block: "center" });
  };

  window.cancelDrEdit = function () {
    document.getElementById("drEditIndex").value = "";
    document.getElementById("drPlaceInput").value = "";
    document.getElementById("drSubmitBtn").textContent = "➕ Add Team to Duty List";
    document.getElementById("drCancelEditBtn").style.display = "none";
  };

  window.deleteDrEntry = function (idx) {
    const dateKey = getSelectedDate();
    const rosters = getAllRosters();
    const entries = rosters[dateKey] || [];
    entries.splice(idx, 1);
    rosters[dateKey] = entries;
    saveAllRosters(rosters);
    window.renderDutyRosterList();
  };

  window.moveDrEntry = function (idx, dir) {
    const dateKey = getSelectedDate();
    const rosters = getAllRosters();
    const entries = rosters[dateKey] || [];
    const target = idx + dir;
    if (target < 0 || target >= entries.length) return;
    const tmp = entries[idx];
    entries[idx] = entries[target];
    entries[target] = tmp;
    rosters[dateKey] = entries;
    saveAllRosters(rosters);
    window.renderDutyRosterList();
  };

  window.clearDateRoster = function () {
    const dateKey = getSelectedDate();
    if (!confirm("Clear all assigned teams for " + formatPrettyDate(dateKey) + "?")) return;
    const rosters = getAllRosters();
    rosters[dateKey] = [];
    saveAllRosters(rosters);
    window.renderDutyRosterList();
  };

  window.copyPreviousDayRoster = function () {
    const dateKey = getSelectedDate();
    const rosters = getAllRosters();
    const otherDates = Object.keys(rosters).filter(k => k !== dateKey && Array.isArray(rosters[k]) && rosters[k].length > 0).sort().reverse();
    if (!otherDates.length) {
      alert("No previous saved roster found to copy.");
      return;
    }
    const prevDate = otherDates[0];
    rosters[dateKey] = rosters[prevDate].map(x => ({ ...x }));
    saveAllRosters(rosters);
    window.renderDutyRosterList();
  };

  window.sendRosterToWhatsApp = function () {
    const box = document.getElementById("drWaPreview");
    const dateKey = getSelectedDate();
    const entries = getAllRosters()[dateKey] || [];
    if (!entries.length) {
      alert("Please add at least 1 team before sending to WhatsApp.");
      return;
    }
    const text = encodeURIComponent(box.value);
    window.open("https://wa.me/?text=" + text, "_blank");
  };

  window.copyRosterText = function () {
    const box = document.getElementById("drWaPreview");
    if (!box || !box.value) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(box.value).then(() => alert("Duty Roster copied! Paste directly into WhatsApp."));
    } else {
      box.select();
      document.execCommand("copy");
      alert("Duty Roster copied!");
    }
  };

  window.dutyRosterLogout = function () {
    sessionStorage.removeItem("amarnath_dr_auth_v24");
    sessionStorage.removeItem("amarnath_solar_admin_session_v6");
    sessionStorage.removeItem("amarnath_attendant_auth_v7");
    syncAuthView();
  };

  function syncAuthView() {
    const loginView = document.getElementById("drLoginView");
    const dashView = document.getElementById("drDashView");
    if (!loginView || !dashView) return;
    const ok = isDrAuthorized();
    loginView.style.display = ok ? "none" : "block";
    dashView.style.display = ok ? "block" : "none";
    if (ok) {
      populateDrTeams();
      window.renderDutyRosterList();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const dateEl = document.getElementById("drDateInput");
    if (dateEl && !dateEl.value) dateEl.value = getTomorrowISO();

    const loginForm = document.getElementById("drLoginForm");
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const u = document.getElementById("drUser").value.trim();
        const p = document.getElementById("drPass").value.trim();
        const err = document.getElementById("drLoginError");
        if (checkDrCredentials(u, p)) {
          sessionStorage.setItem("amarnath_dr_auth_v24", "1");
          if (err) err.style.display = "none";
          syncAuthView();
        } else if (err) {
          err.textContent = "Invalid ID or Password. Use Admin, HR, or Attendant login.";
          err.style.display = "block";
        }
      });
    }

    const entryForm = document.getElementById("drEntryForm");
    if (entryForm) {
      entryForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const dateKey = getSelectedDate();
        const rosters = getAllRosters();
        const entries = rosters[dateKey] || [];
        const editIdxStr = document.getElementById("drEditIndex").value;

        const record = {
          team: document.getElementById("drTeamSelect").value,
          members: document.getElementById("drMembersSelect").value,
          place: document.getElementById("drPlaceInput").value.trim(),
          material: document.getElementById("drMaterialSelect").value
        };
        if (!record.place) return;

        if (editIdxStr !== "") {
          const idx = Number(editIdxStr);
          if (idx >= 0 && idx < entries.length) entries[idx] = record;
          window.cancelDrEdit();
        } else {
          entries.push(record);
          document.getElementById("drPlaceInput").value = "";
          // Auto-advance dropdown to the next unassigned team for super-fast 1-by-1 entry!
          const sel = document.getElementById("drTeamSelect");
          const used = new Set(entries.map(x => x.team));
          const nextOpt = Array.from(sel.options).find(o => !used.has(o.value));
          if (nextOpt) {
            sel.value = nextOpt.value;
            window.onDrTeamChange();
          }
        }

        rosters[dateKey] = entries;
        saveAllRosters(rosters);
        window.renderDutyRosterList();
      });
    }

    syncAuthView();
  });

  window.addEventListener("amarnath:cloudSynced", () => {
    if (isDrAuthorized()) {
      populateDrTeams();
      window.renderDutyRosterList();
    }
  });
})();
