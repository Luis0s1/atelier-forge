# SKILL: LGPD, BRAZILIAN CDC, AND PUBLIC ACCESS AUDIT

Load for any product with users, forms, cookies, payments, or accounts, and whenever Brazilian users are served. This is an engineering checklist, not legal advice. Recommend a qualified Brazilian attorney for final review of policies and contracts.

## 1. Mandatory Legal Checklist (LGPD, CDC, App Stores)

- **Privacy policy:** explicitly list data collected, purpose and legal basis for each use, retention period, cookies, analytics tools (PostHog, GA), and third-party SDKs and processors. Name the controller and give a contact channel for the data protection officer (encarregado).
- **Data subject rights (LGPD Art. 18):** provide a working way to request confirmation of processing, access, correction, anonymization or deletion, portability, and revocation of consent.
- **Terms of use and refunds:** clear rules, a clause on moderation and removal of third-party content, and the **right of withdrawal (CDC Art. 49)**: 7 days for purchases made at a distance.
- **Account deletion and simple cancellation:** a functional in-product button or flow to permanently delete the account and data (subject to legal retention duties), plus easy subscription cancellation with no dark patterns.
- **Identification:** show the company's CNPJ and responsible entity in the footer or terms. Include an unsubscribe link in every marketing e-mail.
- **Zero dark patterns:** no hidden fees, no fake scarcity or countdowns, no pre-checked consent boxes, no hard-to-find cancel path.
- **Cookies and consent:** do not set non-essential cookies or trackers before consent. Reject must be as easy as accept.
- **Security incidents:** have a documented process to notify the ANPD and affected users when an incident may cause relevant risk.
- **App Store and Play Store:** privacy labels or data-safety forms match real behavior, and in-app account deletion exists where the store requires it.

## 2. Access Control Matrix: Unauthenticated vs. Authenticated

When auditing or designing any application with login, separate permissions strictly. Deny by default. Every row is enforced on the **server**; hiding a button in the UI is not access control.

| Resource | Unauthenticated (public visitor) | Authenticated user | Admin |
| :--- | :--- | :--- | :--- |
| Public pages: `/`, `/about`, `/pricing`, `/blog`, `/privacy`, `/terms` | Allowed | Allowed | Allowed |
| Discovery files: `/robots.txt`, `/sitemap.xml`, `/llms.txt`, public assets | Allowed | Allowed | Allowed |
| `POST /auth/login`, `/auth/register`, `/auth/forgot-password`, contact form | Allowed, with rate limit and CAPTCHA | Allowed (redirect away from login) | Allowed |
| Public read of records marked `is_public = true` (through RLS) | Allowed; never expose e-mails, internal IDs, or tokens | Allowed | Allowed |
| Dashboard and private pages | **Blocked: `401`** | Own data only | Allowed |
| `/api/user/*` (own profile, settings, data export, delete account) | **Blocked: `401`** | Own resources only (Anti-IDOR enforced) | Allowed with audit log |
| Other users' records | **Blocked: `401`** | **Blocked: `403` or `404`** | Allowed with audit log and justification |
| Private uploads and signed URLs | **Blocked: `401`** | Own files only | Allowed with audit log |
| `/admin/*` | **Blocked: `401`** | **Blocked: `403`** | Allowed (with MFA recommended) |
| Internal webhooks and cron endpoints | **Blocked** unless a verified signature or secret is present | Blocked | Blocked (machine access only) |
| Writes of any kind (create, update, delete) | **Blocked** except public forms listed above | Own resources only | Allowed with audit log |

Status codes: `401 Unauthorized` when not logged in, `403 Forbidden` when logged in without permission, and `404` when revealing that a resource exists would itself leak information.

Audit procedure:
1. List every route and API endpoint (do not rely on the UI).
2. Call each one with no credentials, with a normal user's credentials, and with another user's resource ID. Record the status code in each case.
3. Compare against the matrix. Every mismatch is a finding.
4. Confirm public read endpoints return only the fields intended to be public.
5. Do not report that the audit was done unless these calls were actually made.
