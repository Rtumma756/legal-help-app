# Legal Help App — Audit Fix QA Report (Dec 22, 2026)

**Verdict: Preview ready for independent tester. NOT promoted.**
Production (https://legal-help-app.vercel.app) untouched; no env changes.
Direction/organisation only — never legal advice. Disclaimer, Genie
own-case refusal, and localStorage-only case data unchanged.

## Preview

- URL: https://legal-help-glwv3tws3-rtumma756.vercel.app
  (branch alias: https://legal-help-app-git-legal-help-audit-fix-20261222-rtumma756.vercel.app)
- Deployment: `dpl_EJnSJc2pcCTnEDNSFyWcpg325drC`, state READY,
  `target: null` (Preview — not production), built from commit `304a96b`.
- Branch: `legal-help-audit-fix-20261222` (pushed to origin).
- One Preview deployment only (low burn; Fluid CPU 75% warning noted).
  This report was committed after the Preview build (docs only, no
  redeploy), so the Preview serves `304a96b` exactly.

## Commits

1. `cc94464` — Preserve Dec 5-6 landing + /app and Genie Live work
   (previously uncommitted dirty tree: 8 modified files + untracked
   `app/app/`). Committed as-is first so no dirty work was lost.
2. `304a96b` — Audit hardening (this report's subject).
3. This QA report (docs only).

## Important finding: the dirty work was NOT live in production

The task assumed the Dec 5-6 landing + `/app` work was presumably live.
Smoke evidence disproves it: production `/app` returns **404** and the
landing checks (hero line, "Open the app" CTA, 3 steps, free note) fail
against production — production still serves the pre-landing app from
`main` (`982d013`). So this Preview is the first deployment containing
the landing page, `/app` move, and Genie Live updates. Promotion (when
separately approved) would therefore ship those features too, not just
the audit hardening — the tester should test the landing + `/app` flow
as new surface, and Rakesh should approve with that scope in mind.

## Audit fixes (commit 304a96b, 10 files)

- **Security headers / CSP on all routes** (`next.config.ts`,
  `source: "/:path*"`): CSP `default-src 'self'`;
  `script-src 'self' 'unsafe-inline' blob:` (Next inline bootstrap +
  AudioWorklet blob); `worker-src 'self' blob:` (AudioWorklet);
  `connect-src 'self' https: wss:` (Gemini Live); `style-src 'self'
  'unsafe-inline'`; `img-src/font-src/media-src` self + data/blob;
  `frame-ancestors 'none'`; `object-src 'none'`; `base-uri 'self'`;
  `form-action 'self'`. Plus `X-Content-Type-Options: nosniff`,
  `X-Frame-Options: DENY`, `Referrer-Policy:
  strict-origin-when-cross-origin`, `Permissions-Policy: camera=(),
  microphone=(self), geolocation=(), payment=(), usb=()`,
  `Strict-Transport-Security`, `Cross-Origin-Opener-Policy: same-origin`.
- **`X-Powered-By` off** (`poweredByHeader: false`).
- **CSRF + body cap on mutating `/api/*`** (new `lib/api-guard.ts`,
  wired into `POST /api/genie-live-token` and `POST /api/genie-tts`):
  `Sec-Fetch-Site: cross-site` or mismatched `Origin` → **403**
  `{error:"forbidden",reason:"cross_site_request"}`; JSON body over
  256 KB (declared or actual) → **413**. Same-origin behaviour
  preserved exactly: token route still defaults model on empty/invalid
  body; TTS route still 400s `invalid_json` on empty/invalid body and
  `text_required` on literal JSON `null`.
- **Beta label**: title `Legal Help App (Beta) — Ontario Civil
  Litigation Guide`, Beta badge on landing nav + hero eyebrow, Beta
  badge in app sidebar + topbar.
- **44px touch targets + overflow guard** (`app/globals.css` audit
  block): buttons/nav links/inputs/selects/textareas min-height 44px
  (checkbox/radio excluded; `.form-check` row 44px), carousel/topbar
  buttons raised from 38px, step dots 44px, roadmap dot hit area
  expanded via `::after` (visual dot unchanged), `html,body
  overflow-x: clip; max-width: 100%`, media `max-width: 100%`.
- **Audit tests**: `scripts/audit-check.mjs` (`npm run audit`) — repo
  invariants always; live probes when `AUDIT_BASE_URL` is set
  (GET `/`, GET `/app`, cross-site POST both routes, one oversized
  POST; no token minted, no upstream call).

## Zero-logic-diff scope

Audit commit touches only: `next.config.ts`, `lib/api-guard.ts` (new),
the two API route files (guard wiring only), `app/layout.tsx`,
`app/page.tsx`, `app/app/page.tsx` (Beta badges only),
`app/globals.css` (appended audit block), `package.json` (audit
script), `scripts/audit-check.mjs` (new). No changes to deadlines,
forms, Genie answers/refusal, voice (`lib/genie-live.ts`,
`components/Genie.tsx` untouched in the audit commit), data, stages,
or store.

## Evidence

Local (before deploy):
- `npx tsc --noEmit` — OK.
- `npm run build` — OK (Next 16.4.6; routes `/`, `/app`,
  `/api/genie-live-token`, `/api/genie-tts`).
- `npm run audit` repo-only — **33/33 PASS**.
- `AUDIT_BASE_URL=http://127.0.0.1:3217 npm run audit` (local prod
  server) — **48/48 PASS** incl. headers/Beta/disclaimer, cross-site
  403 both routes, oversized 413.
- `npm run smoke` — repo checks all PASS; **8 live-production checks
  FAIL** for the reason in the finding above (production has no
  landing/`/app` yet). 38 passed, 8 failed — the failures are the
  pre-existing production gap, not this branch. Smoke was not edited
  to hide them; after a future promotion it should go green.

Live Preview (minimal probes, one deployment):
- `AUDIT_BASE_URL=https://legal-help-glwv3tws3-rtumma756.vercel.app
  npm run audit` — **47/48 PASS**; the one failure was a transient
  `fetch failed` on the cross-site token probe. Single-probe retry
  with curl returned **403** `{"error":"forbidden",
  "reason":"cross_site_request"}`, completing the set: GET `/` 200
  with CSP (`frame-ancestors 'none'`, `worker-src 'self' blob:`,
  `connect-src 'self' https: wss:`), `microphone=(self)`, nosniff,
  no `X-Powered-By`, Beta in title/UI, disclaimer present; GET `/app`
  200 with Beta badge + CSP; cross-site POST → 403 on both
  `/api/genie-live-token` and `/api/genie-tts`; oversized (300 KB)
  POST `/api/genie-tts` → 413.

## Residuals / not claimed

- **No promotion.** Production unchanged; promotion needs independent
  tester pass + Rakesh's separate approval, with the landing/`/app`
  scope noted above.
- CSP keeps `script-src 'unsafe-inline'` (Next.js inline bootstrap)
  and broad `connect-src https: wss:` (Gemini Live) — same accepted
  residual as prior app audits; tightening needs nonce plumbing /
  endpoint pinning and live voice retest.
- Real phone/mic/Genie Live voice **not tested** here (no browser UAT
  in this round; CSP/worker/mic allowances are header-verified only).
  Tester should exercise Talk on the Preview; Rakesh's realtime
  verdict is not required for this app per standing rule, but voice
  must be tester-verified before promotion.
- 44px targets are CSS-verified, not measured on a rendered 390px
  viewport in this round; tester to confirm phone + desktop layouts,
  incl. the new landing page and `.form-check` rows.
- Facts still researched 28 Nov 2026 (deadlines/limits/fees) —
  unchanged by this audit; lawyer review pack status unchanged.
- No rate limiting added to the API routes (CSRF + body cap only, per
  audit pattern); Gemini key remains server-side only, free tier.
