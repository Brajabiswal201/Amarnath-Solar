# Amarnath Solar 2.0 — Phase 0 Security Runbook

Status: preparation and repository-side architecture review
Reviewed branch: main
Date: 2026-12-21

## Owner decisions
- A current backup has been reported as saved by the owner. Keep the original backup unchanged and retain a second copy outside the website.
- Current Cloudflare production topology is not yet confirmed.
- Required named roles: CEO, HR, Accountant, Attendant.
- Technicians do not require individual accounts in this phase.

## Findings confirmed from current source

### Worker and deployment
- `wrangler.toml` defines a Cloudflare Worker named `amarnath-solar`, entry point `worker.js`, and an Assets binding named `ASSETS`.
- It defines a KV namespace binding named `AMARNATH_DB` with an ID.
- The R2 bucket binding `AMARNATH_MEDIA` is commented out.
- This is a Worker-with-Assets configuration in the repository. The owner still needs to confirm whether this exact Worker is deployed on the production custom domain, or whether a separate Pages project is serving the domain.

### Private API exposure
- `worker.js` currently handles `GET /api/store` by returning all allowlisted KV records without authentication.
- `POST /api/store` and `PUT /api/store` accept writes to allowlisted keys without authentication.
- The allowlist contains private business keys including workforce, attendance, payroll advances, role credentials, attendant credentials, and audit log data.
- `POST /api/media/upload` accepts image uploads without authentication when R2 is bound.
- This is a production security blocker. A browser login does not protect these Worker endpoints.

### Browser-side credentials
- `admin.js` includes a fallback admin password and reads a saved password from browser localStorage.
- `config.js` contains default credential objects for attendant and HR/accountant roles.
- Role/session state is stored in browser sessionStorage. Client-side role checks can improve navigation but cannot enforce data access.
- Treat any credentials that have been used in production as potentially exposed. Do not reuse them.

### Sync and data integrity
- `cloud-sync.js` performs unauthenticated GET/POST/PUT requests to `/api/store`.
- Its pull/push behaviour can overwrite local or cloud values and has no robust per-record conflict resolution.
- Existing data should not be migrated or bulk-overwritten until a verified export and record-count comparison are complete.

## Do not do these things yet
- Do not delete old versioned JS files.
- Do not rename or move existing HTML, CSS, JS or asset paths.
- Do not change the KV namespace ID or delete/recreate the namespace.
- Do not run a full push from an old browser to the cloud.
- Do not assume that hiding a page or tab protects its data.
- Do not add passwords, API tokens, Access service tokens or private employee data to GitHub or chat.
- Do not deploy an untested authentication rewrite directly to production.

## Phase 0A — identify the actual production Cloudflare project

Owner steps:
1. Sign in to the Cloudflare dashboard.
2. Open **Workers & Pages**.
3. Check whether the production item is a Worker named `amarnath-solar`, a Pages project, or both.
4. Open the production item and inspect its **Domains & Routes** (Worker) or **Custom domains** (Pages) section. Confirm which one contains `amarnathsolar.in`.
5. For the Worker, open **Settings → Bindings** and confirm:
   - KV namespace variable name: `AMARNATH_DB`
   - Whether an R2 binding named `AMARNATH_MEDIA` exists.
   - Whether there are other production bindings not represented in this repository.
6. Open **Deployments** and note the currently active deployment and the branch/commit if shown.
7. Do not send screenshots containing secrets, tokens, personal employee records or customer data. A screenshot of the project name, domain association and binding *names* is enough.

The owner should report only:
- Production type: Worker / Pages / both
- Production project name(s)
- Does `amarnathsolar.in` point to Worker or Pages?
- Binding names present (names only, no values)
- Is Cloudflare Access already configured? yes/no/unsure

## Phase 0B — immediate protection

Preferred controlled path:
1. Create a Cloudflare Access application for the internal portal/API host or route.
2. Restrict it to the owner's approved identities and require strong authentication (MFA).
3. Configure Access policies for the four human roles. If the company uses one shared email identity today, create named individual identities before relying on role-specific access.
4. Protect private API routes, not just the HTML pages. Public website forms and public read-only content must remain separately available.
5. Ensure the Worker validates the Access JWT (signature, issuer, audience, expiry) or use a documented, equivalent server-side authentication provider. Merely checking that a request contains a header is not sufficient.
6. Never trust a role supplied by the browser. Resolve the user's identity and role server-side.
7. Restrict CORS to the exact production origin where cross-origin calls are actually required; do not use CORS as authentication.
8. Protect upload routes with authentication, MIME/size validation, rate limiting and safe object-key generation.

Do not simply put the entire website behind Access: that would make the public customer website unavailable. Public pages and internal portal/API access must be separated.

## Phase 0C — target role permissions

| Capability | CEO | HR | Accountant | Attendant |
|---|---:|---:|---:|---:|
| Company overview | Full | Limited | Limited | Attendance view |
| User and role administration | Full | No | No | No |
| Employee profiles | Full | Manage | Read limited | Attendance-only |
| Attendance | Full | Manage | Read | Mark/view as assigned |
| Leave and duty roster | Full | Manage | Read | Assigned roster |
| Payroll | Full | Prepare/review | Manage/payments | No |
| TADA and expenses | Full | Submit/review staff claims | Manage | Submit own claim |
| Inventory | Full | View/issue approval | View costs | Issue/return as assigned |
| Audit history | Full | HR-relevant | Finance-relevant | Own actions only |
| Website CMS | Full | No | No | No |

This is a proposed starting matrix; the owner must approve it before enforcement. Sensitive employee fields should be minimised even for roles with broad access.

## Phase 0D — technical implementation order after topology confirmation

1. Implement server-side login/session management and logout/revocation.
2. Add server-side role middleware and per-route permissions.
3. Split public form endpoints from private company data endpoints.
4. Remove fallback passwords and browser-stored credential checks; rotate any old credentials.
5. Protect media uploads and private file access.
6. Add audit events for login, failed login, record create/update/delete, exports and role changes.
7. Add rate limits and request size limits.
8. Add automated tests for unauthenticated, wrong-role and authorised requests.
9. Verify that public enquiry forms, website pages and media continue working.
10. Deploy to a staging/preview environment, test, then promote to production.

## Data migration and backup checks

Before any schema or storage change:
- Keep the original JSON backup read-only.
- Make a second copy outside the production account.
- Confirm the backup includes expected keys and valid JSON.
- Compare record counts for employee, attendance, payroll, inventory, expenses, ledger and other business collections.
- Test restore into a non-production environment.
- Never use a stale browser's full-push action as a migration mechanism.

## Phase 0 acceptance criteria

Phase 0 is complete only when:
- Unauthenticated requests cannot read or write private records.
- HR cannot access CEO-only settings or role administration.
- Accountant cannot access HR-only personal data beyond approved finance needs.
- Attendant cannot access payroll or employee credential records.
- Public website pages and public customer enquiry flows still work.
- Upload endpoints are protected and validated.
- Backup restore is tested.
- Audit events are recorded for sensitive actions.
- Staging tests pass before production deployment.

## Current implementation status

This runbook records confirmed source-level risks and the safe order of work. It does not claim that production authentication has already been installed. The Cloudflare production topology and Access configuration must be confirmed before a safe, working authentication implementation can be deployed. The current unauthenticated API must be treated as exposed until that work is completed.
