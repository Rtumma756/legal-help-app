// Legal Help App — change tracking for legislation and court rules.
//
// This list is a VERSIONED LOCAL DATA FILE, updated by hand when the app's
// research is refreshed. It is NOT a live feed: the app has no live data
// source for legislative or court-rule changes, and nothing in the app
// checks Ontario.ca, e-Laws or any government site automatically. The daily
// fact-check job (legal-help-app-daily-fact-check) invokes an artifact
// action called refreshFacts, which has no implementation in this codebase
// — so there is no automatic check to rely on. To keep this list current,
// re-check Ontario.ca, e-Laws and Steps to Justice and add a dated entry
// with its source. If a change affects your case, confirm it with the
// court or a lawyer before relying on it.
//
// Every entry below comes from the deep-research report dated 28 Nov 2026
// (~/workspace/research_notes/ontario-civil-litigation-helper-20261128-1827/report.md)
// or the lawyer review pack. Statuses: "In force", "Coming into force",
// "Proposed — not law", "Reported — verify" (a secondary source only).

export const CHANGES_LAST_REVIEWED = "28 Nov 2026";

export type ChangeStatus = "In force" | "Coming into force" | "Proposed — not law" | "Reported — verify";

export interface ChangeEntry {
  date: string; // YYYY-MM-DD — the date the change took (or takes) effect
  title: string;
  what: string;
  status: ChangeStatus;
  category: string;
  source: string;
  sourceLabel: string;
}

export const CHANGE_ENTRIES: ChangeEntry[] = [
  {
    date: "2027-01-01",
    title: "Court fees index to inflation",
    what: "Superior Court fees (O. Reg. 293/92) and Small Claims fees (O. Reg. 332/16) index to inflation from 1 January 2027. Every fee in this app is a pre-indexation figure — re-check the fee before paying anything.",
    status: "Coming into force",
    category: "Court fees",
    source: "https://www.ontario.ca/page/civil-court-fees#section-4",
    sourceLabel: "Ontario.ca — Civil court fees",
  },
  {
    date: "2026-10-01",
    title: "Proposal to extend the limitation period to 3 years — NOT law",
    what: "A proposal in the Civil Rules Review to extend the basic limitation period from 2 years to 3 years had NOT become law as of October 2026. The 2-year period (Limitations Act, 2002, sections 4–5) still applies. Do not rely on the proposal.",
    status: "Proposed — not law",
    category: "Limitation periods",
    source: "https://treadstonelaw.ca/articles/limitation-periods-ontario",
    sourceLabel: "Treadstone Law — Limitation periods in Ontario",
  },
  {
    date: "2025-10-14",
    title: "Toronto civil filings go through the Ontario Courts Public Portal",
    what: "Toronto civil filings must go through the Ontario Courts Public Portal under the Consolidated Practice Direction. This point comes from a law-firm summary — verify the current portal rules before filing.",
    status: "Reported — verify",
    category: "Rules of Civil Procedure",
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    date: "2025-10-01",
    title: "Small Claims limit rises to $50,000",
    what: "The Small Claims Court limit rose from $35,000 to $50,000 on 1 October 2025 (O. Reg. 42/25 amending O. Reg. 626/00). Many guides and the Ontario Courts' own 'Steps to a Civil Case' page still say $35,000 — that is out of date. You may abandon the excess to stay in Small Claims Court.",
    status: "In force",
    category: "Small Claims Court",
    source: "https://www.ontario.ca/laws/regulation/r25042",
    sourceLabel: "O. Reg. 42/25 — e-Laws",
  },
  {
    date: "2025-10-01",
    title: "Ontario.ca Small Claims pages updated",
    what: "Ontario.ca's Small Claims pages were updated on 1 October 2025 to the new $50,000 limit and the current fees: Plaintiff's Claim $108 ($228 frequent claimant), Defence $77, motion $127, Defendant's Claim $108. These are the figures this app uses, pre-1 Jan 2027 indexation.",
    status: "In force",
    category: "Small Claims Court",
    source: "https://www.ontario.ca/page/being-sued-small-claims-court",
    sourceLabel: "Ontario.ca — Being sued in Small Claims Court",
  },
  {
    date: "2025-03-01",
    title: "Legal Aid Ontario criminal / duty-counsel thresholds raised",
    what: "Criminal and duty-counsel income thresholds were raised to $45,440 (households of 1–4) in March 2025, in effect to spring 2028. This comes from secondary sources only — verify against Legal Aid Ontario. The general civil certificate thresholds in this app are 2020 figures and also need re-checking.",
    status: "Reported — verify",
    category: "Free help",
    source: "https://www.legalaid.on.ca/",
    sourceLabel: "Legal Aid Ontario",
  },
  {
    date: "2024-12-01",
    title: "Steps to Justice Guided Pathways add Small Claims defences",
    what: "CLEO's free Guided Pathways — online interviews that fill in court forms — added responding to a Small Claims claim in December 2024: Defence (Form 9A) and Defendant's Claim (Form 10A), alongside the Plaintiff's Claim (Form 7A). No income test for information.",
    status: "In force",
    category: "Free help",
    source: "https://stepstojustice.ca/news/new-cleo-guided-pathway-responding-to-small-claims-court-cases/",
    sourceLabel: "Steps to Justice — Guided Pathway announcement",
  },
];

export const CHANGES_HOW_IT_WORKS =
  "This list is updated by hand when the app's research is refreshed — it is not a live feed. Nothing in the app checks a court or government site automatically, and the daily automatic fact-check has no live source connected, so a change can happen without appearing here. Before relying on anything in this list — or on any deadline, limit or fee in this app — re-check it against Ontario.ca or e-Laws, or ask a lawyer. If you spot a change that belongs here, it needs a dated entry with a source, added by hand.";
