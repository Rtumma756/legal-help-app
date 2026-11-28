# Legal Help App — Ontario Civil Litigation Guide

Direction and organisation for people in Ontario facing civil litigation. **Not legal advice, not a lawyer.**

## What it does

- **Start here** — a defence-deadline calculator (20/40/60-day tracks, +10 days via Form 18B Notice of Intent to Defend, Ontario court holidays under Rule 3.01) that creates a case with the deadline saved; suing / not-sure paths; the problems people themselves report (NSRLP / Macfarlane findings).
- **My Case** — the tracking workspace: matters with deadlines, tasks, a chronology builder, a document index with 5–10 key-document starring, a Rule 49 settlement-offers log, a stage-by-stage cost log, a copyable lawyer-ready brief, and the first-meeting bring-list and lawyer questions. All saved in the browser (localStorage) — no backend, no account.
- **Stages** — pick what stage you are in (before anything is filed, just served, pleadings, discovery, mediation and settlement, pre-trial and trial, post-judgment, insolvency, appeal) and the process road, checklists, deadlines and "what to do now" list shape around it. The insolvency section is introductory general information only, with links to the Office of the Superintendent of Bankruptcy.
- **The Process** — which court (Small Claims limit **$50,000 since 1 Oct 2025**, O. Reg. 42/25), the 10-step defendant's road, key forms, limitation periods, and the mistakes self-represented people most often make.
- **Case Types** — nine categories of public Ontario cases with cited examples, the route taken, the outcome, and the typical pattern (a pattern, never a prediction). Every case page carries the warning that past results do not predict outcomes.
- **Costs** — fee structures, court-fee table, loser-pays and Rule 49 explained, money-saving organisation tips.
- **Free Help** — the full Ontario directory with verbatim links and phone numbers (Pro Bono Ontario hotline 1-855-255-7256, Law Society Referral via findlegalhelp.ca, Steps to Justice, JusticeNet, Legal Aid Ontario with its civil-coverage limits, clinics, CanLII, 211).

## Facts

All facts come from deep research on Canadian and Ontario civil litigation, researched **28 Nov 2026**. Key facts are date-stamped in the app; court fees index to inflation from 1 Jan 2027 and must be re-checked. Case facts rest on secondary summaries citing CanLII (direct CanLII fetches returned HTTP 403 on 28 Nov 2026) — re-verify each citation on CanLII before relying on a case page.

## Tech

Next.js 16 + React 19 + TypeScript (strict) + Bootstrap 5.3.8. No environment variables, no secrets, no API keys, no live fetching — facts are static content dated 28 Nov 2026.

```bash
npm install
npm run build
npm start
```

Deploy: import this repo into Vercel (Hobby plan is fine). No environment variables needed.
