// ================= CLOUDFLARE KV AUTO-SYNC BRIDGE + COMPLETE v11 FULL BACKUP =================
(function () {
  const API_URL = "/api/store";
  let cloudConnected = false;

  function setCloudBadge(text, isLive) {
    document.querySelectorAll(".cloud-sync-badge").forEach(el => {
      el.textContent = text;
      el.style.background = isLive ? "#dcfce7" : "#fef3c7";
      el.style.color = isLive ? "#166534" : "#92400e";
    });
  }

  // Wrap global setStore so every write persists locally AND syncs to Cloudflare KV automatically
  const _origSetStore = window.setStore;
  window.setStore = function (key, val) {
    if (typeof _origSetStore === "function") {
      _origSetStore(key, val);
    } else {
      localStorage.setItem(key, JSON.stringify(val));
    }
    if (window.location.protocol.startsWith("http")) {
      fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value: val })
      })
        .then(r => r.ok ? r.json() : null)
        .then(res => {
          if (res && res.ok) {
            cloudConnected = true;
            setCloudBadge("☁️ Cloudflare Live Synced", true);
          }
        })
        .catch(() => {});
    }
  };

  function refreshAllViewsAfterSync() {
    const fns = [
      "renderSharedLayout",
      "renderProjects",
      "renderGallery",
      "renderVideoGallery",
      "renderTwentyFieldTeams",
      "renderAttendantWorkerList",
      "refreshAdminDashboard",
      "refreshAdminV7",
      "refreshAdminV8",
      "refreshAdminV9",
      "refreshAdminV10"
    ];
    fns.forEach(fn => {
      if (typeof window[fn] === "function") {
        try { window[fn](); } catch {}
      }
    });
  }

  async function pullFromCloudflare(showToast) {
    if (!window.location.protocol.startsWith("http")) {
      setCloudBadge("💾 Local Mode (Offline Preview)", false);
      return false;
    }
    try {
      const resp = await fetch(API_URL, { method: "GET", cache: "no-store" });
      if (!resp.ok) {
        setCloudBadge("💾 Local Mode (Bind AMARNATH_DB in Cloudflare)", false);
        return false;
      }
      const res = await resp.json();
      if (res && res.ok && res.data) {
        cloudConnected = true;
        let updatedCount = 0;
        Object.entries(res.data).forEach(([k, v]) => {
          const valStr = typeof v === "string" ? v : JSON.stringify(v);
          if (localStorage.getItem(k) !== valStr) {
            localStorage.setItem(k, valStr);
            updatedCount++;
          }
        });
        setCloudBadge("☁️ Cloudflare Live Synced", true);
        if (updatedCount > 0) refreshAllViewsAfterSync();
        if (showToast) alert(`Cloudflare sync complete! (${Object.keys(res.data).length} cloud tables verified)`);
        return true;
      }
    } catch {}
    setCloudBadge("💾 Local Mode (Offline)", false);
    return false;
  }

  async function pushAllLocalToCloudflare() {
    if (!window.location.protocol.startsWith("http")) {
      alert("Please deploy this folder to Cloudflare Pages first (see CLOUDFLARE_SETUP_GUIDE.txt).");
      return;
    }
    const entries = {};
    Object.values(KEYS).forEach(k => {
      if (k === KEYS.LANG || k === KEYS.THEME) return;
      const raw = localStorage.getItem(k);
      if (raw !== null) {
        try { entries[k] = JSON.parse(raw); } catch { entries[k] = raw; }
      }
    });
    try {
      const resp = await fetch(API_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entries })
      });
      const res = await resp.json();
      if (res && res.ok) {
        cloudConnected = true;
        setCloudBadge("☁️ Cloudflare Live Synced", true);
        alert(`✅ Success! ${res.count} data tables pushed safely to Cloudflare KV Cloud Database.`);
      } else {
        alert("Cloudflare KV binding 'AMARNATH_DB' is not configured yet. Follow CLOUDFLARE_SETUP_GUIDE.txt.");
      }
    } catch {
      alert("Could not reach /api/store. Make sure the site is hosted on Cloudflare Pages.");
    }
  }

  // COMPLETE v11 FULL BACKUP EXPORT & RESTORE (COVERS ALL v6–v10 KEYS + PUSHES TO CLOUDFLARE)
  function v11ExportAllData() {
    const entries = {};
    Object.entries(KEYS).forEach(([name, storageKey]) => {
      if (storageKey === KEYS.LANG || storageKey === KEYS.THEME) return;
      const raw = localStorage.getItem(storageKey);
      if (raw !== null) {
        try { entries[storageKey] = JSON.parse(raw); } catch { entries[storageKey] = raw; }
      }
    });
    const payload = {
      exportedAt: new Date().toISOString(),
      version: "v11-cloudflare",
      company: getSettings().companyName,
      entries
    };
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" }));
    a.download = "amarnath-solar-v11-full-backup-" + getTodayISO() + ".json";
    a.click();
  };

  function v11ImportBackupJSON(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const data = JSON.parse(reader.result);
        const restored = {};
        if (data.entries && typeof data.entries === "object") {
          Object.entries(data.entries).forEach(([k, v]) => {
            const str = typeof v === "string" ? v : JSON.stringify(v);
            localStorage.setItem(k, str);
            restored[k] = v;
          });
        } else {
          // Backward compatibility with v6–v8 backups
          const map = {
            settings: KEYS.SETTINGS, attendantCreds: KEYS.ATTENDANT_CREDS, surveys: KEYS.SURVEYS,
            leads: KEYS.LEADS, careers: KEYS.CAREERS, staffRequests: KEYS.STAFF_REQUESTS,
            projects: KEYS.PROJECTS, gallery: KEYS.GALLERY, videos: KEYS.VIDEOS,
            hrNotices: KEYS.HR_NOTICES, stars: KEYS.STARS, teams: KEYS.TEAMS,
            updates: KEYS.UPDATES, testimonials: KEYS.TESTIMONIALS, workers: KEYS.WORKERS,
            attendance: KEYS.ATTENDANCE, trackers: KEYS.TRACKERS, tickets: KEYS.TICKETS,
            referrals: KEYS.REFERRALS, inventory: KEYS.INVENTORY, expenses: KEYS.EXPENSES,
            siteSurveys: KEYS.SITE_SURVEYS, ledger: KEYS.LEDGER, payrollAdvances: KEYS.PAYROLL_ADVANCES
          };
          Object.entries(map).forEach(([prop, k]) => {
            if (data[prop] !== undefined) {
              localStorage.setItem(k, JSON.stringify(data[prop]));
              restored[k] = data[prop];
            }
          });
        }
        refreshAllViewsAfterSync();
        if (cloudConnected) {
          await fetch(API_URL, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ entries: restored })
          }).catch(() => {});
        }
        alert("✅ Full Backup restored successfully" + (cloudConnected ? " and synced to Cloudflare Cloud!" : "!"));
      } catch {
        alert("Invalid backup JSON file.");
      }
    };
    reader.readAsText(file);
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.exportAllData = v11ExportAllData;
    window.importBackupJSON = v11ImportBackupJSON;
    pullFromCloudflare(false);
  });

  window.pullFromCloudflare = pullFromCloudflare;
  window.pushAllLocalToCloudflare = pushAllLocalToCloudflare;
})();


// ================= v30 CLOUDFLARE R2 EXTERNAL MEDIA CLOUD UPLOADER =================
window.uploadMediaToCloud = async function (dataUrl, folder = "gallery") {
  if (!dataUrl || typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/")) {
    return { url: dataUrl, storage: "direct" };
  }
  try {
    const res = await fetch("/api/media/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dataUrl, folder })
    });
    if (res.ok) {
      const json = await res.json();
      if (json && json.ok && json.url) {
        return { url: json.url, storage: "cloudflare-r2", key: json.key };
      }
    }
  } catch (_) {}
  return { url: dataUrl, storage: "kv-fallback" };
};

window.checkR2MediaStatus = async function () {
  const badge = document.getElementById("r2MediaStatusBadge");
  if (!badge) return;
  try {
    const res = await fetch("/api/media/status");
    const json = res.ok ? await res.json() : null;
    if (json && json.r2Connected) {
      badge.innerHTML = '<span style="display:inline-flex;align-items:center;gap:6px;background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;padding:5px 12px;border-radius:999px;font-size:0.78rem;font-weight:700;">☁️ Cloudflare R2 Media Cloud: Active (10 GB Free — Photos auto-stored in R2)</span>';
    } else {
      badge.innerHTML = '<span style="display:inline-flex;align-items:center;gap:6px;background:#fffbeb;color:#92400e;border:1px solid #fde68a;padding:5px 12px;border-radius:999px;font-size:0.78rem;font-weight:700;">☁️ Cloudflare R2 Ready: Bind R2 bucket <code>AMARNATH_MEDIA</code> in Cloudflare Worker Settings to store photos in R2 (currently safe auto-compressed fallback)</span>';
    }
  } catch (_) {}
};

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("r2MediaStatusBadge")) window.checkR2MediaStatus();
});
