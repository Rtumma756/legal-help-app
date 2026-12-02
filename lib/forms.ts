// Legal Help App — court form guidance.
// Direction and organisation only — NEVER legal advice.
//
// Every entry below comes from the deep-research report dated 28 Nov 2026
// (~/workspace/research_notes/ontario-civil-litigation-helper-20261128-1827/report.md)
// and the lawyer review pack (132 claims). Nothing here was invented.
// Fees are pre-1 Jan 2027 indexation figures — re-check after that date.
// Where the research did not verify a fee or a deadline, the entry says so
// instead of guessing. Forms the research did not cover are listed in
// FORMS_NOT_COVERED, not silently omitted.

import type { StageId } from "./types";

export interface FormGuide {
  form: string;
  name: string;
  court: "Superior Court" | "Small Claims Court";
  when: string;
  deadline?: string;
  fee?: string;
  feeNote?: string;
  getIt: string;
  ready: string[];
  guidedPathway?: boolean;
  stages: StageId[];
  source: string;
  sourceLabel: string;
}

export const FORM_GUIDES: FormGuide[] = [
  {
    form: "7A",
    name: "Plaintiff's Claim (Small Claims)",
    court: "Small Claims Court",
    when: "Starts a Small Claims Court action — the document a plaintiff files to sue for money or the return of personal property up to $50,000.",
    fee: "$108",
    feeNote: "$108 for an infrequent claimant, $228 for a frequent claimant. Pre-1 Jan 2027 indexation figure — re-check.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca — or answer the free Steps to Justice Guided Pathway interview, which fills this form in for you.",
    ready: [
      "Who you are suing — their full legal name (small naming errors create confusion later).",
      "What happened, in date order, and what you are asking for — money, the return of property, or both.",
      "The amount claimed — Small Claims Court hears claims up to $50,000 (since 1 Oct 2025). You may abandon the excess to stay in Small Claims Court.",
      "The documents that support the claim — contract, invoices, key emails or texts.",
    ],
    guidedPathway: true,
    stages: ["before"],
    source: "https://www.ontario.ca/page/suing-someone-small-claims-court",
    sourceLabel: "Ontario.ca — Suing someone in Small Claims Court",
  },
  {
    form: "14A/14B",
    name: "Statement of Claim",
    court: "Superior Court",
    when: "Starts a Superior Court action — the document you are served with when someone sues you, or the one you file to start a claim above the Small Claims limit.",
    fee: "$243 to issue",
    feeNote: "O. Reg. 293/92. Pre-1 Jan 2027 indexation figure — re-check.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca. File online through the Ontario Courts Public Portal / Civil Claims Online where eligible, in person, or by mail.",
    ready: [
      "Who you are suing — full legal name — and what happened, in date order.",
      "What you are asking the court for, and the amount if you are claiming money.",
      "The documents that support the claim.",
      "The plaintiff generally has 6 months after the claim is issued to serve it (Rule 14.08) — the date on the claim is not the deadline; the date of service starts the clock.",
    ],
    stages: ["before"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    form: "14C",
    name: "Notice of Action",
    court: "Superior Court",
    when: "Gives 30 more days to file the claim (Form 14D) — used when the claim itself is not ready to file yet.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "The names of the parties and a short statement of the claim you intend to file.",
      "Remember the claim itself must still be filed within the extra 30 days.",
    ],
    stages: ["before"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    form: "18A",
    name: "Statement of Defence",
    court: "Superior Court",
    when: "Your response to a Superior Court claim — the form that answers what the plaintiff says happened and what they are asking for.",
    deadline: "20 days after service if served in Ontario; 40 days if served elsewhere in Canada or in the US; 60 days if served anywhere else (Rule 18.01).",
    fee: "$194 to file",
    feeNote: "Filing a Statement of Defence or a Notice of Intent to Defend costs $194. O. Reg. 293/92. Pre-1 Jan 2027 indexation figure — re-check.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca. File online through the Ontario Courts Public Portal / Civil Claims Online where eligible, in person, or by mail.",
    ready: [
      "The Statement of Claim you were served with, and the exact date you were served — that date starts the clock, not the date on the claim.",
      "Your answer to each thing the plaintiff alleges, in order.",
      "The documents that support your side — including ones that hurt your case; you will have to disclose them at discovery anyway (Rule 30).",
      "Serve the defence on every other party, complete an Affidavit of Service (Form 16B) for each, and file the defence and proof of service with the court.",
    ],
    stages: ["served"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    form: "9A",
    name: "Defence (Small Claims)",
    court: "Small Claims Court",
    when: "Your response in Small Claims Court — the form that answers a Plaintiff's Claim (Form 7A).",
    deadline: "20 days from service.",
    fee: "$77 to file",
    feeNote: "O. Reg. 332/16. Pre-1 Jan 2027 indexation figure — re-check.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca — or answer the free Steps to Justice Guided Pathway interview (added December 2024), which fills this form in for you.",
    ready: [
      "The Plaintiff's Claim you were served with, and the exact date you were served.",
      "Your answer to what the plaintiff says happened, and what you say you owe — if anything.",
      "The documents that support your side.",
      "File the Defence, serve it on every plaintiff, and file Affidavits of Service (Form 8A).",
    ],
    guidedPathway: true,
    stages: ["served"],
    source: "https://www.ontario.ca/page/being-sued-small-claims-court",
    sourceLabel: "Ontario.ca — Being sued in Small Claims Court",
  },
  {
    form: "18B",
    name: "Notice of Intent to Defend",
    court: "Superior Court",
    when: "Buys 10 extra days to file your defence — used when you cannot meet the original deadline. It does not replace the defence itself.",
    deadline: "Serve and file it within the original response period (Rule 18.02) — 20 days becomes 30 days when served in Ontario.",
    fee: "$194 to file",
    feeNote: "Filing a Statement of Defence or a Notice of Intent to Defend costs $194. O. Reg. 293/92. Pre-1 Jan 2027 indexation figure — re-check.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "The claim you were served with and the date of service, so you can show you are still inside the original period.",
      "Your defence is still due — this form only moves the deadline by 10 days.",
    ],
    stages: ["served"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    form: "16B",
    name: "Affidavit of Service",
    court: "Superior Court",
    when: "Proof that a document was served — file one for each party served, after serving a defence or any other document.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "Who was served, when, and how (personally, or by a permitted alternative method under Rule 16).",
      "Informal service — a text or an email with no follow-up — may not count as valid service, and proof of service usually must be filed.",
    ],
    stages: ["served", "pleadings"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    form: "8A",
    name: "Affidavit of Service (Small Claims)",
    court: "Small Claims Court",
    when: "Proof of service in a Small Claims Court matter — file it after serving your Defence (Form 9A) on every plaintiff.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "Who was served, when, and how.",
      "File one for each plaintiff served.",
    ],
    stages: ["served"],
    source: "https://www.ontario.ca/page/being-sued-small-claims-court",
    sourceLabel: "Ontario.ca — Being sued in Small Claims Court",
  },
  {
    form: "27A/27B",
    name: "Counterclaim",
    court: "Superior Court",
    when: "Your claim back against the plaintiff — used when the plaintiff owes you money.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "What the plaintiff owes you, and why — in date order, with the documents that support it.",
      "A counterclaim changes who is claiming what — and can change the costs exposure. Ask a lawyer before filing one.",
    ],
    stages: ["pleadings"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    form: "28A",
    name: "Crossclaim",
    court: "Superior Court",
    when: "A claim against another defendant in the same action.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "Which defendant you are claiming against, and what they owe you and why.",
    ],
    stages: ["pleadings"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    form: "29A",
    name: "Third Party Claim",
    court: "Superior Court",
    when: "A claim against someone who is not a party to the action.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "Who the third party is (full legal name), what they owe you, and why they should be part of the case.",
    ],
    stages: ["pleadings"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    form: "10A",
    name: "Defendant's Claim (Small Claims)",
    court: "Small Claims Court",
    when: "The Small Claims counterclaim — your claim back against the plaintiff.",
    deadline: "Within 20 days of filing your Defence (Form 9A).",
    fee: "$108 to file",
    feeNote: "O. Reg. 332/16. Pre-1 Jan 2027 indexation figure — re-check.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca — or answer the free Steps to Justice Guided Pathway interview (added December 2024), which fills this form in for you.",
    ready: [
      "What the plaintiff owes you, and why — in date order, with the documents that support it.",
      "Your Defence (Form 9A) must be filed first — this claim follows within 20 days of it.",
    ],
    guidedPathway: true,
    stages: ["pleadings"],
    source: "https://www.ontario.ca/page/being-sued-small-claims-court",
    sourceLabel: "Ontario.ca — Being sued in Small Claims Court",
  },
  {
    form: "11.2A",
    name: "Consent to Set Aside Noting in Default (Small Claims)",
    court: "Small Claims Court",
    when: "Ask the plaintiff to consent to setting aside a noting in default — the first step if you were noted in default in Small Claims Court and want the case reopened.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "The claim and the date you were noted in default.",
      "If the plaintiff will not consent, the next step is a motion to set aside (Form 15A).",
    ],
    stages: ["served"],
    source: "https://www.ontario.ca/page/being-sued-small-claims-court",
    sourceLabel: "Ontario.ca — Being sued in Small Claims Court",
  },
  {
    form: "15A",
    name: "Motion to Set Aside Noting in Default (Small Claims)",
    court: "Small Claims Court",
    when: "Asks the court to set aside a noting in default when the plaintiff will not consent (Form 11.2A).",
    fee: "$127 to file",
    feeNote: "Small Claims motion fee, O. Reg. 332/16 — including the motion to set aside a default judgment. Pre-1 Jan 2027 indexation figure — re-check.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "Why you missed the deadline, and why the defence should be heard.",
      "Setting aside is discretionary, not automatic — and delay hurts. Get advice promptly.",
    ],
    stages: ["served"],
    source: "https://www.ontario.ca/page/being-sued-small-claims-court",
    sourceLabel: "Ontario.ca — Being sued in Small Claims Court",
  },
  {
    form: "19D",
    name: "Requisition for Default Judgment",
    court: "Superior Court",
    when: "Asks the registrar to sign default judgment after a party has been noted in default — for a debt or liquidated sum, possession of land or property, or a mortgage (Rule 19.04). For unliquidated damages, default judgment is by motion before a judge (Rule 19.05).",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "Proof of service and the noting in default (Rule 19.01) — the plaintiff must file proof of service first.",
      "This form is the plaintiff's step. If you are the defendant and have been noted in default, get advice promptly — a default judgment can be set aside by the court 'on such terms as are just' (Rules 19.03, 19.08), but that is discretionary, not automatic.",
    ],
    stages: ["served"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    form: "30A/30B",
    name: "Affidavit of Documents",
    court: "Superior Court",
    when: "Lists every relevant document you have, once had, or claim is privileged — the centrepiece of discovery (Rule 30).",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "Every relevant document in your possession, control or power — whether or not it helps your case (Rule 30.02).",
      "Schedule A: documents in your possession. Schedule B: privileged documents — listed but not produced. Schedule C: documents you once had but no longer have.",
      "A 'document' under Rule 30 includes sound recordings, video, photographs, charts, books of account, and data in electronic form (emails, texts, social media).",
      "The duty is automatic, immediate and ongoing — file supplementary affidavits if more documents turn up (Rule 30.07). Concealing documents can lead to cost sanctions, adverse inferences, or a struck claim or defence (Rule 30.08).",
    ],
    stages: ["discovery"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    form: "34A",
    name: "Notice of Examination",
    court: "Superior Court",
    when: "Notice for an examination for discovery — oral questioning under oath, up to 7 hours per party.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "Who is to be examined, and when and where.",
      "Review your chronology and key documents before the examination — discovery helps both sides assess strengths and weaknesses and reach settlement.",
    ],
    stages: ["discovery"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    form: "13A",
    name: "List of Proposed Witnesses (Small Claims)",
    court: "Small Claims Court",
    when: "Lists the witnesses you plan to call at a Small Claims settlement conference or trial.",
    deadline: "Serve your documents and this list at least 14 days before the settlement conference.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "The names of the witnesses you plan to call.",
      "The settlement conference is mandatory before trial in Small Claims Court. Non-attendance or coming unprepared can lead to costs, striking a defence, or dismissal.",
    ],
    stages: ["mediation", "pretrial"],
    source: "https://www.ontario.ca/page/being-sued-small-claims-court",
    sourceLabel: "Ontario.ca — Being sued in Small Claims Court",
  },
  {
    form: "47A",
    name: "Jury Notice",
    court: "Superior Court",
    when: "Requests a jury trial instead of a trial by judge alone.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "Juries are rare in civil cases and unavailable for some claims. Ask a lawyer whether a jury is available — and wise — in your case.",
    ],
    stages: ["pretrial"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
  {
    form: "53A",
    name: "Summons to Witness",
    court: "Superior Court",
    when: "Summons a witness to attend trial and give evidence.",
    getIt: "Ontario Court Forms at ontariocourtforms.on.ca.",
    ready: [
      "The witness's name and where they can be served, and the date and time they are needed.",
      "Line witnesses up in advance — going to trial without an evidence plan is one of the most common mistakes self-represented people make.",
    ],
    stages: ["pretrial"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
    sourceLabel: "Ontario.ca — Civil claims: suing and being sued",
  },
];

export interface FormSituation {
  id: string;
  label: string;
  question: string;
  forms: string[];
}

export const FORM_SITUATIONS: FormSituation[] = [
  {
    id: "start-claim",
    label: "I want to start a claim",
    question: "You are the plaintiff — starting a case against someone else.",
    forms: ["7A", "14A/14B", "14C"],
  },
  {
    id: "respond",
    label: "I've been served — I need to respond",
    question: "You are the defendant — a claim has been served on you and the clock is running.",
    forms: ["18A", "9A", "16B", "8A"],
  },
  {
    id: "more-time",
    label: "I need more time to respond",
    question: "You cannot meet the original defence deadline.",
    forms: ["18B"],
  },
  {
    id: "claim-back",
    label: "The other side owes me money too",
    question: "You have a claim back against the plaintiff, another defendant, or a non-party.",
    forms: ["27A/27B", "10A", "28A", "29A"],
  },
  {
    id: "default",
    label: "I was noted in default",
    question: "You missed the deadline and the other side had you noted in default.",
    forms: ["11.2A", "15A", "19D"],
  },
  {
    id: "discovery",
    label: "I need to share my documents (discovery)",
    question: "Discovery — disclosing documents and being examined under oath.",
    forms: ["30A/30B", "34A"],
  },
  {
    id: "hearing",
    label: "I'm getting ready for a hearing or trial",
    question: "Settlement conference, pre-trial conference, or trial.",
    forms: ["13A", "47A", "53A"],
  },
  {
    id: "all",
    label: "Show me every form",
    question: "Every court form this app covers, in one list.",
    forms: FORM_GUIDES.map((f) => f.form),
  },
];

// Forms and topics the research did NOT verify — listed here so the gap is
// visible instead of silently missing. Do not add them without a verified
// source (Ontario.ca, e-Laws, or the lawyer review pack).
export const FORMS_NOT_COVERED: Array<{ topic: string; why: string }> = [
  {
    topic: "Appeal forms and deadlines",
    why: "The research behind this app does not verify any appeal deadline or procedure. Get advice quickly if you are thinking about an appeal.",
  },
  {
    topic: "Enforcement forms (garnishment, seizure and sale, examination in aid of execution)",
    why: "Enforcement under Rule 60 follows its own rules and time limits, which the research does not state form by form. Get advice about the steps that apply to your judgment.",
  },
  {
    topic: "Insolvency forms",
    why: "The research does not cover insolvency in depth. Ask a Licensed Insolvency Trustee or a lawyer.",
  },
  {
    topic: "Defamation notice (Libel and Slander Act)",
    why: "A 6-week notice period for newspaper or broadcast defamation was flagged in the research but NOT verified against the statute. Do not rely on it.",
  },
  {
    topic: "Fees for forms not listed above",
    why: "Where this guide shows no fee, the research did not verify one. Court fees index to inflation from 1 Jan 2027 — re-check every fee at ontario.ca/civil-court-fees before paying.",
  },
];
