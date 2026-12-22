# Amarnath Solar 2.0 — Employee Registration & Approval Foundation

Status: design and implementation foundation only. This document does not claim that signup, email delivery, Cloudflare Access, or server authentication is live.

## Owner configuration

- Temporary owner/admin notification email: `brajabiswal2000@gmail.com`
- This is a notification/ownership contact only. It is not an employee credential and must not be treated as the final Cloudflare Access allowlist.
- Change this address later through a protected owner setting. Do not hard-code it into client-side JavaScript or expose it in public pages.

## Required employee journey

1. Applicant opens Employees Corner and selects Employee Registration.
2. Applicant submits required profile and employment details.
3. Applicant verifies control of their email address using a short-lived, single-use OTP.
4. Application is stored with status `pending_review`; it does not create an active staff account.
5. Authorized HR/CEO reviews the application and supporting documents.
6. Admin approves or rejects it. Approval assigns an employee ID, username, department, and role from an allowlisted set.
7. System sends a single-use, expiring activation link to the verified email address. Never email a permanent or plaintext password.
8. Employee sets their own password and signs in. The first successful activation changes the account to `active`.

## Proposed application fields

Required: full name, mobile number, email, requested department/designation, current employment status, and consent to the employee data notice.

Optional / collected only when necessary: date of birth, address, joining date, experience, emergency contact, profile photo, and supporting documents. Do not collect Aadhaar or other high-risk identity documents unless the company has a defined lawful need and secure handling process.

The applicant may request a department, but cannot assign their own role or permissions.

## Account states

- `email_verification_pending`
- `pending_review`
- `approved_activation_pending`
- `active`
- `rejected`
- `suspended`

All state changes must be performed by authenticated server-side actions and recorded in an audit log.

## Roles and authorization

- `owner`: owner-only system administration and role assignment.
- `ceo`: company-wide approved access.
- `hr`: employee applications, employee records, attendance and duty roster.
- `accountant`: payroll, TADA and finance modules.
- `attendant`: explicitly assigned operational modules only.
- `technician` / `employee`: personal profile and explicitly granted employee self-service features only.

The owner/admin contact is not itself a role grant. Role assignment must be explicit and server-validated. Never trust a role value sent by the browser.

## Security requirements before enabling signup

1. Add server-side Cloudflare Access JWT verification for the staff hostname, validating signature, issuer, audience and expiry.
2. Add a separate company session after employee activation; store only hashed password verifiers (use a vetted password-hashing implementation such as Argon2id or PBKDF2 with appropriate parameters).
3. Protect every private API route, including reads, writes, uploads, exports and backups. Client-side route hiding is not authorization.
4. Keep public website APIs separate from staff-only APIs.
5. Add rate limits, OTP/activation token hashing, short expirations, single-use tokens, CSRF protection where cookie sessions are used, secure cookie flags, and audit events.
6. Do not store passwords, OTPs, activation tokens, or email-provider secrets in KV as plaintext or in browser localStorage.
7. Use an email provider (for example, Resend or another approved transactional email service) through a Worker secret. No provider or API key is configured by this change.
8. Use private document storage with authorization checks; do not expose employee documents through public R2 URLs.
9. Preserve existing KV keys and data. Take and verify an export before any production migration or writes.
10. Test in staging with dummy accounts and verify that existing public pages, forms, admin workflows and sync continue working.

## Data model (target)

- `employee_applications`: application ID, submitted profile, verified email, status, timestamps, reviewer ID, decision note.
- `staff_accounts`: employee ID, normalized username, verified email, password hash, role, status, activation timestamp, created/updated timestamps.
- `account_tokens`: hashed token, purpose, expiry, used timestamp, account/application reference.
- `audit_events`: actor, action, target, timestamp, request metadata (minimize personal data).

Do not introduce these as live KV keys until API authentication and migration/backup behavior have been tested. D1 is the preferred eventual store for relational employee and approval records; existing KV data must remain intact during migration.

## Delivery phases

- Phase A: preserve Employees Corner; add a clear registration entry point and accessible form design.
- Phase B: secure Worker API and staff hostname; configure Cloudflare Access OTP for approved staff emails.
- Phase C: implement email verification and pending applications using a configured email provider.
- Phase D: implement authenticated admin review, role assignment and activation email.
- Phase E: implement company login, employee self-service and role-specific dashboards.
- Phase F: staging tests, backup verification, controlled production rollout and rollback.

## Acceptance criteria

- Unverified applicants cannot submit a reviewable application.
- Signup never creates an active account.
- Only authorized admins can approve, reject, assign usernames or roles.
- Applicants cannot grant themselves privileged roles.
- Activation links are single-use and expire.
- No plaintext passwords or tokens are persisted or emailed.
- Private API access is denied unless both required authentication layers and role checks pass.
- Existing employee records and current Employees Corner features remain available.
