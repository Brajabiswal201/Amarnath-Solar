// ================= UNIFIED CLOUDFLARE WORKER: STATIC WEBSITE + /api/store KV SYNC =================
const ALLOWED_KEYS = new Set([
  "amarnath_solar_surveys_v6", "amarnath_solar_leads_v6", "amarnath_solar_careers_v6",
  "amarnath_solar_staff_req_v6", "amarnath_solar_projects_v6", "amarnath_solar_updates_v6",
  "amarnath_solar_hr_notices_v6", "amarnath_solar_stars_v6", "amarnath_solar_teams_v6",
  "amarnath_solar_testimonials_v6", "amarnath_solar_gallery_v6", "amarnath_solar_settings_v6",
  "amarnath_solar_admin_pass_v6", "amarnath_solar_workers_v7", "amarnath_solar_attendance_v7",
  "amarnath_solar_attendant_creds_v7", "amarnath_solar_trackers_v7", "amarnath_solar_videos_v7",
  "amarnath_solar_referrals_v7", "amarnath_solar_tickets_v7", "amarnath_solar_inventory_v8",
  "amarnath_solar_expenses_v8", "amarnath_solar_site_surveys_v8", "amarnath_solar_ledger_v8",
  "amarnath_solar_payroll_adv_v8", "amarnath_solar_dispatch_v9", "amarnath_solar_qc_reports_v9",
  "amarnath_solar_discom_pipe_v9", "amarnath_solar_tool_issues_v9", "amarnath_solar_commissions_v9",
  "amarnath_solar_suppliers_v10", "amarnath_solar_overtime_v10", "amarnath_solar_pending_reviews_v10",
  "amarnath_solar_role_creds_v10", "amarnath_solar_audit_log_v10", "amarnath_solar_duty_roster_v24", "amarnath_solar_home_banners_v25"
]);

function jsonRes(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/store") {
      const db = env && env.AMARNATH_DB;
      if (!db) {
        return jsonRes({ ok: false, mode: "unbound", error: "KV binding AMARNATH_DB not configured yet." }, 503);
      }

      try {
        if (request.method === "GET") {
          const data = {};
          const keysArr = Array.from(ALLOWED_KEYS);
          const vals = await Promise.all(keysArr.map(k => db.get(k)));
          keysArr.forEach((k, idx) => {
            if (vals[idx] !== null && vals[idx] !== undefined) {
              try { data[k] = JSON.parse(vals[idx]); } catch { data[k] = vals[idx]; }
            }
          });
          return jsonRes({ ok: true, mode: "cloudflare-kv", syncedAt: new Date().toISOString(), data });
        }

        if (request.method === "POST") {
          const body = await request.json();
          const key = body && body.key;
          if (!key || !ALLOWED_KEYS.has(key)) {
            return jsonRes({ ok: false, error: "Invalid key" }, 400);
          }
          const valStr = typeof body.value === "string" ? body.value : JSON.stringify(body.value);
          await db.put(key, valStr);
          return jsonRes({ ok: true, key, savedAt: new Date().toISOString() });
        }

        if (request.method === "PUT") {
          const body = await request.json();
          const entries = body && body.entries && typeof body.entries === "object" ? body.entries : {};
          let count = 0;
          for (const [k, v] of Object.entries(entries)) {
            if (ALLOWED_KEYS.has(k) && v !== undefined) {
              await db.put(k, typeof v === "string" ? v : JSON.stringify(v));
              count++;
            }
          }
          return jsonRes({ ok: true, count, savedAt: new Date().toISOString() });
        }

        return jsonRes({ ok: false, error: "Method not allowed" }, 405);
      } catch (err) {
        return jsonRes({ ok: false, error: String(err && err.message ? err.message : err) }, 500);
      }
    }

    // Block direct public download of Worker/config/guide files
    const blocked = new Set(["/worker.js", "/wrangler.toml", "/CLOUDFLARE_SETUP_GUIDE.txt", "/SEO_SETUP_GUIDE.txt"]);
    if (blocked.has(url.pathname)) {
      return new Response("Not Found", { status: 404 });
    }

    // Auto-rewrite legacy /css/, /js/, /assets/gallery/, /assets/ paths to flat root
    const legacyMatch = url.pathname.match(/^\/(?:css|js|assets\/gallery|assets)\/([^/]+)$/);
    if (legacyMatch) {
      const flatUrl = new URL(request.url);
      flatUrl.pathname = "/" + legacyMatch[1];
      return env.ASSETS.fetch(new Request(flatUrl.toString(), request));
    }

    // Serve all static HTML, CSS, JS, SVG, XML, TXT files via Cloudflare Workers Assets
    return env.ASSETS.fetch(request);
  }
};
