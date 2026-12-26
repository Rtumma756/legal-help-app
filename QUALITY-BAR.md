# Legal Help App quality bar — the good aspects, kept

This file is the permanent record of what is good about the Legal Help App
(Ontario civil litigation helper) and must never be lost to a new fix.
Every item is covered by the regression suite in `tests/`, and no fix or
update ships unless the suite is green.
Last updated: Dec 5, 2026. Live: https://legal-help-app.vercel.app

## Standing rules (never drop)

1. **Direction and organisation ONLY — never legal advice.** This is the
   core rule. The app gives general information, direction and
   organisation for people facing Ontario civil (non-family,
   non-criminal) litigation. It is not a lawyer, it gives no advice
   about the user's own case, and it creates no solicitor–client
   relationship. The "Not legal advice" disclaimer is on the homepage,
   in the shared disclaimer component (`components/ui.tsx`), in the
   lawyer-ready brief export, and in every Genie answer.
2. **Genie refuses own-case advice.** Genie answers only from the app's
   own content (deadlines, limits, fees, forms, process, free help) and
   refuses conclusions about the user's own case, pointing to Pro Bono
   Ontario (1-855-255-7256) or the Law Society Referral Service
   (findlegalhelp.ca) instead (`lib/genie.ts`).
3. **Case data lives only in the user's browser.** My Case matters,
   chronology, documents, tasks and checklists are stored in
   localStorage only — no account, no backend store for case data
   (`lib/store.ts`). Genie talk transcripts live in memory only and are
   wiped on End, idle auto-end, or panel close; no persisted Genie
   history at all.
4. **Facts are date-stamped and re-checkable, never presented as
   settled law.** All facts were researched 28 Nov 2026 and are
   date-stamped in the app. Every surface that states a deadline, limit
   or fee tells the user to re-check it against Ontario.ca or e-Laws,
   or ask a lawyer, before relying on it. Court fees index to inflation
   from 1 Jan 2027 and must be re-checked.
5. **Never claim a lawyer has reviewed it.** The lawyer review pack
   (132 claims, Nov 28) is explicitly marked NOT yet reviewed by a
   lawyer, and the app must never say otherwise until a human lawyer
   has actually reviewed it. That review is the user's move.
6. **Honest change tracking — no fake live feed.** The What's Changed
   list is updated by hand, not a live feed, and says so in the app.
   There is NO automatic daily fact-check in code: the daily
   fact-check job's `refreshFacts` action has no implementation and no
   live source behind it (`lib/changes.ts`). A change can happen
   without appearing in the app — never imply otherwise.
7. **Keep it simple and phone-sized.** Short screens, one thing at a
   time, visuals over paragraphs, mobile-fit (Nov 29 UI clean-up).
   No paywall, no account, no sign-in.
8. **Dashboard quality benchmark (user, Dec 5, 2026).** The ChatGPT
   "Matter financial intelligence" dashboard
   (`~/workspace/docketca/DOCKETCA-MATTER-PAGE-REVIEW.md`,
   `~/workspace/docketca/DOCKETCA-FINANCIAL-INTELLIGENCE.md`) is the
   quality bar for every screen, dashboard, report and transition in
   this app: clean typography and hierarchy, generous spacing,
   restrained colour (one accent + muted neutrals, colour never the
   only signal), a visible value on every bar/segment, axes with
   units, every label fully legible at 390px (no truncated labels, no
   dropped chart labels, no clipped pills, no overflow), every figure
   computed live from the underlying data (never hard-coded showcase
   numbers), smooth transitions between screens and states. A chart
   that drops labels or a table that clips a column fails the bar,
   wherever it appears. Audit findings Dec 5, 2026 (fixed, commit
   pending): the Costs hourly-rate chart was an SVG in a 340-unit
   viewBox stretched to full width — labels rendered ~3x too large on
   desktop — rebuilt as HTML/CSS range bars computed from the same
   parsed ranges as the table; the Costs hourly + court-fee tables and
   the My Case Documents table clipped a column at 390px (horizontal
   scroll) — all three now stack into labelled cards at ≤575px
   (`.table-stack-sm`); long carousels (10+/19 dots) wrapped into
   ragged rows at 390px — dots now hide on phones when count > 8
   ("Step x of n" + progress bar remain); search/form placeholders
   that truncated at 390px shortened; tab switches and carousel steps
   fade in; favicon added (was a 404 on every load). Verified by
   code review + headless-Chromium renders at 390px and 1280px of all
   10 tabs and all 7 My Case sub-tabs with a seeded case.

## Proven good (with evidence)

1. **Homepage loads and states the deal up front.** Confirmed by live
   browser check Nov 28, 2026 (title "Legal Help App — Ontario Civil
   Litigation Guide", heading "You don't need to know the law. You
   need to know what to do next.", disclaimer visible) and curl HTTP
   200; re-fetched Dec 3, 2026 — homepage live with disclaimer,
   deadline calculator and stage picker visible. **Dec 6, 2026: the
   root URL is now the landing page (hero) and the app itself lives at
   /app, one click away via "Open the app"** — the heading, disclaimer
   and deadline calculator now live at /app, unchanged; the hero at /
   reuses the same heading and carries the disclaimer, the free note,
   how-it-works in 3 steps, and a closing CTA. See item 13.
2. **Defence-deadline calculator.** 20 days served in Ontario, 40 days
   elsewhere in Canada/US, 60 days elsewhere; +10 days via Form 18B
   Notice of Intent to Defend; Rule 3.01 counting (excludes day of
   service, rolls forward off holidays). In `lib/deadlines.ts`,
   visible on the live homepage Dec 3.
3. **9-stage picker.** Nine stages (before anything is filed through
   appeal, including insolvency as introductory general information
   only) shape the process road, checklists, deadlines and "what to do
   now" list (`lib/stages.ts`; live homepage shows "Step 2 of 9").
4. **My Case workspace + structured case organizer (Dec 2).** The
   assessment's most valuable addition, built by upgrading the existing
   My Case workspace rather than a second organizer (user chose
   "Build the case organizer first", Dec 2, 08:41; commit `a0c0083`,
   confirmed live Dec 2). Five fields per event — what happened, when,
   who was involved, supporting documents, response/action followed —
   date-ordered timeline, two-way document linking, evidence checklist
   (have / still missing) with a missing badge, deadlines computed
   from any event date with source references, and the brief export
   including all of it. Old stored entries still load (new fields
   optional).
5. **Court Forms guided picker (Dec 2, commit `8617bf8`).** Guided
   picker by situation (8 situations, 20 verified forms), stage
   filter, global search, per-form detail with deadline, fee where
   verified, where to get it, what to have ready, and source. Forms
   the research did not verify are listed as not covered, not omitted.
   Linked from the stage picker, the Process tab, and My Case events.
6. **Hearing Prep checklist (Dec 2, commit `8617bf8`).** How the day
   runs (Superior trial, pre-trial, Small Claims settlement conference
   and trial, mediation), what to bring as a per-case checklist saved
   in localStorage, practice notes, lawyer questions, mistakes to
   avoid. The brief export gains a hearing-preparation section.
7. **What's Changed page (Dec 2, commit `8617bf8`).** Versioned local
   list of legislation and court-rule changes, newest first, status
   badges, sources — with the honest note that it is updated by hand,
   not a live feed.
8. **Key figures, as researched 28 Nov 2026.** Small Claims limit
   $50,000 since 1 Oct 2025 (O. Reg. 42/25); Limitations Act, 2002 —
   2 years from discovery, 15-year ultimate period; Simplified
   Procedure up to $200,000; filing fees claim $243 / defence $194 /
   trial record $859.
9. **Free-help directory.** Full Ontario directory with verbatim links
   and phone numbers: Pro Bono Ontario hotline 1-855-255-7256, Law
   Society Referral via findlegalhelp.ca, Steps to Justice, JusticeNet,
   Legal Aid Ontario with its civil-coverage limits, clinics, CanLII,
   211.
10. **Lawyer review pack (Nov 28).** 132 individually numbered claims,
    each with source URL and verification status, grouped by app
    section, at `~/workspace/your_files/legal-help-app-lawyer-review-pack/legal-help-app-lawyer-review-pack.md`.
    Includes a cover note (general information only, not legal advice,
    no solicitor–client relationship, NOT yet reviewed by a lawyer),
    the seven known gaps up front, and a sign-off block. Actual lawyer
    review still pending — his move.
11. **Genie Talk-only voice helper (Nov 29, commit `c04e05a`).**
    Talk-only panel: no text input, no chips, no Type mode. Gemini
    Live first with browser-voice fallback; plain notice when no voice
    path works. Rule-based answers from the app's own content, always
    with the disclaimer. English only.
12. **Computed figures reconcile (Dec 5 audit, seeded case).** My
    Case Costs stat cards are computed from the case's own cost
    entries and reconcile exactly ($77.00 court fees + $0.00 lawyer
    fees + $42.50 disbursements = $119.50 total recorded); deadline
    countdown pills ("in 5 days") are computed from the stored dates;
    evidence counts ("2 have · 0 still missing") and the key-documents
    count ("3 / 10 key documents starred") are computed from the
    case data. The Costs hourly chart is computed from the same
    parsed ranges as its table. No showcase numbers anywhere.
13. **Landing page front door (Dec 6, 2026).** W6 pattern
    (`~/workspace/design-templates/TEMPLATES.md`): sticky nav, hero
    with the app's own headline + "Open the app" CTA into /app, proof
    figures from the app's researched facts ($50,000 limit, 20 days,
    9 stages, Pro Bono Ontario hotline), how-it-works in 3 steps,
    six short feature cards, the free note (no account, no sign-in,
    no paywall), closing CTA, minimal footer. Direction and
    organisation only — the hero never promises legal advice or a
    lawyer's review ("no lawyer has reviewed it" is stated in the
    footer). Entrance animates (fade + rise, staggered) and is off
    for reduced motion. The app itself is untouched at /app: same
    screens, data, seed and entry flow, same 3-step UI inside.

14. **API rate limiting (Dec 25, 2026 — Preview/local until promoted).**
    Free in-app sliding-window limiter (`lib/rate-limit.ts`, zero new
    dependencies) on both spend routes: token mint 10/min + 60/hour
    per IP (300/hour per instance), TTS 30/min + 300/hour per IP
    (1000/hour per instance). Over-limit gets an honest 429
    `too_many_requests` + `Retry-After` before any upstream call,
    distinct from the upstream free-tier 429; Genie already maps it
    to its plain fallback note. Per-instance in-memory only (cold
    starts reset, warm instances each count) — an abuse brake, not a
    billing guarantee. Gate: `npm run rate-limit` (unit + repo) and
    `node scripts/rate-limit-check.mjs --integration` after a build
    (local stub upstream, fake key, no spend).

## Known gaps (do not hide, do not silently "fix" by inventing)

- CanLII case citations rest on secondary summaries (direct CanLII
  fetches returned HTTP 403 on 28 Nov 2026) — re-verify each citation
  on CanLII before relying on a case page.
- LAO thresholds are 2020 figures.
- Defamation 6-week notice unverified.
- Two extra unverified items are flagged as claims 4.5 and 6.5 in the
  review pack (Mar 2025 LAO duty-counsel threshold $45,440; proposed
  3-year limitation period).
- No automatic daily fact-check exists in code (see standing rule 6).
- Human lawyer review still pending.

## Process rule (user, Dec 3)

New fixes must never compromise the basics. Regression test cases run
after EACH fix or any update to hold the good aspects above. The suite
is the gate: **no fix or update ships unless the regression suite is
green.**

Run it with: `npm run regression` (build + smoke check), or
`npm run smoke` for the live/content checks alone. The checklist in
`tests/regression-checklist.md` covers every item above, including the
phone-test items that cannot be automated.

## Preview/production data isolation (Dec 26, 2026 — Preview/local only)
- Matters, stage, calculator and theme (`lib/store.ts`) go through
  `lib/data-env.mjs` wrappers, namespaced by Vercel's injected `VERCEL_ENV`
  (baked as `NEXT_PUBLIC_DATA_ENV`; never client input/hostname). Production
  keeps legacy `lha-*` keys byte-for-byte (no migration); Preview/
  Development use `<key>:preview` / `<key>:development`; ambiguous env
  fails closed — nothing read/written, banner shown. Direction and
  organisation only, never legal advice — banner repeats it.
- Gate: `npm run test:isolation`. Probes seeding legacy keys must run
  against a `VERCEL_ENV=production` build or seed `:preview` keys.
