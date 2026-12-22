# Legal Help App — regression checklist

Run after EVERY fix or update, before shipping. The gate is:
**no fix or update ships unless the regression suite is green.**

- Automated part: `npm run regression` (production build + `scripts/smoke-check.mjs`:
  live homepage 200 + key strings, plus repo content invariants for every
  standing rule and proven-good item in `QUALITY-BAR.md`).
- Manual part below: items that cannot be automated without his phone.
  Mark them `[phone-test]` — never claim them verified from a desktop
  or a build log.

## Automated (covered by `npm run smoke`)

- [ ] Landing page (/) returns 200, shows "Not legal advice" disclaimer, the one-line "what it does", "Open the app" CTA into /app, 3-step how-it-works, free note; app at /app returns 200 and shows "Not legal advice" disclaimer, defence-deadline content, stage picker, $50,000 limit.
- [ ] Disclaimer component still states no solicitor–client relationship.
- [ ] Genie still refuses own-case advice and points to Pro Bono Ontario 1-855-255-7256.
- [ ] Case data still localStorage-only; Genie transcripts memory-only.
- [ ] What's Changed still honest: hand-updated, no live feed, no live fact-check source.
- [ ] Deadline tracks 20/40/60 + Rule 3.01 holiday roll-forward intact.
- [ ] $50,000 Small Claims limit (1 Oct 2025, O. Reg. 42/25); 2-year discovery / 15-year ultimate limitation periods.
- [ ] 9 stages; case organizer five fields; evidence checklist; Forms picker; Hearing Prep; free-help directory.
- [ ] Brief export still carries the not-legal-advice line.
- [ ] `npm run build` passes (typecheck via Next build).
- [ ] Benchmark invariants (smoke section [4]): hourly chart is HTML bars (no SVG viewBox), Costs + Documents tables stack at phone width with data-labels, long carousels hide dots on phones, tab/carousel fades present, favicon wired, placeholders short.

## Manual — [phone-test] (needs his phone, never claim verified otherwise)

- [ ] [phone-test] Landing page (/) fits a ~390px phone screen, no horizontal overflow; hero headline, CTA and 3 steps all legible, nothing clipped; "Open the app" reaches the app.
- [ ] [phone-test] Homepage and all tabs fit a ~390px phone screen, no horizontal overflow, short screens.
- [ ] [phone-test] Costs tab: hourly-rate chart bars line up with their labels, axis $0 / $350 / $700 legible; hourly and court-fee tables show every column with no sideways scroll.
- [ ] [phone-test] My Case → Documents: every column visible at 390px, no sideways scroll; "Why it matters" shows under its label.
- [ ] [phone-test] Long carousels (quotes, mistakes): no wrapped dot rows; "Step x of n" and progress bar show position.
- [ ] [phone-test] Tab switches and carousel steps fade smoothly, no snap.
- [ ] [phone-test] Defence-deadline calculator: enter a served date, check the computed date by hand against Rule 3.01 (weekend/holiday roll-forward).
- [ ] [phone-test] My Case: add an organizer event (what/when/who/documents/response), reload the page — it is still there (localStorage persistence).
- [ ] [phone-test] Evidence checklist: mark an item missing — the missing badge shows; brief export includes who, response, linked docs, evidence held/missing.
- [ ] [phone-test] Court Forms picker: pick a situation, open a form — deadline, fee (where verified), where to get it, and source all show.
- [ ] [phone-test] Hearing Prep checklist: tick items, reload — ticks persist (localStorage).
- [ ] [phone-test] Genie Talk-only: tap Talk, speak a question (e.g. "How long do I have to file a defence?") — answer comes back from the app's own content, with the disclaimer, and refuses any own-case advice question. Mic-denied state shows a plain message.
- [ ] [phone-test] No screen in the app gives advice about the user's own case or implies a lawyer has reviewed it.

## Manual — desktop (verifiable without his phone)

- [ ] Lawyer review pack still at `~/workspace/your_files/legal-help-app-lawyer-review-pack/` (132 claims); never edit it to claim a review happened.
- [ ] Known gaps still disclosed, not silently dropped: CanLII citations rest on secondary summaries; LAO thresholds are 2020 figures; defamation 6-week notice unverified; court fees index to inflation from 1 Jan 2027.
