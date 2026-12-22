# Amarnath Solar — Phase 1 Security Implementation Plan

Status: implementation design; not deployed
Branch: feature/employee-registration-foundation

## Operating rule

This plan authorises repository-side work on the development branch only. It does not authorise production deployment, destructive data operations, KV namespace changes, backup replacement, credential rotation, or changes to live Cloudflare routes without a verified rollback and staging test.

## Current verified source risks

- `GET /api/store` returns every allowlisted KV record without authentication.
- `POST /api/store` and `PUT /api/store` write allowlisted records without authentication.
- The same endpoint is used by the browser sync bridge for public and internal site data, so protecting it wholesale would likely break public forms and portal sync.
- `POST /api/media/upload` is unauthenticated when the R2 binding exists.
- `cloud-sync.js` automatically pulls cloud values into localStorage, pushes every local key, and can restore a backup to KV. There is no conflict-resolution or stale-write protection.
- Browser sessionStorage/localStorage flags and passwords are not server-side authentication.

## Required architecture

### 1. Preserve public workflows

Keep the public website and public customer forms available. Do not put the entire apex website behind Cloudflare Access. Do not simply block the existing `/api/store` endpoint until every caller has been mapped and migrated.

### 2. Add a separate private API

Introduce a dedicated private API namespace, for example `/api/private/*`, for employee, attendance, payroll, role, audit, inventory and other internal records. It must fail closed when authentication configuration is missing.

The private API must:
- Validate the Cloudflare Access JWT cryptographically using the documented Access signing keys.
- Verify issuer, audience, expiry and not-before claims.
- Resolve the verified identity to an active company user on the server.
- Resolve role and permissions from server-controlled records, never from browser-supplied role fields.
- Enforce record-level and field-level access where required.
- Return no private records to unauthenticated or wrong-role callers.
- Apply request-size limits, input validation, rate limiting and safe error handling.

### 3. Separate public and private data

Create an explicit key/record classification before migrating any callers:
- Public-readable website content.
- Public-submittable customer enquiries and applications.
- Private employee and operational records.
- Restricted finance/payroll/credential/audit records.

Do not return a mixed object containing all categories. Public endpoints should expose only explicitly public fields and should accept only narrowly validated public submissions.

### 4. Migrate callers gradually

Before switching any endpoint:
1. Inventory every `fetch('/api/store')`, `setStore`, pull, push, export and restore caller.
2. Assign each call to public or private data.
3. Move private portal reads/writes to the private API.
4. Remove full-store pull/push from normal browser operation.
5. Make backup export and restore owner-only, authenticated and auditable.
6. Add optimistic concurrency/version checks or per-record writes to prevent stale overwrites.
7. Keep the old endpoint temporarily only for the explicitly classified public data, then remove private-key access from it.

### 5. Account lifecycle

Use the agreed staged workflow:
- CEO, HR and Accountant accounts first.
- Admin-created/approved accounts only; no self-assigned roles.
- Verified email and one-time activation link.
- User sets their own password; never email plaintext passwords.
- Server-side session revocation and account suspension.
- Add technicians and other employee roles only after the first roles pass security testing.

The existing Cloudflare Access gate on `staff.amarnathsolar.in` is an additional entry gate, not a substitute for API authorization. Access protection of the staff hostname alone does not protect private API requests sent to the public hostname.

## Required configuration (do not guess)

Before enabling JWT validation in production, confirm the exact Access team issuer/domain and the Access application AUD tag for the private API. Store configuration as Worker environment variables/secrets, never in source control. Do not invent an audience value or accept an unverified JWT.

## Test gates

A staging build must demonstrate:
- No token: private GET/POST/PUT denied.
- Invalid signature, wrong issuer, wrong audience, expired token: denied.
- Valid Access identity with no active company account: denied.
- Active HR: permitted HR actions only.
- Active Accountant: permitted finance actions only; no HR-only personal data.
- Active CEO: permitted owner actions.
- Suspended/revoked account: denied.
- Public pages and customer enquiry forms still work.
- Media uploads require authorization and validated image type/size.
- Existing data counts and totals match the read-only backup after any migration.
- Backup restore tested in non-production before any production restore.

## Explicitly out of scope until separately verified

- Deploying a Worker or changing production routes.
- Changing or recreating the existing KV namespace.
- Bulk KV writes, backup restore or data migration.
- Deleting old scripts, assets or data keys.
- Replacing current public website sync before caller mapping.
- Assuming Access application configuration or JWT audience from the hostname alone.

## Completion criteria

Phase 1 is complete only after the private API is implemented, all private callers are migrated, automated authorization tests pass, public flows are regression-tested, and a staging deployment has been verified. Production promotion requires a separate explicit review of the diff, backup and rollback plan.
