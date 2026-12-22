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

---

## Fix round — guest UAT findings (Dec 22, 2026, later same day)

**Verdict: new Preview ready for independent tester re-UAT. NOT promoted.**
Production untouched; no env/migration changes. Rakesh approved the fix
round + Preview explicitly (Dec 22, 9:54 a.m. EST); promotion remains a
separate approval. Direction/organisation only — never legal advice;
Beta/disclaimer intact.

### Preview

- URL: https://legal-help-q6p473gv6-rtumma756.vercel.app
  (branch alias: https://legal-help-app-git-legal-help-audit-fix-20261222-rtumma756.vercel.app)
- Deployment: `dpl_GyHiBaYfniSh9E52fJYkBk7FdjPY`, state READY,
  `target: null` (Preview — not production), built from commit `749f52e`
  on branch `legal-help-audit-fix-20261222` (Git-triggered by the push;
  exactly one Preview deployment this round, low burn).
- This report update is docs-only and pushed with `[vercel skip]` so it
  does not trigger a second deployment; the Preview serves `749f52e`.

### Fixes (commit 749f52e, 3 files, +120/−6)

1. **Anchor headings clipped under sticky landing nav** (`app/globals.css`):
   `html { scroll-padding-top: 76px }` + `section[id] { scroll-margin-top:
   76px }` (nav ≈60px). Covers `#how` / `#features` ("What you get") /
   `#free` anchor clicks and deep-link loads, plus `#calc-section`
   scrollIntoView in /app.
2. **/app sections not deep-linkable / Back left the app**
   (`app/app/page.tsx`): hash routing for all 10 sections (Start here
   plus My Case, The Process, Case Types, Costs, Free Help, Sources,
   Court Forms, Hearing Prep, What's Changed). Canonical hashes are the
   tab ids — `#start #case #process #cases #costs #help #sources
   #forms #hearing #changes` (e.g. `/app#costs`); friendly aliases
   (`#my-case`, `#free-help`, `#court-forms`, `#hearing-prep`,
   `#whats-changed`, …) accepted on load and canonicalised. Initial
   load honours the hash; section click (incl. go-to-Forms jumps and
   matter creation) pushes a history entry; Back/Forward
   (`hashchange` + `popstate`, manual scroll restoration) restores the
   previous/next section at the top; empty/invalid hash falls back
   safely to Start here (`#start`, replaceState, no crash on malformed
   %-encoding).
3. **Regression assertions** (`scripts/audit-check.mjs`): +25 repo checks
   (scroll offset, all 9 named sections + 10 hash ids, initial-hash
   fallback, pushState on click, hashchange/popstate listeners, invalid
   hash → null) and live CSS probes for both scroll properties.

Zero logic/content change otherwise: no deadlines/forms/Genie/data/
store changes; Beta badges and disclaimer untouched.

### Evidence

- `npx tsc --noEmit` — OK. `npm run build` — OK (Next 16.4.6, routes
  `/`, `/app`, both API routes).
- `npm run audit` repo-only — **58/58 PASS** (was 33/33).
- Local prod server `AUDIT_BASE_URL=http://127.0.0.1:3218 npm run audit`
  — **75/75 PASS** incl. live CSS scroll-padding/scroll-margin, headers,
  Beta/disclaimer, cross-site 403 ×2, oversized 413.
- `npm run smoke` — **38 passed, 8 failed**, identical to the audit
  round: the 8 are the pre-existing live-production gap (production
  has no landing/`/app` yet), not this branch. Not edited to hide them.
- Live Preview `AUDIT_BASE_URL=https://legal-help-q6p473gv6-rtumma756.vercel.app
  npm run audit` — **74/75 PASS**; the one failure was the same transient
  `fetch failed` on the cross-site token probe seen in the audit round.
  Single-probe curl retry returned **403**
  `{"error":"forbidden","reason":"cross_site_request"}`, completing the
  set. Deployed `/app` JS bundle verified to contain the new code
  (`hashchange`, `popstate`, `whats-changed`, `my-case` tokens in chunk
  `3i0lz0uc70xq7.js`); deployed CSS carries both scroll offsets (audit
  live probes above).

### Re-UAT steps (independent tester, guest, no login)

1. Open the Preview landing page; click "What you get" (and "How it
   works" / "Free") in the sticky nav — each section heading must be
   fully visible below the nav, not clipped. Repeat at 390px.
2. Open `/app`, click "Costs" — URL becomes `/app#costs`, Costs shows.
   Click "Free Help" — URL `/app#help`.
3. Reload at `/app#costs` (and open it fresh in a new tab) — Costs
   section loads directly. `/app#bogus` falls back to Start here.
4. In `/app`, click Costs → Free Help → Court Forms, then browser Back
   twice — returns to Free Help, then Costs (does not leave the app);
   Forward returns toward Court Forms.
5. Spot-check Beta badge + "Not legal advice" disclaimer on `/` and
   `/app`; Talk/Genie and phone layout per the audit-round residuals.

### Residuals / not claimed

- Browser-level anchor/hash/Back behaviour is code- + bundle-verified
  here, **not** yet re-UAT'd in a real browser — that is the tester's
  round above (steps 1–4 are the pass criteria).
- Deep-link load briefly renders Start here before the hash is applied
  on mount (client component; avoids hydration mismatch).
- All audit-round residuals stand (CSP `unsafe-inline`/broad
  `connect-src`, real phone/mic/Genie voice untested, facts dated
  28 Nov 2026, no rate limiting). Promotion still needs tester pass +
  Rakesh's separate approval, with the landing/`/app` first-ship scope.
