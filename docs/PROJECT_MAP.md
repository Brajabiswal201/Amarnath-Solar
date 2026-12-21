# Amarnath Solar — Project Map & Improvement Plan

Last reviewed: 2026-12-21
Repository: https://github.com/Brajabiswal201/Amarnath-Solar
Current branch reviewed: main

## Purpose

This repository currently combines two products:
1. The public Amarnath Solar website for customers, enquiries, services, projects and careers.
2. An internal company operations portal for administration, HR, attendance, duty allocation, accounting, payroll/TADA, inventory and content management.

The recommended direction is to keep one repository and one coherent product, but clearly separate public website code, internal portal code, shared utilities and Cloudflare backend code.

## Current file map

### Public website
- `index.html` — homepage and main customer entry point.
- `about.html`, `services.html`, `projects.html`, `gallery.html`, `contact.html`, `careers.html` — public pages.
- `app.js` — public-page behaviour, calculator, forms, projects, teams and gallery rendering.
- `v7-features.js`, `v8-public.js`, `v9-public.js`, `v10-public.js` — successive public feature layers.
- `cms-engine.js` — dynamic website content and CMS behaviour.
- `style.css`, `animations.css`, `home-premium.css` — styling.
- `layout.js`, `i18n.js`, `animations.js` — shared layout, language and motion behaviour.
- `logo.png`, `logo.svg`, `assets/gallery/` and root-level SVGs — brand and gallery assets.
- `manifest.json`, `sw.js`, `robots.txt`, `sitemap.xml` — PWA and search configuration.

### Internal operations portal
- `admin.html`, `admin.js` — main administrative portal.
- `admin-v7.js` through `admin-v10.js` — successive admin feature layers.
- `employees.html` — employee records and workforce view.
- `hr.html` — HR and operations portal.
- `accountant.html` — finance and accounting portal.
- `attendant.html` — attendance marking.
- `duty-roster.html`, `duty-roster.js` — team duty planning and dispatch.
- `payroll-tada.js` — payroll, advances and travel allowance logic.
- `config.js` — shared data keys, defaults, settings, local storage helpers and shared configuration.

### Cloud and data
- `worker.js` — Cloudflare Worker routes for KV data sync, media status/upload/read and static asset delivery.
- `wrangler.toml` — Worker, static asset and KV binding configuration.
- `cloud-sync.js` — browser-to-Worker KV synchronisation and JSON backup/restore.
- Current configured data binding: KV namespace `AMARNATH_DB`.
- R2 media code exists, but the R2 binding is optional/commented in the checked-in Wrangler configuration.
- D1 is not currently configured in the inspected Wrangler file.

### Documentation
- `CLOUDFLARE_SETUP_GUIDE.txt` — deployment notes.
- `SEO_SETUP_GUIDE.txt` — SEO notes.
- This file is the central project map and phased improvement plan.

## Current architecture and key risks

### Critical — access control
The current `worker.js` handles `/api/store` GET, POST and PUT without checking a server-verified user session or role. GET returns all allowlisted KV records; POST and PUT write allowlisted records. The allowlist includes keys for employee/workforce, attendance, payroll-related data, admin password/role credentials and audit records.

The current admin login in `admin.js` checks username/password in browser JavaScript, reads the password from localStorage and includes a fallback password `amarnath123`. A browser sessionStorage flag controls the visible logged-in state. These are not secure server-side access controls.

The R2 upload route also has no authentication or upload ownership check. The media status route is public, which is generally acceptable, but upload should be protected and rate-limited.

**Action:** Do not treat the current browser login as protection for confidential employee or finance records. Before storing or continuing to use real sensitive business data, put server-side authentication and role-based authorisation in front of all private API routes. Configure credentials as Cloudflare secrets, remove the fallback password, and rotate any credentials that may have been used. Do not commit secrets to Git.

### High — synchronisation and data integrity
The browser writes to localStorage and the sync bridge sends changes to KV. A full pull can replace local values with cloud values; a full push can write many local values to KV. This is vulnerable to stale-device overwrites and concurrent edits. KV is not a relational transaction database and is not a good primary source for linked employee, attendance, payroll, inventory and ledger records.

**Action:** Back up and verify existing data first. Define a data migration plan. Use D1 for structured records and transactions, with explicit IDs, timestamps, validation and audit history. Keep KV for configuration/cache-like data if useful. Add conflict handling and visible sync status.

### High — duplicated generations
The homepage loads multiple successive public feature scripts. Admin pages similarly load several versioned admin scripts. This layering may be intentional for compatibility, but it increases coupling, duplicate event handlers and debugging effort.

**Action:** Do not delete old version files yet. First map which functions and DOM IDs they provide, then consolidate one module at a time with regression checks.

### Medium — duplicated and inconsistent assets/styles
The repository has root and subfolder CSS/asset copies, including duplicate SVG artwork and multiple style files. Legacy URL rewrites in the Worker appear to support older paths.

**Action:** Preserve current paths until references are audited. Establish one canonical asset location and update references before removing duplicates.

### Medium — documentation and deployment drift
The setup guide describes a Pages upload flow while the repository is configured as a Worker with an Assets binding. The R2 configuration is commented out. Deployment instructions should reflect the actual production Cloudflare configuration.

**Action:** Confirm the live Cloudflare deployment, bindings, routes and environment before changing Wrangler configuration.

## Recommended target structure

Do this gradually, not as a large one-time rewrite:

```text
/
  index.html
  about.html
  services.html
  projects.html
  gallery.html
  contact.html
  careers.html
  portals/
    admin/
    hr/
    finance/
    attendance/
    operations/
  assets/
    brand/
    images/
    gallery/
  css/
    tokens.css
    base.css
    components.css
    public.css
    portal.css
  js/
    core/
      api.js
      auth.js
      permissions.js
      storage.js
      validation.js
    public/
    portals/
      admin/
      hr/
      finance/
      attendance/
      operations/
  worker/
    src/
      index.js
      routes/
      middleware/
      services/
  migrations/
  docs/
    PROJECT_MAP.md
    DATA_DICTIONARY.md
    SECURITY_CHECKLIST.md
    DEPLOYMENT.md
```

This is the target, not a statement that files have already been moved. Keep the current flat paths working until every reference, route and deployment dependency has been updated.

## Simplified product navigation

### Public website
Home · Solar Solutions · Projects · Gallery · About · Careers · Contact

Primary actions: Book a Site Survey, Savings Calculator, WhatsApp/Call.

### Internal portal
1. Dashboard — daily company summary and pending actions.
2. Customers & Sales — enquiries, surveys, leads, quotations and follow-ups.
3. Projects & Operations — installations, teams, site progress, QC and dispatch.
4. Workforce — employee profiles, attendance, leave and duty roster.
5. Finance — expenses, ledger, payroll, TADA, advances and supplier dues.
6. Inventory — stock, material issue/return, tools and suppliers.
7. Website CMS — public content and gallery.
8. Reports & Settings — exports, users, permissions, backups and audit logs.

Show each user only the modules and records allowed by their role.

## Implementation order

### Phase 0 — protect and preserve
- Freeze risky feature changes.
- Export a complete JSON backup from the current admin backup feature.
- Verify the downloaded backup opens and contains expected records.
- Make a GitHub backup branch/tag before structural work.
- Secure the Worker API and replace browser-only login with server-side authentication.
- Rotate existing passwords/credentials and configure Cloudflare secrets.
- Restrict uploads and add file size/type/rate limits.

### Phase 1 — stabilise
- Test every page and portal.
- Record every script dependency and global function.
- Identify duplicate listeners, duplicate assets and dead code.
- Add a small smoke-test checklist for login, forms, calculator, roster, attendance, payroll, backup and restore.
- Fix mobile layout and navigation without changing data structures.

### Phase 2 — simplify
- Create shared CSS design tokens and reusable components.
- Create one shared API/data access layer.
- Consolidate versioned scripts module by module.
- Replace inline handlers gradually with named event bindings.
- Add consistent loading, empty, error and saved states.

### Phase 3 — reliable business data
- Design a data dictionary and D1 schema.
- Migrate one domain at a time: employees, teams, attendance, projects, inventory, expenses, payroll and ledger.
- Validate imported counts and totals against the backup.
- Add role-based permissions, audit trails and safe exports.
- Keep rollback and backup checkpoints for each migration.

### Phase 4 — productive workflows
- Employee onboarding and document checklist.
- Daily attendance and duty assignment.
- Site installation checklist with photo evidence and QC.
- Material issue/return linked to each project.
- Expense/TADA approval and payroll review.
- Customer enquiry follow-up and installation status.
- Dashboard summaries and monthly reports.

## Decisions and inputs needed from the owner

1. Confirm who should have access: CEO, HR, accountant, attendant, team leaders and technicians.
2. Confirm which records are currently real and must be preserved: employees, attendance, payroll, inventory, customer leads and accounts.
3. Confirm the live Cloudflare setup: Worker name, production route, KV binding and whether R2 is already connected. Never send passwords or API tokens in chat.
4. Export and safely retain a current backup before any data migration.
5. Decide whether technicians need individual logins or only team-leader access.

## Change policy

- No destructive bulk refactor.
- No deleting historical scripts/assets until dependencies are proven unused.
- No schema migration without a backup and a validation plan.
- No private data exposed through public API routes.
- Each phase should be committed separately with a clear message and tested before the next phase.
