// Legal Help App — the nine stages of a civil case (Ontario).
// Direction and organisation only — NEVER legal advice. All facts come from
// the deep-research report dated 28 Nov 2026. Where the report did not cover
// a topic in depth (insolvency, appeal), the stage says so and stays general.

import type { StageId } from "./types";

export interface Stage {
  id: StageId;
  title: string;
  short: string;
  intro: string;
  whatToDoNow: string[];
  checklist: Array<{ label: string; detail: string }>;
  deadlines: Array<{ title: string; body: string }>;
  keyFacts: string[];
  processSteps: number[];
  links: Array<{ label: string; url: string }>;
  // Court forms verified for this stage (see lib/forms.ts). Empty where the
  // research verified no form for the stage — the Forms tab says so.
  forms: string[];
}

export const STAGES: Stage[] = [
  {
    id: "before",
    title: "Before anything is filed",
    short: "Thinking about suing, or worried about being sued",
    intro: "You are thinking about suing, or you are worried you might be sued, but no claim has been served yet. This is the cheapest time to get organised and to get advice — before any clock starts running on a response. The 10-step defendant's road in this app starts at service, so this stage has no process steps of its own; its job is to protect your position while you decide what to do.",
    whatToDoNow: [
      "Write a one-page chronology of what happened, in date order, while the details are fresh.",
      "Gather the 5–10 most important documents (contract, invoices, key emails or texts) and start an index.",
      "Preserve everything — do not edit or delete messages, even unfavourable ones.",
      "Get early advice: a free 30-minute consultation (Law Society Referral Service) or the Pro Bono Ontario hotline (1-855-255-7256) can tell you whether a claim is worth pursuing or how to prepare.",
    ],
    checklist: [
      {
        label: "Check the limitation clock",
        detail: "Most civil claims must be started within 2 years of discovery (Limitations Act, 2002, sections 4–5), with a 15-year ultimate period (section 15). Some claims have much shorter notice periods — for example, 10 days' written notice to a municipality for a sidewalk or roads claim, 60 days for snow or ice on private property, and 7 days to notify your own insurer after a car accident. A proposal to extend the basic period to 3 years is NOT law as of October 2026.",
      },
      {
        label: "Write the chronology",
        detail: "Key events in date order: agreements signed, payments due and made, notices received, meetings, documents served. If you do not know an exact date, say so — approximate dates beat false confidence.",
      },
      {
        label: "List the parties and witnesses",
        detail: "Full legal names, roles and contact details for every relevant person or organisation, plus witness names. Small naming errors create confusion later, and lawyers need these for conflict checks.",
      },
      {
        label: "Sort the documents",
        detail: "Folders mirroring the chronology — Contract; Invoices & Payments; Correspondence (by person and date); Photos; Court Documents; Receipts — with files named YYYY-MM-DD — [type] — [who/what]. Index them; do not dump an unlabelled mass.",
      },
      {
        label: "Work out which court would hear it",
        detail: "Small Claims Court up to $50,000 (since 1 Oct 2025, was $35,000); Simplified Procedure (Rule 76) up to $200,000; Ordinary Procedure above $200,000. Residential tenancy disputes usually belong at the Landlord and Tenant Board, not in court.",
      },
      {
        label: "Think about settlement first",
        detail: "Most civil cases settle and never reach trial — estimates range from about 40% settling at mandatory mediation to about 95% settling before trial. A demand letter or a negotiated settlement is usually faster and cheaper than a lawsuit.",
      },
      {
        label: "Get a cost estimate before you commit",
        detail: "A straightforward civil claim might resolve for $25,000–$50,000 in legal fees; a multi-day Superior Court trial is a six-figure undertaking for each side. Ask for a stage-by-stage estimate and find out whether a contingency or unbundled (limited-scope) retainer fits.",
      },
      {
        label: "Write down what outcome you want",
        detail: "A short written statement of the result you want, plus your written questions for a lawyer. It keeps the first meeting focused and billable time down.",
      },
    ],
    deadlines: [
      {
        title: "Two years from discovery",
        body: "Under the Limitations Act, 2002 (sections 4–5), a claim must generally be started within 2 years of discovering it — when you knew, or a reasonable person ought to have known, that a loss occurred, what caused it, who was responsible, and that a proceeding would be an appropriate remedy.",
      },
      {
        title: "15-year ultimate period",
        body: "Under section 15 of the Limitations Act, 2002, no claim can be started more than 15 years after the act or omission it is based on, regardless of when it was discovered.",
      },
      {
        title: "Shorter notice periods for some claims",
        body: "10 days' written notice to a municipality for a sidewalk or roads claim; 60 days for snow or ice on private property; 7 days to notify your own insurer after a car accident. Special rules also exist for defamation notice and Construction Act liens.",
      },
    ],
    keyFacts: [
      "The limitation clock usually starts when you discover the claim, not when the underlying event happened.",
      "48.4% of adult Canadians experience a serious civil or family problem in a 3-year period, but only 6.7% use the courts.",
      "Cost is the dominant barrier: 53% of self-represented litigants in the Macfarlane study had a lawyer earlier and ran out of money.",
      "Preserving documents now matters — under Rule 30 you must disclose every relevant document at discovery, even if it hurts your case.",
      "Free help exists before you file: Steps to Justice, the Pro Bono Ontario hotline, and the Law Society Referral Service.",
    ],
    processSteps: [],
    links: [
      { label: "Ontario.ca — Civil claims: suing and being sued", url: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued" },
      { label: "Steps to Justice", url: "https://stepstojustice.ca/" },
      { label: "Law Society Referral Service (free 30-min consultation)", url: "https://www.findlegalhelp.ca" },
      { label: "CanLII — free decisions and legislation", url: "https://www.canlii.org/" },
    ],
    forms: ["14A/14B", "7A", "14C"],
  },
  {
    id: "served",
    title: "Just served / claim started",
    short: "You have been served with a claim",
    intro: "You have been served with a Statement of Claim (or a Small Claims Plaintiff's Claim). Being served does not mean you have lost — it means a clock has started. The date you were served, not the date on the claim, starts the deadline. Do not ignore it: doing nothing can mean being noted in default and a default judgment against you.",
    whatToDoNow: [
      "Write down the exact date and time you were served, and keep the envelope and every page.",
      "Count your deadline: 20 days after service in Superior Court if served in Ontario (40 days elsewhere in Canada or the US, 60 days elsewhere); 20 days in Small Claims Court. The period excludes the day of service and includes the last day; if the last day is a holiday, it runs to the next non-holiday day (Rule 3.01).",
      "Get advice urgently — Pro Bono Ontario hotline (1-855-255-7256, Mon–Fri 9am–5pm) or a free 30-minute consultation through the Law Society Referral Service at findlegalhelp.ca.",
      "If you cannot meet the deadline, file a Notice of Intent to Defend (Form 18B) within the original period to buy 10 extra days.",
      "Start your chronology and gather the contract and key correspondence now — do not wait.",
    ],
    checklist: [
      {
        label: "Record the date of service",
        detail: "The plaintiff generally has 6 months after issue to serve the claim (Rule 14.08), so the date on the claim is not the deadline — the date of service starts the clock.",
      },
      {
        label: "Read the claim carefully",
        detail: "Work out who is suing you, for what, and for how much. People confuse being sued with having lost — panic or avoidance ('shove it in a drawer') turns a manageable problem into an expensive one.",
      },
      {
        label: "Do not contact the other side's lawyer directly if you are represented",
        detail: "And do not send an angry demand. Preserve the record as it exists — do not edit or delete unfavourable messages.",
      },
      {
        label: "Prepare your Statement of Defence (Form 18A)",
        detail: "Due 20 days after service in Ontario (40 days elsewhere in Canada or the US, 60 days elsewhere). Serve it on every other party, complete an Affidavit of Service (Form 16B) for each, and file the defence and proof of service with the court.",
      },
      {
        label: "Small Claims version: Defence (Form 9A)",
        detail: "20 days from service to file a Defence (Form 9A), serve it on every plaintiff, file Affidavits of Service (Form 8A), and pay $77.",
      },
      {
        label: "Consider a counterclaim",
        detail: "If the plaintiff owes you money, a Counterclaim (Form 27A/27B); a Crossclaim (Form 28A) against another defendant; a Third Party Claim (Form 29A) against a non-party. In Small Claims, a Defendant's Claim (Form 10A) costs $108 and must be filed within 20 days of filing your Defence.",
      },
      {
        label: "Work out which court you are in",
        detail: "Small Claims Court up to $50,000 (since 1 Oct 2025); Simplified Procedure (Rule 76) up to $200,000; Ordinary Procedure above $200,000. Filing in the wrong track can mean transfer, delay or starting over.",
      },
      {
        label: "Know what happens if you do nothing",
        detail: "The plaintiff may ask the registrar to note you in default (Rule 19.01). You are then deemed to admit every factual allegation, generally cannot deliver a defence without leave or consent, and generally stop receiving notice. Default judgment can be enforced against wages, bank accounts and property.",
      },
    ],
    deadlines: [
      {
        title: "20 days to file a defence (Superior Court, served in Ontario)",
        body: "Statement of Defence (Form 18A, Rule 18.01): 20 days after service if served in Ontario; 40 days if served elsewhere in Canada or in the US; 60 days if served anywhere else.",
      },
      {
        title: "20 days to file a defence (Small Claims Court)",
        body: "Defence (Form 9A): 20 days from service, $77 filing fee. Defendant's Claim (Form 10A): $108, within 20 days of filing the Defence.",
      },
      {
        title: "+10 days with a Notice of Intent to Defend",
        body: "Serve and file Form 18B within the original period and you get 10 extra days (20 days becomes 30 in Ontario).",
      },
      {
        title: "If noted in default — set aside",
        body: "A default judgment can be set aside by the court 'on such terms as are just' (Rules 19.03, 19.08), but that is discretionary, not automatic, and delay hurts. In Small Claims, ask the plaintiff to consent (Form 11.2A) or move to set aside (Form 15A, $127 fee).",
      },
    ],
    keyFacts: [
      "The date of service starts the clock — not the date printed on the claim.",
      "Missing the deadline can mean being noted in default, being deemed to admit the claim, and a default judgment enforceable against wages, bank accounts and property.",
      "A Notice of Intent to Defend (Form 18B) buys 10 extra days if filed within the original period.",
      "Self-represented litigants are held to the same standard as represented parties; judges and court staff cannot give legal advice.",
      "Court staff can give procedural information, not legal advice.",
    ],
    processSteps: [1, 2, 3, 5],
    links: [
      { label: "Ontario.ca — Civil claims: suing and being sued", url: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued" },
      { label: "Ontario.ca — Small claims court: being sued", url: "https://www.ontario.ca/page/being-sued-small-claims-court" },
      { label: "Steps to Justice", url: "https://stepstojustice.ca/" },
      { label: "Pro Bono Ontario hotline (1-855-255-7256)", url: "https://www.probonoontario.org/free-legal-advice-hotline/" },
    ],
    forms: ["18A", "18B", "9A", "16B", "8A", "11.2A", "15A", "19D"],
  },
  {
    id: "pleadings",
    title: "Pleadings and defence",
    short: "Defences, counterclaims and replies are being exchanged",
    intro: "The claim and the defence are on the record, and the parties are sorting out who is claiming what against whom. This stage is about getting the paperwork right: your defence, any counterclaim, crossclaim or third-party claim, and proof that everything was properly served and filed.",
    whatToDoNow: [
      "Make sure your defence (Form 18A) or Small Claims Defence (Form 9A) was served on every other party and filed with proof of service (Form 16B / 8A).",
      "If you have a claim back against the plaintiff, file it now — a Small Claims Defendant's Claim (Form 10A) must be filed within 20 days of filing your Defence.",
      "Check whether any other defendant or a third party should be brought in (Crossclaim Form 28A, Third Party Claim Form 29A).",
      "Keep a copy of everything filed, with dates, in your Court Documents folder.",
    ],
    checklist: [
      {
        label: "Defence served and filed",
        detail: "Serve the Statement of Defence (Form 18A) on every other party, complete an Affidavit of Service (Form 16B) for each, and file the defence and proof of service with the court.",
      },
      {
        label: "Counterclaim (Form 27A/27B)",
        detail: "Your claim back against the plaintiff, if the plaintiff owes you money.",
      },
      {
        label: "Crossclaim (Form 28A)",
        detail: "A claim against another defendant in the same action.",
      },
      {
        label: "Third Party Claim (Form 29A)",
        detail: "A claim against someone who is not a party to the action.",
      },
      {
        label: "Small Claims Defendant's Claim (Form 10A)",
        detail: "$108, filed within 20 days of filing your Defence (Form 9A).",
      },
      {
        label: "Informal service may not count",
        detail: "A text or an email with no follow-up may not be valid service, and proof of service usually must be filed. Improper service can delay a case for months or give the other side grounds to challenge the proceeding.",
      },
      {
        label: "Start the discovery plan thinking now",
        detail: "A Discovery Plan must be agreed within 60 days of the close of pleadings — start gathering the documents you will have to disclose under Rule 30, including ones that hurt your case.",
      },
    ],
    deadlines: [
      {
        title: "20 days to file a defence",
        body: "Superior Court: 20 days after service in Ontario (40 days elsewhere in Canada or the US, 60 days elsewhere). Small Claims: 20 days from service (Form 9A, $77).",
      },
      {
        title: "Defendant's Claim within 20 days of the Defence",
        body: "Small Claims Form 10A costs $108 and must be filed within 20 days of filing your Defence.",
      },
      {
        title: "Discovery Plan within 60 days of the close of pleadings",
        body: "The parties must agree a Discovery Plan within 60 days of the close of pleadings (Rules 29.1–35).",
      },
    ],
    keyFacts: [
      "Every document you file must be served on every other party, with proof of service filed.",
      "A counterclaim, crossclaim or third-party claim changes who is claiming what — and can change the costs exposure.",
      "The close of pleadings starts the 60-day clock for the Discovery Plan.",
      "Filing in the wrong track can mean transfer, delay or starting over.",
    ],
    processSteps: [2, 4],
    links: [
      { label: "Ontario.ca — Civil claims: suing and being sued", url: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued" },
      { label: "Ontario Court Forms", url: "https://ontariocourtforms.on.ca/" },
      { label: "Steps to Justice", url: "https://stepstojustice.ca/" },
      { label: "CanLII — free decisions and legislation", url: "https://www.canlii.org/" },
    ],
    forms: ["27A/27B", "28A", "29A", "10A"],
  },
  {
    id: "discovery",
    title: "Discovery",
    short: "Documents are exchanged and parties are questioned under oath",
    intro: "Discovery is where each side finds out what the other side's case really is. It is usually the largest pre-trial cost block, and it scales with document volume — so being organised here saves real money. The central rule: you must disclose every relevant document, even if it hurts your case.",
    whatToDoNow: [
      "Agree a Discovery Plan with the other side within 60 days of the close of pleadings.",
      "Prepare your Affidavit of Documents (Form 30A/30B) — list every relevant document you have, once had, or claim is privileged.",
      "Gather the documents the other side has asked for, including electronic records (emails, texts, social media).",
      "Prepare for your examination for discovery (up to 7 hours, under oath) — review your chronology and key documents first.",
    ],
    checklist: [
      {
        label: "Discovery Plan within 60 days of the close of pleadings",
        detail: "The parties must agree a plan covering what discovery will happen and when.",
      },
      {
        label: "Affidavit of Documents (Form 30A/30B)",
        detail: "Schedule A: documents in your possession. Schedule B: privileged documents — listed but not produced. Schedule C: documents you once had but no longer have. List every relevant document whether or not it helps your case.",
      },
      {
        label: "What counts as a 'document'",
        detail: "Under Rule 30, a document includes sound recordings, video, film, photographs, charts, graphs, maps, plans, surveys, books of account, and data or information in electronic form (emails, texts, social media).",
      },
      {
        label: "Privilege protects production, not listing",
        detail: "Privileged material (for example, lawyer communications) does not have to be produced — but it still has to be listed in Schedule B.",
      },
      {
        label: "The duty is automatic, immediate and ongoing",
        detail: "File supplementary affidavits if more documents turn up (Rule 30.07). Your lawyer must certify they explained full disclosure to you (Rule 30.03(4)).",
      },
      {
        label: "Concealing documents has consequences",
        detail: "Concealing or destroying documents can lead to cost sanctions, adverse inferences, or having a claim or defence struck (Rule 30.08).",
      },
      {
        label: "Examinations for discovery — up to 7 hours",
        detail: "Oral questioning under oath, up to 7 hours per party (Form 34A notice). Discovery helps assess strengths and weaknesses, narrow the issues and reach settlement.",
      },
      {
        label: "Use discovery to test settlement",
        detail: "Discovery often shows both sides where the case really stands. Revisit any Rule 49 offer after discovery — the numbers may have changed.",
      },
    ],
    deadlines: [
      {
        title: "Discovery Plan within 60 days of the close of pleadings",
        body: "The parties must agree a Discovery Plan within 60 days of the close of pleadings (Rules 29.1–35).",
      },
      {
        title: "Examinations up to 7 hours per party",
        body: "Oral questioning under oath, up to 7 hours per party (Form 34A notice).",
      },
      {
        title: "Ongoing disclosure duty",
        body: "The duty to disclose is automatic, immediate and ongoing — supplementary affidavits are required if more documents turn up (Rule 30.07).",
      },
    ],
    keyFacts: [
      "You must disclose every relevant document, even if it is harmful to your case (Rule 30.02).",
      "Discovery is usually the largest pre-trial cost block and scales with document volume.",
      "Examinations for discovery are capped at 7 hours per party.",
      "Concealing documents can mean cost sanctions, adverse inferences, or a struck claim or defence.",
    ],
    processSteps: [7],
    links: [
      { label: "Ontario.ca — Civil claims: suing and being sued", url: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued" },
      { label: "Ontario Court Forms", url: "https://ontariocourtforms.on.ca/" },
      { label: "Steps to Justice", url: "https://stepstojustice.ca/" },
      { label: "CanLII — free decisions and legislation", url: "https://www.canlii.org/" },
    ],
    forms: ["30A/30B", "34A"],
  },
  {
    id: "mediation",
    title: "Mediation and settlement",
    short: "Trying to settle before trial",
    intro: "Most civil cases settle and never reach trial. Mediation — and, in Small Claims Court, the settlement conference — is where most cases end. The mediator does not decide anything; the point is to find a deal both sides can live with, and to do it before trial costs swallow the amount in dispute.",
    whatToDoNow: [
      "Work out what you would accept to settle — and what you would offer — before you walk into mediation or a settlement conference.",
      "Bring your chronology, key documents and a realistic costs estimate to the session.",
      "Consider a written Rule 49 offer to settle (at least 7 days before trial, open until trial starts) — it changes the costs outcome even if it is refused.",
      "In Small Claims Court, prepare for the mandatory settlement conference: serve your documents and a List of Proposed Witnesses (Form 13A) at least 14 days before it.",
    ],
    checklist: [
      {
        label: "Mandatory mediation — Toronto, Ottawa and Windsor",
        detail: "Most civil actions in Toronto, Ottawa and Windsor (Essex) must attend mediation, generally within 180 days after the first defence is filed (Rule 24.1; Rule 75.1 covers contested estates in the same places). Extensions by consent or court order are common in practice.",
      },
      {
        label: "Elsewhere in Ontario",
        detail: "There is no compulsory mediation rule elsewhere, but judges expect a genuine settlement attempt.",
      },
      {
        label: "The mediator does not decide",
        detail: "Everything said in mediation is confidential and without prejudice.",
      },
      {
        label: "Rule 49 offers to settle",
        detail: "A written offer made at least 7 days before trial and left open until trial starts. If a plaintiff beats their own offer at trial: partial indemnity to the offer date, substantial indemnity after. If a defendant beats their offer (the plaintiff does no better than the offer): the defendant gets partial indemnity costs from the offer date — even though the plaintiff 'won'.",
      },
      {
        label: "Small Claims settlement conference is mandatory",
        detail: "A settlement conference is mandatory before trial in Small Claims Court. Serve your documents and a List of Proposed Witnesses (Form 13A) at least 14 days before it.",
      },
      {
        label: "Do not treat the settlement conference as a formality",
        detail: "Treating it as a formality wastes a chance to resolve or narrow the case. Non-attendance or coming unprepared can lead to costs, striking a defence, or dismissal.",
      },
      {
        label: "Refusing a reasonable settlement has a price",
        detail: "Failing to make, or unreasonably rejecting, a reasonable offer is a recognised source of adverse costs. In Small Claims, the successful party can recover up to 15% of the claim in costs — and more under Rule 14 offers.",
      },
      {
        label: "Record every offer",
        detail: "Keep a running log of Rule 49 offers made and received, with amounts and expiry dates, and the costs consequences of each.",
      },
    ],
    deadlines: [
      {
        title: "Mediation within 180 days of the first defence",
        body: "In Toronto, Ottawa and Windsor (Essex), mediation is generally required within 180 days after the first defence is filed (Rule 24.1).",
      },
      {
        title: "Rule 49 offer at least 7 days before trial",
        body: "A Rule 49 offer must be in writing, made at least 7 days before trial, and left open until trial starts.",
      },
      {
        title: "List of Proposed Witnesses at least 14 days before the settlement conference",
        body: "In Small Claims Court, serve your documents and a List of Proposed Witnesses (Form 13A) at least 14 days before the settlement conference.",
      },
    ],
    keyFacts: [
      "Estimates of settlement rates range from about 40% settling at mandatory mediation to about 95% settling before trial — most cases never reach a judge.",
      "About 70–80% of matters settle, according to one litigation guide.",
      "A Rule 49 offer can change who pays costs even when the other side 'wins'.",
      "In Small Claims Court the settlement conference is mandatory before trial.",
      "Mediation is confidential and without prejudice — the mediator does not decide.",
    ],
    processSteps: [6, 8],
    links: [
      { label: "Ontario.ca — Civil claims: suing and being sued", url: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued" },
      { label: "Ontario.ca — Small claims court: being sued", url: "https://www.ontario.ca/page/being-sued-small-claims-court" },
      { label: "Steps to Justice", url: "https://stepstojustice.ca/" },
      { label: "Pro Bono Ontario hotline (1-855-255-7256)", url: "https://www.probonoontario.org/free-legal-advice-hotline/" },
    ],
    forms: ["13A"],
  },
  {
    id: "pretrial",
    title: "Pre-trial and trial",
    short: "Getting the case ready for a judge",
    intro: "The case is set down for trial and the court holds a pre-trial conference to see whether it can settle or be narrowed. Trial is by judge alone unless a jury is requested. Knowing your story is not proving it — this stage is about an evidence plan: organised documents, witnesses lined up in advance, and evidence presented in an order that supports the claim.",
    whatToDoNow: [
      "Make sure the case is set down for trial (Trial Record filed, Rule 48) once defences are filed and discovery is done.",
      "Prepare for the pre-trial conference — know what you would accept to settle and what issues can be narrowed.",
      "Line up your witnesses (Summons to Witness, Form 53A) and decide which documents will be exhibits, in what order.",
      "If you want a jury, file a Jury Notice (Form 47A) — juries are rare in civil cases and unavailable for some claims.",
    ],
    checklist: [
      {
        label: "Set down for trial (Rule 48)",
        detail: "File a Trial Record once defences are filed and discovery is done.",
      },
      {
        label: "5-year dismissal for delay",
        detail: "An action can be dismissed for delay if it is not set down or settled within 5 years of starting — no notice is given before dismissal, though a timetable or status hearing can save it.",
      },
      {
        label: "Pre-trial conference within 180 days of set-down",
        detail: "All parties must attend before trial (Rule 50). It discusses settlement, simplification of the issues and trial length. The pre-trial judge cannot preside at trial unless all parties consent.",
      },
      {
        label: "Have a real evidence plan",
        detail: "Organised documents, witnesses lined up in advance, evidence presented in an order that supports the claim. Knowing the story is not proving it.",
      },
      {
        label: "Witnesses — Summons to Witness (Form 53A)",
        detail: "Parties call witnesses and enter documents as exhibits at trial.",
      },
      {
        label: "Jury — Form 47A",
        detail: "Trial is by judge alone unless a jury is requested. Juries are rare in civil cases and unavailable for some claims.",
      },
      {
        label: "Judges decide on the legal issues and admissible evidence",
        detail: "Background detail that is not legally relevant wastes time and credibility. Treat the courtroom as a place for proof, not for the whole story.",
      },
      {
        label: "Judgment may be reserved",
        detail: "Judgment may be given immediately or reserved — the judge may take time to decide.",
      },
    ],
    deadlines: [
      {
        title: "Set down or settle within 5 years",
        body: "An action can be dismissed for delay if it is not set down or settled within 5 years of starting (Rule 48). No notice is given before dismissal.",
      },
      {
        title: "Pre-trial conference within 180 days of set-down",
        body: "Schedule the pre-trial conference (Rule 50) within 180 days of set-down.",
      },
      {
        title: "Rule 49 offer at least 7 days before trial",
        body: "A Rule 49 offer must be in writing, made at least 7 days before trial, and left open until trial starts.",
      },
    ],
    keyFacts: [
      "Civil cases commonly take 2–5 years to trial.",
      "A multi-day Superior Court trial is a six-figure undertaking for each side.",
      "Only a small minority of cases reach trial — 3,539 trials out of 75,561 new civil proceedings in 2024 (under 5%).",
      "The pre-trial judge cannot preside at trial unless all parties consent.",
      "If you lose, you generally pay your own fees plus a portion of the winner's (partial indemnity, about 40–60%).",
    ],
    processSteps: [9],
    links: [
      { label: "Ontario.ca — Civil claims: suing and being sued", url: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued" },
      { label: "Ontario Courts — Steps to a Civil Case", url: "https://www.ontariocourts.ca/scj/guides-and-service-resources/guide-to-representing-yourself/civil-resources-to-help-self-represented-litigants/steps-to-civil-case/" },
      { label: "Steps to Justice", url: "https://stepstojustice.ca/" },
      { label: "CanLII — free decisions and legislation", url: "https://www.canlii.org/" },
    ],
    forms: ["47A", "53A", "13A"],
  },
  {
    id: "postjudgment",
    title: "Post-judgment",
    short: "After the judgment — enforcement, or being enforced against",
    intro: "Judgment has been given. Winning does not guarantee payment — enforcement is a separate step, and it costs more fees. And if the judgment is against you, do not ignore it: get advice promptly, because there may be ways to challenge it or to arrange payment.",
    whatToDoNow: [
      "If you won, find out what enforcement steps apply — garnishment, seizure and sale, or examination in aid of execution (Rule 60).",
      "If the judgment is against you, get advice promptly. Do not ignore it — enforcement can reach wages, bank accounts and property.",
      "If you cannot afford court fees, ask about a fee waiver.",
      "If a lawyer's bill seems wrong, ask for an explanation — Ontario has a statutory assessment process under the Solicitors Act where an Assessment Officer reviews the account.",
      "Keep a log of any payments made or received, with dates and amounts.",
    ],
    checklist: [
      {
        label: "Enforcement under Rule 60",
        detail: "Winning does not guarantee payment; enforcement is by garnishment, seizure and sale, or examination in aid of execution.",
      },
      {
        label: "If the judgment is against you — do not ignore it",
        detail: "Get advice promptly. There may be ways to challenge the judgment or to arrange payment — keep it general and get advice for your situation rather than assuming a particular route applies.",
      },
      {
        label: "Enforcement costs more fees",
        detail: "The loser may not pay, and enforcement itself costs more fees. Factor that into any decision about whether to enforce.",
      },
      {
        label: "Fee waiver",
        detail: "You can request a waiver if you cannot afford court fees.",
      },
      {
        label: "Assessment of a lawyer's bill",
        detail: "If a lawyer's bill seems wrong, ask for an explanation. Ontario has a statutory assessment process under the Solicitors Act where an Assessment Officer reviews the account.",
      },
      {
        label: "Set-aside is discretionary",
        detail: "A default judgment can be set aside by the court 'on such terms as are just' (Rules 19.03, 19.08) — but that is discretionary, not automatic, and delay hurts.",
      },
      {
        label: "Record the outcome",
        detail: "Record what the judgment says, what was paid or is owed, and what enforcement steps were taken, so the record is complete if anything is revisited later.",
      },
    ],
    deadlines: [
      {
        title: "Enforcement has no single deadline in this guide",
        body: "Enforcement steps under Rule 60 (garnishment, seizure and sale, examination in aid of execution) follow their own rules and time limits. Get advice about the deadlines that apply to your judgment rather than assuming any particular period.",
      },
      {
        title: "Challenge a judgment promptly",
        body: "If you want to challenge a judgment — including asking to set aside a default judgment — delay hurts. Courts have discretion to relieve against a missed step, but it is not guaranteed.",
      },
    ],
    keyFacts: [
      "Winning does not guarantee payment — the loser may not pay.",
      "Enforcement is by garnishment, seizure and sale, or examination in aid of execution (Rule 60).",
      "A default judgment can be enforced against property and assets.",
      "You can request a fee waiver if you cannot afford court fees.",
      "A lawyer's bill can be assessed by an Assessment Officer under the Solicitors Act.",
    ],
    processSteps: [10],
    links: [
      { label: "Ontario.ca — Civil claims: suing and being sued", url: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued" },
      { label: "Steps to Justice", url: "https://stepstojustice.ca/" },
      { label: "Pro Bono Ontario hotline (1-855-255-7256)", url: "https://www.probonoontario.org/free-legal-advice-hotline/" },
      { label: "Law Society Referral Service (free 30-min consultation)", url: "https://www.findlegalhelp.ca" },
    ],
    forms: [],
  },
  {
    id: "insolvency",
    title: "Insolvency",
    short: "Bankruptcy or a consumer proposal is involved",
    intro: "This section is general information only — insolvency law is complex and the details matter. Get advice from a Licensed Insolvency Trustee or a lawyer before acting. The research report for this app does not cover insolvency in depth, so this stage gives only careful introductory information and no deadlines, amounts or procedures.",
    whatToDoNow: [
      "Get advice from a Licensed Insolvency Trustee or a lawyer before acting — do not rely on this section alone.",
      "Do not ignore a lawsuit or enforcement steps while you consider insolvency; get advice promptly.",
      "If someone who owes you money becomes bankrupt, ask the trustee what you need to do to make a claim.",
      "Keep all documents about the debt, the lawsuit and any insolvency notices together.",
    ],
    checklist: [
      {
        label: "A bankruptcy or consumer proposal usually pauses most lawsuits and enforcement",
        detail: "While a bankruptcy or consumer proposal is in effect, most lawsuits and enforcement steps are usually paused (a 'stay of proceedings'). The details matter — get advice before assuming any particular lawsuit or enforcement step is paused.",
      },
      {
        label: "If someone who owes you money becomes bankrupt",
        detail: "You may need to file a claim with the trustee as an unsecured creditor.",
      },
      {
        label: "A consumer proposal is an offer to creditors",
        detail: "A consumer proposal is an offer to creditors to settle debts over time, arranged through a Licensed Insolvency Trustee.",
      },
      {
        label: "Only a Licensed Insolvency Trustee can administer a bankruptcy or consumer proposal in Canada",
        detail: "Find one through the Office of the Superintendent of Bankruptcy.",
      },
      {
        label: "This stage has no deadlines, amounts or procedures in this app",
        detail: "The research behind this app does not cover insolvency in depth. Do not rely on general information for insolvency decisions — get advice from a Licensed Insolvency Trustee or a lawyer.",
      },
    ],
    deadlines: [
      {
        title: "No insolvency deadlines are stated in this app",
        body: "Insolvency deadlines, amounts and procedures are not covered by the research behind this app. Ask a Licensed Insolvency Trustee or a lawyer what deadlines apply to your situation.",
      },
    ],
    keyFacts: [
      "This section is general information only — insolvency law is complex and the details matter.",
      "A bankruptcy or consumer proposal usually pauses most lawsuits and enforcement while in effect (a stay of proceedings).",
      "If someone who owes you money becomes bankrupt, you may need to file a claim with the trustee as an unsecured creditor.",
      "A consumer proposal is an offer to creditors to settle debts over time, arranged through a Licensed Insolvency Trustee.",
      "Only a Licensed Insolvency Trustee can administer a bankruptcy or consumer proposal in Canada.",
    ],
    processSteps: [],
    links: [
      { label: "Office of the Superintendent of Bankruptcy", url: "https://www.ic.gc.ca/eic/site/bsf-osb.nsf/eng/home" },
      { label: "Find a Licensed Insolvency Trustee", url: "https://www.ic.gc.ca/eic/site/bsf-osb.nsf/eng/br01044.html" },
      { label: "Steps to Justice", url: "https://stepstojustice.ca/" },
      { label: "Law Society Referral Service (free 30-min consultation)", url: "https://www.findlegalhelp.ca" },
    ],
    forms: [],
  },
  {
    id: "appeal",
    title: "Appeal",
    short: "Challenging a decision",
    intro: "Appeals exist, but they have their own strict deadlines and procedures, and the research report behind this app does not verify any appeal deadline or procedure. This stage is a brief note only: if you are thinking about an appeal, get advice quickly — do not wait, and do not rely on this section for any deadline.",
    whatToDoNow: [
      "Get advice from a lawyer quickly — appeals have their own strict deadlines, and the research behind this app does not state any of them.",
      "Do not assume the deadline is the same as any other deadline in this app.",
      "Keep the judgment or order, the reasons for it, and the date you received it together.",
      "Ask the lawyer what the appeal would cost and what it could and could not change.",
    ],
    checklist: [
      {
        label: "Get advice quickly",
        detail: "Appeals have their own strict deadlines. This app does not state any appeal deadline or procedure — the research behind it does not verify them.",
      },
      {
        label: "Keep the judgment and the date you received it",
        detail: "The date you received the judgment or order may matter for the appeal clock. Keep the document and the date together.",
      },
      {
        label: "An appeal is not a new trial",
        detail: "Ask a lawyer what an appeal can and cannot do in your situation — do not assume it re-hears the whole case.",
      },
      {
        label: "Costs apply on appeal too",
        detail: "Ask what an appeal would cost, including the other side's costs if you lose.",
      },
      {
        label: "Consider settlement even now",
        detail: "Settlement remains possible at any stage — a negotiated outcome may still be cheaper and faster than an appeal.",
      },
    ],
    deadlines: [
      {
        title: "No appeal deadline is stated in this app",
        body: "Appeals have their own strict deadlines, and the research behind this app does not verify any appeal deadline or procedure. Get advice quickly and ask the lawyer what deadline applies to your case.",
      },
    ],
    keyFacts: [
      "Appeals exist, with their own strict deadlines — get advice quickly.",
      "This app does not state any appeal deadline or procedure.",
      "Keep the judgment or order and the date you received it.",
      "An appeal is not a new trial — ask a lawyer what it can and cannot do.",
      "Settlement remains possible at any stage.",
    ],
    processSteps: [],
    links: [
      { label: "Ontario.ca — Civil claims: suing and being sued", url: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued" },
      { label: "Law Society Referral Service (free 30-min consultation)", url: "https://www.findlegalhelp.ca" },
      { label: "Pro Bono Ontario hotline (1-855-255-7256)", url: "https://www.probonoontario.org/free-legal-advice-hotline/" },
      { label: "Steps to Justice", url: "https://stepstojustice.ca/" },
    ],
    forms: [],
  },
];

export const STAGE_INTRO =
  "The app asks what stage you are in and shapes the road, checklists, deadlines and next steps around it. Pick the stage that best matches where your case is right now — before anything is filed, just served, pleadings, discovery, mediation and settlement, pre-trial and trial, after judgment, insolvency, or appeal. You can change your stage any time from My Case as things move. Stages are a guide to help you organise what to do next, not a legal determination of where your case legally sits.";
