# Phase 1 private authentication — setup and validation

## What this change does

- Adds a server-side Cloudflare Access JWT verifier in `auth.js`.
- Adds `GET /api/private/session`, which returns only the authenticated, active company user's basic profile.
- Requires a valid Access JWT signature, exact issuer, configured application audience, expiry, and optional not-before checks.
- Looks up company authorization in KV by normalized email. The browser cannot assign its own role.
- Enables only the `CEO`, `HR`, and `Accountant` roles in this phase.
- Fails closed if required authentication configuration is missing.

## What this change does not do

- It does not secure the legacy `/api/store` endpoint, media upload, or public media routes.
- It does not replace the existing browser-side login screens.
- It does not create employee accounts, send OTPs, or activate accounts.
- It does not migrate any existing KV data or sync callers.
- It is not production-ready until the configuration and tests below are completed.

## Required Worker configuration

Set these as Worker runtime variables (not in Git):

1. `ACCESS_TEAM_DOMAIN`: the exact Cloudflare Access team domain, without a path (for example, `team-name.cloudflareaccess.com`).
2. `ACCESS_AUD`: the AUD tag shown in the matching Cloudflare Access application's details.

Do not guess either value. Use the exact values from the Cloudflare Zero Trust dashboard. The code expects the issuer to be `https://` plus the configured team domain.

## Company account KV record

For each approved company account, create a KV entry with key:

```
amarnath_solar_company_user_<lowercase-email>
```

Value example (replace placeholders; never commit real employee records):

```json
{
  "status": "active",
  "role": "CEO",
  "employeeId": "EMP-0001",
  "displayName": "Approved user"
}
```

Only create records after verifying the employee and approving their role. Use `status: "suspended"` to block an account. Supported roles for this phase are exactly `CEO`, `HR`, and `Accountant`.

## Safe validation before deployment

Run these checks in a non-production Worker environment:

- Missing `ACCESS_TEAM_DOMAIN` or `ACCESS_AUD`: `GET /api/private/session` must return 503.
- No `Cf-Access-Jwt-Assertion` header: return 401.
- Invalid signature, wrong issuer, wrong AUD, expired token, or future `nbf`: return 401.
- Valid Access identity with no company KV record: return 403.
- KV record with non-active status: return 403.
- Active record with an unsupported role: return 403.
- Active CEO/HR/Accountant record and valid Access token: return 200 with only email, role, employeeId, and displayName.
- Unknown `/api/private/*` route: return 404 after authentication.

Do not test by writing sample users into the production KV namespace. Use a separate staging namespace and a staging Access application.

## Important migration gate

The legacy `/api/store` GET/POST/PUT endpoints are still unauthenticated. Existing public forms and internal pages share that endpoint, so it must not be indiscriminately blocked or treated as secured. Before migration, map every caller, classify every key as public or private, create separate authenticated private data routes, and migrate each internal page. Disable legacy access to private records only after regression tests prove public workflows still work.

No production deployment, live KV changes, bulk sync, backup restore, or existing credential rotation is authorized by this code change.
