[backend-sec.md](https://github.com/user-attachments/files/35558082/backend-sec.md)# SKILL: FULL-STACK ARCHITECTURE, SCALE, AND PRODUCTION SECURITY

Load for any backend, database, authentication, upload, API, or deploy work, and for security reviews.

## 1. The $0 Stack for MVP Validation

| Layer | Choice | Notes |
| :--- | :--- | :--- |
| Frontend hosting | GitHub + **Cloudflare Pages** | Global CDN, generous free tier |
| Backend, DB, realtime | **Convex** (or **Supabase** or **Firebase**) | Pick one; do not mix without a reason |
| Authentication | **Better Auth** (open source, self-hosted) | Use maintained auth, never hand-rolled crypto |
| File storage | **Cloudflare R2** | No egress fees |
| Analytics and replay | **PostHog** | Mask sensitive inputs in session replay; disclose it in the privacy policy |

Free-tier limits and pricing change. Verify current limits on each vendor's pricing page before promising "$0" to a client, and plan the first paid upgrade path.

## 2. Databases, Cache, and High Scale (10k+ users)

- **PostgreSQL** is the primary relational store. **Redis** is the cache. **pgvector** provides semantic search inside Postgres. **HyperLogLog** (about 12 KB in Redis) counts unique views approximately.
- **Three-layer cache:** Browser -> Edge/CDN -> Redis (with LRU eviction and TTL) with **active invalidation** on writes. Cache only what is safe to share. Never cache per-user private responses in a shared layer.
- **Surgical indexes:** create indexes only for columns used in filters, joins, and sorts (for example `email`, foreign keys). Do not index every column; each index slows writes and uses storage. Verify with `EXPLAIN ANALYZE`.
- **Resilience:**
  - Cache-first reads.
  - Async queues for slow work: `Producer -> Exchange -> Queue -> Consumer`, with retries, a dead-letter queue, and idempotent consumers.
  - **Circuit breaker** around external APIs (open after repeated failures, half-open probes, fast fallback).
  - Middleware pipeline order: `1) Rate limiting -> 2) Logging -> 3) Authentication -> 4) Validation -> 5) Controller`.

## 3. Production Security Audit (anti AI-generated-code attacks)

### 3.1 No secrets in the client or repository
- Private keys live only in server-side environment variables. Only publishable keys (public by design) may reach the browser.
- `.env` is in `.gitignore` from the first commit. Use secret scanning (for example `gitleaks` or GitHub secret scanning). If a secret was ever committed, **rotate it**; deleting the file is not enough.

### 3.2 Row-Level Security (RLS)
- On Postgres and Supabase, enable RLS on **every** table and write restrictive policies (deny by default). Test policies with a non-owner role.
- On stacks without RLS (for example Convex), enforce the same rule in every query and mutation function by checking the authenticated identity.

```sql
alter table public.notes enable row level security;

create policy "owner can read" on public.notes
  for select using (auth.uid() = user_id);
create policy "owner can write" on public.notes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

### 3.3 Anti-IDOR (Insecure Direct Object Reference)
Never trust an ID from the client. On the server, for every read, update, or delete, verify ownership or permission:

```javascript
const note = await db.notes.findById(req.params.id);
if (!note || note.user_id !== session.user.id) return res.status(404).end(); // 404, not 403, avoids confirming existence
```

Prefer unguessable IDs (UUIDv4 or ULID) in addition to, never instead of, authorization checks.

### 3.4 Rate Limiting and Authentication
- **Login:** maximum 5 attempts per minute per account and per IP, with progressive delay or lockout. Same limits for register and forgot-password. Use CAPTCHA on public entry endpoints when abuse appears.
- Apply rate limits to expensive routes, especially AI and file-processing endpoints (also cap spend per user).
- Hash passwords with **Argon2id** (or `bcrypt` with a cost of at least 12 if Argon2id is unavailable). Never store plaintext or reversible passwords.
- Password-reset tokens are random, single-use, stored hashed, and **ephemeral (15 to 30 minutes)**.
- Session cookies: `HttpOnly`, `Secure`, `SameSite=Lax` or `Strict`. Add CSRF protection for cookie-authenticated state-changing requests.
- **SQL injection:** use prepared statements or parameterized queries only. Never concatenate user input into SQL.
- **XSS:** escape output by default, set a restrictive Content-Security-Policy, and sanitize any HTML you must render.
- Set security headers: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and a CSP.

### 3.4a Validation
Validate every input on the server with a schema (for example Zod): type, length, format, and allowed values. Client-side validation is UX only.

### 3.5 Safe Uploads and Anti-Slopsquatting
- **Uploads:** validate **magic bytes** and the real MIME type on the server (do not trust the extension or the `Content-Type` header), enforce size limits, randomize stored file names, store outside the web root or in private buckets, and serve through signed URLs. Scan files when the risk justifies it.
- **Slopsquatting:** language models sometimes suggest package names that do not exist. Attackers register those names with malicious code. **Never install a package suggested by an AI without confirming it exists and is the official one** on `npm` or `PyPI`: check the publisher, repository link, download counts, and creation date. Pin versions and commit the lockfile. Run `npm audit` or equivalent in CI.

### 3.6 Observability
- Monitor the **4 Golden Signals:** traffic, latency, errors, saturation.
- Alert on anomalies and failed-login spikes. Plant **canary tokens** on critical secrets to detect leaks.
- Never log passwords, tokens, full card numbers, or national ID numbers.

## 4. Pre-Deploy Security Checklist

- [ ] No secret in client bundle or Git history
- [ ] RLS or equivalent authorization on every table and function
- [ ] Anti-IDOR check on every resource-by-ID route
- [ ] Rate limits on auth and expensive routes
- [ ] Server-side schema validation on every input
- [ ] Upload validation by magic bytes
- [ ] Dependencies verified, lockfile committed, audit clean
- [ ] Security headers and CSP set
- [ ] Backups configured and a restore tested
- [ ] Error pages do not leak stack traces

