// Legal Help App — content data (Ontario civil litigation, direction and
// organisation only — NEVER legal advice).
//
// Every fact below comes from the deep-research report dated 28 Nov 2026
// (~/workspace/research_notes/ontario-civil-litigation-helper-20261128-1827/report.md).
// Nothing here was invented. Where the report flagged a figure as unverified
// or stale, that flag is carried into the data. Court fees are pre-1 Jan 2027
// indexation figures — re-check after that date. Figures are general
// information, not advice about any individual case.

export const FACTS_DATE = "28 Nov 2026";

export const PROCESS_STEPS: Array<{
  n: number;
  title: string;
  body: string;
  forms: string[];
  source: string;
}> = [
  {
    n: 1,
    title: "Served with a Statement of Claim",
    body: "A lawsuit starts when you are served with a Statement of Claim (Form 14A/14B). It must be served personally or by a permitted alternative method (Rule 16). The plaintiff generally has 6 months after the claim is issued to serve it (Rule 14.08), so the date printed on the claim is not the deadline — the date you were served starts the clock. Being served does not mean you have lost; it means you now have a limited time to respond.",
    forms: ["14A/14B"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
  },
  {
    n: 2,
    title: "Respond — Statement of Defence",
    body: "In Superior Court you have 20 days after service to deliver a Statement of Defence (Form 18A, Rule 18.01) if you were served in Ontario; 40 days if served elsewhere in Canada or in the United States; 60 days if served anywhere else. Serve the defence on every other party, complete an Affidavit of Service (Form 16B) for each, and file the defence and proof of service with the court. Small Claims version: you have 20 days from service to file a Defence (Form 9A), serve it on every plaintiff, file Affidavits of Service (Form 8A), and pay a $77 filing fee.",
    forms: ["18A", "16B", "9A", "8A"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
  },
  {
    n: 3,
    title: "Notice of Intent to Defend (+10 days)",
    body: "If you need more time, serve and file a Notice of Intent to Defend (Form 18B, Rule 18.02) within the original response period and you get 10 extra days — 20 days becomes 30 days when served in Ontario. This buys time; it does not replace the defence itself.",
    forms: ["18B"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
  },
  {
    n: 4,
    title: "Counterclaim / crossclaim / third-party options",
    body: "Alongside or instead of a plain defence, you can try to settle at any stage. You can also bring a Counterclaim (Form 27A/27B) if the plaintiff owes you money, a Crossclaim (Form 28A) against another defendant, or a Third Party Claim (Form 29A) against someone who is not a party. Small Claims version: a Defendant's Claim (Form 10A) — the Small Claims counterclaim — costs $108 and must be filed within 20 days of filing your Defence.",
    forms: ["27A/27B", "28A", "29A", "10A"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
  },
  {
    n: 5,
    title: "If you do nothing — noting in default",
    body: "If you do not respond, the plaintiff may file proof of service and ask the registrar to note you in default (Rule 19.01). Once noted in default you are deemed to admit every factual allegation in the claim (Rule 19.02); you generally cannot deliver a defence or take any other step without leave or the plaintiff's consent (except a motion to set aside); and you generally stop receiving notice of further steps. The plaintiff can then get default judgment — signed by the registrar for a debt or liquidated sum, possession of land or property, or a mortgage (Rule 19.04), or by motion before a judge for unliquidated damages (Rule 19.05). A default judgment can be enforced against your property and assets. It can be set aside by the court 'on such terms as are just' (Rules 19.03, 19.08) — but that is discretionary, not automatic, and delay hurts. Small Claims version: if noted in default, ask the plaintiff to consent (Form 11.2A) or move to set aside (Form 15A, $127 fee).",
    forms: ["19D", "15A", "11.2A"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
  },
  {
    n: 6,
    title: "Mandatory mediation",
    body: "Most civil actions in Toronto, Ottawa and Windsor (Essex) must attend mediation, generally within 180 days after the first defence is filed (Rule 24.1; Rule 75.1 covers contested estates in the same places). Extensions by consent or court order are common in practice. Elsewhere in Ontario there is no compulsory mediation rule, but judges expect a genuine settlement attempt. The mediator does not decide anything; everything said in mediation is confidential and without prejudice.",
    forms: [],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
  },
  {
    n: 7,
    title: "Discovery",
    body: "Discovery (Rules 29.1–35) has three parts: a Discovery Plan agreed within 60 days of the close of pleadings; an Affidavit of Documents (Form 30A/30B) — you must disclose every relevant document, even if it is harmful to your case (Rule 30.02); and examinations for discovery — oral questioning under oath, up to 7 hours per party (Form 34A notice). Discovery helps both sides assess strengths and weaknesses, narrow the issues and reach settlement.",
    forms: ["30A/30B", "34A"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
  },
  {
    n: 8,
    title: "Settlement / Rule 49 offers",
    body: "Parties may settle at any time. A Rule 49 offer to settle must be in writing, made at least 7 days before trial, and left open until trial starts — and it carries cost consequences (see the Costs section). In Small Claims Court, a settlement conference is mandatory before trial; serve your documents and a List of Proposed Witnesses (Form 13A) at least 14 days before it. Most civil cases settle and never reach trial — estimates range from about 40% settling at mandatory mediation to about 95% settling before trial.",
    forms: ["13A"],
    source: "https://www.ontario.ca/page/being-sued-small-claims-court",
  },
  {
    n: 9,
    title: "Set down, pre-trial, trial",
    body: "Once defences are filed and discovery is done, the case is set down for trial by filing a Trial Record (Rule 48). An action can be dismissed for delay if it is not set down or settled within 5 years of starting — no notice is given before dismissal, though a timetable or status hearing can save it. A pre-trial conference (Rule 50) must be attended by all parties before trial and should be scheduled within 180 days of set-down; it discusses settlement, simplification of the issues and trial length, and the pre-trial judge cannot preside at trial unless all parties consent. Trial is by judge alone unless a jury is requested (Form 47A; juries are rare in civil cases and unavailable for some claims). Parties call witnesses (Summons to Witness, Form 53A) and enter documents as exhibits. Judgment may be given immediately or reserved.",
    forms: ["47A", "53A"],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
  },
  {
    n: 10,
    title: "After judgment / enforcement",
    body: "Winning does not guarantee payment. Enforcement (Rule 60) is by garnishment, seizure and sale, or examination in aid of execution. If a judgment is against you, do not ignore it — get advice promptly; there may be ways to challenge it or to arrange payment. If you cannot afford court fees, you can request a fee waiver.",
    forms: [],
    source: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
  },
];

export const WHICH_COURT: Array<{ forum: string; limit: string; notes: string }> = [
  {
    forum: "Small Claims Court (branch of the Superior Court of Justice)",
    limit: "$50,000 or less",
    notes: "Money or return of personal property, excluding interest and costs. The limit rose from $35,000 to $50,000 on 1 Oct 2025 (O. Reg. 42/25 amending O. Reg. 626/00). You may abandon the excess to stay in Small Claims Court. Much of the web still says $35,000 — that is out of date.",
  },
  {
    forum: "Superior Court — Simplified Procedure (Rule 76)",
    limit: "Up to $200,000",
    notes: "Limited discovery, shorter trials, capped costs.",
  },
  {
    forum: "Superior Court — Ordinary Procedure",
    limit: "Over $200,000, no upper limit",
    notes: "Also used where only a Superior Court judge can grant the order sought.",
  },
];

export const KEY_FORMS: Array<{ form: string; name: string; when: string }> = [
  { form: "14A/14B", name: "Statement of Claim", when: "Starts a Superior Court action — the document you are served with." },
  { form: "14C", name: "Notice of Action", when: "Gives 30 more days to file the claim (Form 14D)." },
  { form: "18A", name: "Statement of Defence", when: "Your response to a Superior Court claim — due 20 days after service in Ontario (40 days elsewhere in Canada or the US, 60 days elsewhere)." },
  { form: "18B", name: "Notice of Intent to Defend", when: "Filed within the original response period to buy 10 extra days (20 days becomes 30 in Ontario)." },
  { form: "16B", name: "Affidavit of Service", when: "Proof that a document was served; file one for each party served." },
  { form: "27A/27B", name: "Counterclaim", when: "Your claim back against the plaintiff." },
  { form: "28A", name: "Crossclaim", when: "A claim against another defendant in the same action." },
  { form: "29A", name: "Third Party Claim", when: "A claim against someone who is not a party to the action." },
  { form: "30A/30B", name: "Affidavit of Documents", when: "Lists every relevant document you have, had, or claim is privileged — including documents that hurt your case (Rule 30)." },
  { form: "34A", name: "Notice of Examination", when: "Notice for an examination for discovery (up to 7 hours per party)." },
  { form: "47A", name: "Jury Notice", when: "Requests a jury trial instead of judge alone." },
  { form: "19D", name: "Requisition for Default Judgment", when: "Asks the registrar to sign default judgment after a party is noted in default." },
  { form: "7A", name: "Plaintiff's Claim (Small Claims)", when: "Starts a Small Claims Court action." },
  { form: "9A", name: "Defence (Small Claims)", when: "Your response in Small Claims Court — due 20 days after service, $77 filing fee." },
  { form: "8A", name: "Affidavit of Service (Small Claims)", when: "Proof of service in a Small Claims Court matter." },
  { form: "10A", name: "Defendant's Claim (Small Claims)", when: "Small Claims counterclaim — $108, filed within 20 days of filing your Defence." },
  { form: "13A", name: "List of Proposed Witnesses (Small Claims)", when: "Served at least 14 days before a Small Claims settlement conference." },
];

export const LIMITATIONS: Array<{ title: string; body: string }> = [
  {
    title: "Two years from discovery — the basic period",
    body: "Under the Limitations Act, 2002 (sections 4–5), a claim must generally be started within 2 years of discovering it. Discovery means when the person knew, or a reasonable person ought to have known: (i) an injury or loss occurred, (ii) it was caused by an act or omission, (iii) who was responsible, and (iv) that a proceeding would be an appropriate remedy.",
  },
  {
    title: "15-year ultimate period",
    body: "Under section 15 of the Limitations Act, 2002, no claim can be started more than 15 years after the act or omission it is based on, regardless of when it was discovered.",
  },
  {
    title: "The clock is paused for minors and incapable persons",
    body: "The limitation clock generally does not run while the claimant is a minor or incapable.",
  },
  {
    title: "Some claims have much shorter notice periods",
    body: "Special shorter rules exist for some claim types — for example, 10 days' written notice to a municipality for a sidewalk or roads claim, 60 days for snow or ice on private property, and 7 days to notify your own insurer after a car accident. Special rules also exist for defamation notice and Construction Act liens. Check the rule for your specific claim type — the two-year period is not the only deadline that can apply.",
  },
  {
    title: "A proposal to extend the period to 3 years is NOT law",
    body: "A proposal in the Civil Rules Review to extend the basic limitation period to 3 years had not become law as of October 2026. Do not rely on it.",
  },
];

export const COSTS: {
  hourly: Array<{ label: string; range: string; note: string }>;
  feeStructures: Array<{ name: string; body: string }>;
  courtFees: Array<{ item: string; fee: string; note: string }>;
  adverse: Array<{ title: string; body: string }>;
  totals: Array<{ label: string; body: string }>;
  savingTips: string[];
} = {
  hourly: [
    {
      label: "Civil lawyers (general guides)",
      range: "$250–$400/hr",
      note: "Jurigo guide. Ranges vary by seniority, firm and complexity; there is no official rate card.",
    },
    {
      label: "Toronto litigation lawyers",
      range: "$400–$700/hr",
      note: "Starkman guide, depending on seniority.",
    },
    {
      label: "Broader guides",
      range: "$300–$600/hr",
      note: "A broader range quoted in general guides.",
    },
    {
      label: "Law clerks",
      range: "$150–$250/hr",
      note: "Routine work is often done by clerks or junior staff at a lower rate.",
    },
    {
      label: "HST and disbursements",
      range: "13% HST + disbursements on top",
      note: "HST (13%) and disbursements are charged on top of the hourly rate. Time is usually billed in 6-minute (0.1 hour) increments.",
    },
  ],
  feeStructures: [
    {
      name: "Hourly (most common in civil litigation)",
      body: "The lawyer bills for time actually spent — drafting, court, meetings, document review, correspondence. Ask for a written estimate before work starts.",
    },
    {
      name: "Retainer",
      body: "An advance deposit held in the firm's trust account and billed against as work is done. It is NOT the price of the case: top-ups are normal, and any unused balance is refunded. The amount scales with the matter — a demand letter needs a modest deposit, a straightforward lawsuit more, and complex commercial, construction or shareholder matters the most. (Family-law retainer examples of $2,000–$10,000 seen in the same market are NOT civil-litigation retainers — do not use them as a guide here.)",
    },
    {
      name: "Flat / block fees",
      body: "A fixed price for a defined piece of work — a demand letter, a specific motion, a contract review, a written opinion. Most lawyers will not quote a flat fee for a whole litigation matter because the scope is driven by the other side.",
    },
    {
      name: "Contingency ('no win, no fee')",
      body: "The lawyer is paid only if you win, as a percentage of the recovery. Regulated under the Solicitors Act: since July 2021 agreements must use the government's standard-form agreement, state a single clear percentage, and be in writing. In personal-injury practice the percentage commonly falls between 20% and 40%. There is no fixed statutory percentage cap in Ontario, but a lawyer cannot recover more in fees than the client recovers (including costs, excluding disbursements and taxes). Contingency is banned in criminal, divorce and child/spouse support or custody matters (Solicitors Act s. 28.1). It is less common in commercial litigation, where hybrid arrangements (reduced hourly plus a smaller percentage) are more common. Even if you lose and pay no fee, you may still owe disbursements and the other side's costs.",
    },
    {
      name: "Unbundled / limited-scope retainers",
      body: "Hire a lawyer for one piece only — for example, reviewing a pleading, drafting one document, coaching you before a conference, or attending one motion — and do the rest yourself. Rule 3.2-1A of the Law Society of Ontario Rules of Professional Conduct requires the lawyer to advise on scope and affordability and to confirm the limited scope in writing and give you a copy. This is the main middle ground between full representation and pure self-representation.",
    },
  ],
  courtFees: [
    { item: "Issue a Statement of Claim (Superior Court)", fee: "$243", note: "O. Reg. 293/92. Pre-1 Jan 2027 indexation figure — re-check." },
    { item: "File a Statement of Defence or Notice of Intent to Defend", fee: "$194", note: "O. Reg. 293/92. Pre-1 Jan 2027 indexation figure — re-check." },
    { item: "File a Trial Record", fee: "$859", note: "O. Reg. 293/92. Pre-1 Jan 2027 indexation figure — re-check." },
    { item: "Notice of Motion", fee: "$339", note: "O. Reg. 293/92. Pre-1 Jan 2027 indexation figure — re-check." },
    { item: "Small Claims — Plaintiff's Claim", fee: "$108", note: "$228 for a frequent claimant. O. Reg. 332/16. Pre-1 Jan 2027 indexation figure — re-check." },
    { item: "Small Claims — Defence", fee: "$77", note: "O. Reg. 332/16. Pre-1 Jan 2027 indexation figure — re-check." },
    { item: "Small Claims — motion", fee: "$127", note: "O. Reg. 332/16. Pre-1 Jan 2027 indexation figure — re-check." },
    { item: "Small Claims — set aside a default judgment (Form 15A)", fee: "$127", note: "O. Reg. 332/16. Pre-1 Jan 2027 indexation figure — re-check." },
    { item: "Process servers", fee: "~$50–$150", note: "Approximate; varies by area and urgency." },
    { item: "Experts", fee: "$1,500–$5,000+/day", note: "Indicative only — quoted in one general guide for expert reports and attendance." },
    { item: "Fee waiver", fee: "Available on request", note: "You can request a waiver if you cannot afford court fees." },
  ],
  adverse: [
    {
      title: "Loser pays — but it is discretionary",
      body: "Ontario follows a 'loser pays' principle, but costs are discretionary (Courts of Justice Act s. 131; Rule 57). The successful party typically recovers only a portion of its fees, so a loser pays all of their own fees plus a portion of the winner's.",
    },
    {
      title: "Partial indemnity — the default, about 40–60%",
      body: "Partial indemnity is the default scale, about 40–60% of the winner's actual fees. (One guide quotes 30–70%; report it as a range, not a fixed percentage.)",
    },
    {
      title: "Substantial indemnity — about 1.5x partial indemnity",
      body: "Substantial indemnity is about 1.5 times partial indemnity and is often triggered by beating a Rule 49 offer to settle.",
    },
    {
      title: "Full indemnity is rare",
      body: "Full indemnity is rare — generally only for reprehensible conduct or where a contract provides for it.",
    },
    {
      title: "Small Claims representation costs are capped at 15%",
      body: "Under s. 29 of the Courts of Justice Act, a costs award for legal representation in Small Claims Court generally cannot exceed 15% of the amount claimed, unless the court penalises unreasonable conduct. On a $50,000 claim that is $7,500. (On the old $35,000 limit it was $5,250 — many sources still quote the old figure.)",
    },
    {
      title: "Rule 49 offers change the costs outcome",
      body: "A Rule 49 offer must be in writing, made at least 7 days before trial, and left open until trial starts. If a plaintiff beats their own offer at trial: partial indemnity to the offer date, substantial indemnity after. If a defendant beats their offer (the plaintiff does no better than the offer): the defendant gets partial indemnity costs from the offer date — even though the plaintiff 'won'. Failing to make, or unreasonably rejecting, a reasonable offer is a recognised source of adverse costs.",
    },
    {
      title: "Winning does not guarantee payment",
      body: "If you win, the loser may still not pay; enforcement costs more fees.",
    },
  ],
  totals: [
    {
      label: "A straightforward civil claim",
      body: "Might resolve for $25,000–$50,000 in legal fees (indicative).",
    },
    {
      label: "A multi-day Superior Court trial",
      body: "A six-figure undertaking for each side (indicative).",
    },
    {
      label: "Complex commercial litigation",
      body: "Can run $150,000+ (indicative).",
    },
    {
      label: "Discovery is usually the largest pre-trial cost block",
      body: "Discovery costs scale with document volume — the more documents, the more it costs.",
    },
  ],
  savingTips: [
    "Bring the contract, a one-page chronology, and all key correspondence to the first consultation. An hour of your time compiling documents saves your lawyer multiple hours (at a higher rate) sorting through them.",
    "Use the right person for the right task — junior staff or a paralegal for routine work.",
    "Consolidate questions into one email or a weekly update instead of many billable calls.",
    "Use Rule 49 offers strategically.",
    "Resolve at mediation when the numbers support it — about 70–80% of matters settle.",
    "Ask for stage-by-stage estimates (pleadings, discovery, motions, trial) rather than one end-to-end figure.",
    "If a lawyer's bill seems wrong, ask for an explanation. Ontario has a statutory assessment process under the Solicitors Act where an Assessment Officer reviews the account.",
  ],
};

export const FREE_HELP: Array<{
  name: string;
  what: string;
  who: string;
  contact: string;
  link: string;
  caution?: string;
}> = [
  {
    name: "Steps to Justice (CLEO-led partnership)",
    what: "Free, plain-language, step-by-step legal information (not advice) on Tribunals & Courts, Debt & Consumer, Employment, Housing and more. Guided Pathways are free online interviews that fill in court forms, including Small Claims Court — the Plaintiff's Claim, and since December 2024, responding to a claim: Defence (Form 9A) and Defendant's Claim (Form 10A). Partners include CLEO, Legal Aid Ontario, the Law Society of Ontario, Ontario courts and Tribunals Ontario.",
    who: "Anyone in Ontario, free, no income test for information.",
    contact: "Website only",
    link: "https://stepstojustice.ca/",
  },
  {
    name: "CLEO (Community Legal Education Ontario)",
    what: "Plain-language publications and the Steps to Justice site; clinic directory. Publishes lawyer-reviewed public legal education.",
    who: "Anyone.",
    contact: "Website only",
    link: "https://www.cleo.on.ca/",
  },
  {
    name: "Legal Aid Ontario (LAO)",
    what: "Certificates (a voucher paying a private lawyer for a set number of hours), duty counsel, and summary advice by phone. LAO also funds 72 community legal clinics and 17 specialty clinics. Critical limit: certificates are for the most serious cases — criminal (likely jail), serious family, immigration/refugee, domestic violence. General civil litigation (contract, debt, property, personal injury) is very limited and NOT routinely covered by a certificate. Clinics cover housing, employment, social assistance, WSIB, human rights and similar — not general civil lawsuits.",
    who: "Financial test AND the matter must be covered. Certificate income thresholds (2020 figures, still cited in 2026 — verify before relying on them): 1 person $18,795 gross per year; 2 people $32,131; 3 people $39,352; 4 people $45,289; 5+ people $50,803. Some people must contribute or repay. Criminal and duty-counsel thresholds were raised to $45,440 (households of 1–4) in March 2025, in effect to spring 2028 (secondary sources — verify).",
    contact: "1-800-668-8258 / 416-979-1446 (GTA), Mon–Fri 8am–5pm",
    link: "https://www.legalaid.on.ca/",
    caution: "Income thresholds are 2020 figures and the March 2025 criminal/duty-counsel figure is from secondary sources — verify current thresholds at legalaid.on.ca before relying on them.",
  },
  {
    name: "Community legal clinics",
    what: "Free, confidential information, advice and sometimes representation from clinic lawyers and community legal workers (sometimes law students supervised by lawyers). Most give brief 'summary advice' without asking about finances.",
    who: "Low income; the issue must be one the clinic handles; you must live in the clinic's catchment area. Most clinics handle housing, employment and benefits — not general civil litigation.",
    contact: "Find a clinic via Legal Aid Ontario",
    link: "https://www.legalaid.on.ca/legal-clinics",
  },
  {
    name: "Pro Bono Ontario — Free Legal Advice Hotline",
    what: "Up to 30 minutes of free legal advice and assistance by phone from volunteer lawyers on civil matters (employment, housing, consumer/debt, going to court, appeals, powers of attorney mornings only, small business/charities). No family, immigration or criminal matters. Brief service during the call only — not ongoing representation, no call-backs. One consultation per day; unblock your number before calling.",
    who: "People who cannot afford a lawyer.",
    contact: "1-855-255-7256, Mon–Fri 9am–5pm",
    link: "https://www.probonoontario.org/free-legal-advice-hotline/",
  },
  {
    name: "Law Help Ontario (Pro Bono Ontario)",
    what: "Free summary advice, help completing court forms, and representation at certain appearances for low-income self-represented litigants with civil (non-family) matters; court-based help centres in Toronto (47 Sheppard Ave E, Small Claims; 393 University Ave, Superior Court) and Ottawa (161 Elgin St), plus the hotline.",
    who: "Low-income, self-represented, civil matters.",
    contact: "Via Pro Bono Ontario; hotline 1-855-255-7256",
    link: "https://www.lawhelpontario.org",
    caution: "Verify current locations and hours before relying on them — the centre locations come from a 2014 guide and Pro Bono Ontario's current site centres on the hotline.",
  },
  {
    name: "Law Society of Ontario — Lawyer Referral Service",
    what: "One referral to a lawyer or paralegal who gives a free consultation of up to 30 minutes to help determine your rights and options. The lawyer must respond within 3 business days. One referral per issue; it cannot find a contingency or pro bono lawyer.",
    who: "Any Ontario resident, no income test. Non-residents may use the Directory but with no free-consultation guarantee. There is a crisis line for people who cannot use the online form.",
    contact: "Request at findlegalhelp.ca; crisis line 1-855-947-5255 / 416-947-5255, Mon–Fri 9–5",
    link: "https://lso.ca/public-resources/finding-a-lawyer-or-paralegal/law-society-referral-service",
  },
  {
    name: "Ontario Legal Information Centre",
    what: "Free 30-minute meeting with a lawyer online or by phone, in English or French, on any legal topic. Gives legal information and referrals, not legal advice.",
    who: "Anyone in Ontario.",
    contact: "1-844-343-7462",
    link: "https://legalinfocentre.ca",
  },
  {
    name: "JusticeNet",
    what: "Directory of Ontario lawyers, paralegals and mediators who charge reduced fees on a published sliding scale: lawyers $130–$200/hr, paralegals $80–$130/hr, mediators $100–$150/hr, depending on income and household size.",
    who: "Own yearly income after tax under $70,000 (household of 1–2) or under $90,000 (household of 3+). No Legal Aid Ontario application or refusal needed. Registration is $25 once (plus tax; free if net income is under $25,000; refundable if unhappy). The professional confirms eligibility.",
    contact: "Website only",
    link: "https://www.justicenet.ca/who-qualifies/",
  },
  {
    name: "CanLII",
    what: "Free public access to Canadian court decisions, legislation and legal commentary — the same database lawyers use. No account needed to read.",
    who: "Anyone, free. It does not tell you how a decision applies to your case.",
    contact: "Website only",
    link: "https://www.canlii.org/",
  },
  {
    name: "Ontario courts self-help guides",
    what: "Ministry of the Attorney General Small Claims Court guides, the Superior Court 'Steps to a Civil Case' guide, and Ontario Court Forms at ontariocourtforms.on.ca. Court staff can give procedural information, not legal advice.",
    who: "Anyone.",
    contact: "Website only",
    link: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
  },
  {
    name: "Law school / student clinics (SLASS)",
    what: "Law students supervised by lawyers give advice and representation in, for example, Small Claims and civil disputes under $50,000, landlord and tenant matters, minor criminal matters and tribunals. Funded by Legal Aid Ontario; six Ontario law schools.",
    who: "Low-income; intake by appointment.",
    contact: "Via Legal Aid Ontario",
    link: "https://www-legacy.legalaid.on.ca/en/getting/typesofhelp.asp",
    caution: "Old sources say the civil limit is $35,000 — verify the current limit before relying on it.",
  },
  {
    name: "211 Ontario",
    what: "Free helpline and website referring you to community, social, health and government services, including legal clinics.",
    who: "Anyone.",
    contact: "Call 2-1-1",
    link: "https://on.211.ca",
  },
  {
    name: "Law Society of Ontario — Lawyer and Paralegal Directory",
    what: "Check that a lawyer is licensed, by name, city or postal code. (Not free legal help — a way to verify the person you are dealing with.)",
    who: "Anyone.",
    contact: "Website only",
    link: "https://lso.ca/public-resources/finding-a-lawyer-or-paralegal/lawyer-and-paralegal-directory",
  },
];

export const MISTAKES: Array<{ title: string; body: string }> = [
  {
    title: "Missing the limitation period or a procedural deadline",
    body: "Once a limitation period expires, the claim is generally lost for good, regardless of its merits. The 20-day defence deadline, the two-year limitation period, and shorter notice periods for some claim types (for example, defamation against a newspaper or broadcaster) can all end a case before it starts.",
  },
  {
    title: "Suing or defending in the wrong court or track",
    body: "Filing in the wrong track can mean your claim gets transferred, delayed, or requires you to start over. Confirm the track before filing — thresholds are periodically adjusted (see the $35,000 to $50,000 Small Claims change on 1 Oct 2025).",
  },
  {
    title: "Serving or filing documents incorrectly",
    body: "Informal service — a text, an email with no follow-up — may not count as valid service, and proof of service usually must be filed. Improper service can delay a case for months or give the other side grounds to challenge the proceeding.",
  },
  {
    title: "Going to trial without a real evidence plan",
    body: "Knowing the story is not proving it. You need organised documents, witnesses lined up in advance, and evidence presented in an order that supports the claim.",
  },
  {
    title: "Ignoring or under-preparing for the settlement conference",
    body: "In Small Claims Court the settlement conference is mandatory before trial. Treating it as a formality wastes a chance to resolve or narrow the case — and coming without a clear sense of what you would accept to settle is a common failure. Non-attendance or coming unprepared can lead to costs, striking a defence, or dismissal.",
  },
  {
    title: "Underestimating the cost of losing",
    body: "People focus on the amount claimed and ignore loser-pays costs exposure. If you lose, you pay your own fees plus a portion of the winner's — and refusing a reasonable settlement can make costs worse (Rule 49).",
  },
  {
    title: "Treating the courtroom as a venue for the whole story",
    body: "Judges decide on the legal issues and admissible evidence, not every grievance in the broader relationship. Background detail that is not legally relevant wastes time and credibility.",
  },
  {
    title: "Small Claims-specific mistakes",
    body: "Suing a party who lacks standing; failing to mitigate damages (you must take reasonable steps to limit loss — for example, hire another contractor to repair, then claim the cost); seeking the wrong remedy (Small Claims generally awards money or return of property only); expecting compensation for time spent preparing the claim or for pain and suffering from litigating; refusing a reasonable settlement (cost consequences apply — the successful party can recover up to 15% of the claim in costs, and more under Rule 14 offers).",
  },
  {
    title: "What good preparation looks like: bring the documents, not the story",
    body: "Bring the documents rather than the story. The contract, the correspondence, the order, the demand letter and a one-page chronology with dates will let a lawyer give you a useful answer in an hour. Two hours of narrative without documents usually produces a polite response and an invitation to send the documents. Expect a conflicts check before details are heard.",
  },
  {
    title: "You can get help late — but sooner preserves options",
    body: "You can retain a lawyer at any point in a lawsuit, even if you have already made some of these mistakes. The sooner you get help after realising a problem, the more options remain. Courts have discretion to relieve against a missed step, but it is not guaranteed.",
  },
];

export const PROBLEMS: Array<{ quote: string; evidence: string; source: string }> = [
  {
    quote: "I can't afford a lawyer — cost is the reason, not a choice.",
    evidence: "The primary barrier in the Macfarlane study (2013) and in every NSRLP intake report since. 'The vast majority… made the choice for financial reasons, and indeed had tried but failed to find lawyers they could afford.' Macfarlane, National Self-Represented Litigants Project: Identifying and Meeting the Needs of Self-Represented Litigants — Final Report (May 2013), based on interviews with 283 self-represented litigants in Ontario, Alberta and BC plus 107 service providers.",
    source: "https://accesstojustice.net/2013/05/21/important-new-canadian-report-highlights-challenges-facing-the-self-represented-and-innovation-and-research-lessons-for-the-us/",
  },
  {
    quote: "I slowly was losing my savings and realized my only option was to self-represent.",
    evidence: "Direct quote from a self-represented litigant, NSRLP Intake Report 2021–2023 (268 respondents, 1 Jul 2021–30 Sep 2023).",
    source: "https://www.slaw.ca/2024/04/02/can-self-represented-litigants-access-justice-nsrlps-new-intake-report/",
  },
  {
    quote: "53% ran out of money mid-case.",
    evidence: "53% of Macfarlane's sample had been represented earlier — three-quarters by a private lawyer, the rest legally aided — then funding ran out, 'often resentful that despite significant expenditures… they were still not at the end of their action.' NSRLP 2019–2021: about 70% had worked with a lawyer at some point.",
    source: "https://representingyourselfcanada.com/reporting-on-srls-and-their-experiences-nsrlps-newest-intake-report/",
  },
  {
    quote: "Too much for legal aid, too little for a lawyer.",
    evidence: "'Many respondents were ineligible for legal aid and other pro bono services, as they were above income thresholds, while still being unable to afford ongoing legal services.' (NSRLP/CLEO webinar slides, 2024 intake data.)",
    source: "https://2025dev.cleoconnect.ca/wp-content/uploads/2024/07/2024-07-24-Going-to-court-without-a-lawyer-tips-and-traps-slides.pdf",
  },
  {
    quote: "I don't know what to do first.",
    evidence: "'A large number of the litigants became confused and overwhelmed by the tasks involved… finding the online material not helpful in addressing the particular practical steps they faced.' Online resources 'focus too much on legal technicalities and not enough on practicalities like presentation of evidence, negotiation etc.' (Macfarlane 2013.)",
    source: "https://www.slaw.ca/2013/05/08/macfarlane-study-on-self-represented-litigants-released/",
  },
  {
    quote: "Lost in documents and forms.",
    evidence: "Registry experience reported by Macfarlane: 'no substitute for sitting in the court registry and watching the mayhem around you as people are told their documents are wrong and they will have to go up again.'",
    source: "https://www.canadianlawyermag.com/news/general/walking-a-mile-in-their-shoes/272550",
  },
  {
    quote: "It is lonely and scary trying to find help when you cannot afford a lawyer.",
    evidence: "Direct quote from a self-represented litigant in NSRLP/CLEO 2024 slides. Harder with disabilities, fluctuating mental health or cognitive difficulties — same source.",
    source: "https://2025dev.cleoconnect.ca/wp-content/uploads/2024/07/2024-07-24-Going-to-court-without-a-lawyer-tips-and-traps-slides.pdf",
  },
  {
    quote: "Stress, health, job and money damage.",
    evidence: "Consequences in Macfarlane: 'depletion of personal funds and savings… instability or loss of employment caused by the amount of time required to manage their legal case; social and emotional isolation… and a myriad of health issues both physical and emotionally.'",
    source: "https://www.slaw.ca/2013/05/08/macfarlane-study-on-self-represented-litigants-released/",
  },
  {
    quote: "The system is stacked against me.",
    evidence: "'I feel like court officials are dismissive of SRLs. I liken this experience to being gaslit, being made to question your perception of reality, being told constantly that you are wrong.' And: 'When I was self-represented and unable to afford a lawyer, judges have assumed that I chose to appear before them self-represented rather than accept the advice of a lawyer.' NSRLP 2021–2023. In 2019–2021, 'the vast majority… expressed a view of the Canadian justice system as fundamentally unfair and/or unjust.'",
    source: "https://www.slaw.ca/2024/04/02/can-self-represented-litigants-access-justice-nsrlps-new-intake-report/",
  },
  {
    quote: "Even a 30-year litigation lawyer found self-representing daunting.",
    evidence: "'I was a civil litigation lawyer for over 30 years. Regardless of my legal sophistication and extensive experience, it is a daunting experience to self-represent. Costs of every step are very high. Results are always extremely uncertain. The application of the law is often perplexing.' NSRLP 2019–2021.",
    source: "https://representingyourselfcanada.com/reporting-on-srls-and-their-experiences-nsrlps-newest-intake-report/",
  },
  {
    quote: "Finding help is hard.",
    evidence: "Gateways to Justice (PBO/NSRLP, Jul 2024; 204 Pro Bono Ontario clients, 34 NSRLP users, 15 agencies): 60% of Pro Bono Ontario hotline clients rated their search for legal help as medium-to-high difficulty; 60% had contacted at least one other provider first, 30% three or more. Difficulties included sorting where to go, determining eligibility, telling their story repeatedly, waiting for call-backs, and being referred to places that could not help. Pro Bono Ontario can answer only 1 in 3 calls; 28% of clients' issues were too complex or out of scope.",
    source: "https://assets.law360news.com/2397000/2397891/gateways%20to%20justice.pdf",
  },
  {
    quote: "55% of those who got lawyer help rated it poor.",
    evidence: "In the 2021–2023 intake data, of self-represented litigants who received assistance from lawyers, 55% said the service was poor, 19.6% moderate, only 14.3% well satisfied (NSRLP/CLEO 2024 slides). Treat this as self-selected survey data, not a representative satisfaction rate.",
    source: "https://2025dev.cleoconnect.ca/wp-content/uploads/2024/07/2024-07-24-Going-to-court-without-a-lawyer-tips-and-traps-slides.pdf",
  },
  {
    quote: "43% live with cognitive or physical impairments.",
    evidence: "43% of 2021–2023 respondents identified as having cognitive and/or physical impairments (41% in 2019–2021). They reported extra barriers including technology barriers, difficulty obtaining court accommodations, and a toll on physical and mental health. 'An alarming portion' also reported discrimination on the basis of disability, gender and/or race.",
    source: "https://www.slaw.ca/2024/04/02/can-self-represented-litigants-access-justice-nsrlps-new-intake-report/",
  },
  {
    quote: "Delay: civil cases commonly take 2–5 years to trial.",
    evidence: "Civil cases commonly take 2–5 years to trial (Dickinson Wright guide); a Peel-region guide puts a typical case at 18–36 months. At the Landlord and Tenant Board, Ontario's Ombudsman (May 2023, Administrative Justice Delayed, Fairness Denied) found the Board 'fundamentally failing' to deliver swift justice; tenants waited up to two years, landlords 6–9 months for a hearing; virtual hearings were described as 'chaotic', with tenants disproportionately on phone (55.6%) vs landlords on video (74%).",
    source: "https://www.dwlaw.com/news-alerts/mednick-the-litigation-process-in-on",
  },
  {
    quote: "Who self-represented litigants are.",
    evidence: "Predominantly over 50 (over half in both recent intake reports); highly educated — about 40% university degree plus about 27% college diploma (2021–2023); diverse first languages (English majority; French, Mandarin, Punjabi, Spanish, Urdu, German, Polish also reported — the intake form is English-only, so non-English speakers are under-counted); over half earned under $30,000 per year (2019–2021; 43.5% under $30,000 in 2021–2023); 89.3% said the opposing party was represented.",
    source: "https://www.slaw.ca/2024/04/02/can-self-represented-litigants-access-justice-nsrlps-new-intake-report/",
  },
  {
    quote: "What people say they want.",
    evidence: "Coaching and unbundled help, practical step-by-step guidance (not just legal technicalities), the same judge each time, and plain-language help with forms, evidence presentation and negotiation. (Macfarlane summaries; NSRLP resources.)",
    source: "https://representingyourselfcanada.com",
  },
  {
    quote: "The scale of the problem: 48.4% of adult Canadians experience a serious civil or family problem in 3 years.",
    evidence: "48.4% of adult Canadians experience at least one serious civil or family justice problem in a three-year period — about 11.4 million people; in Ontario the rate was 54% (pre-COVID). Only 6.7% used the courts to resolve the problem. Of those whose problem was resolved, 70% felt they achieved little or nothing of what they expected and 46% felt the outcome was unfair. Canadian Forum on Civil Justice, Everyday Legal Problems and the Cost of Justice in Canada: Overview Report (2016).",
    source: "https://www.slaw.ca/2017/12/11/to-build-public-support-for-access-to-civil-justice-we-have-to-let-the-public-know-that-access-to-justice-is-for-them-too/",
  },
  {
    quote: "The system is 'too complex, too slow and too expensive'.",
    evidence: "The Action Committee on Access to Justice (Cromwell, 2013) concluded Canada's civil and family system is 'too complex, too slow and too expensive'; cost, delay and complexity are the key barriers.",
    source: "https://librarypublications.ola.org/ld.php?content_id=37351459",
  },
  {
    quote: "Most cases settle — only a small minority reach trial.",
    evidence: "Estimates conflict because they measure different things: the Ontario Bar Association cites the Mandatory Mediation Program settling about 40% of cases completely; Starkman puts 70–80% of civil matters settling; Dickinson Wright and others say about 95% settle before trial; a 2024 Superior Court figure cited by a mediation guide is 3,539 trials out of 75,561 new civil proceedings (under 5%). Present as a range, not a single percentage.",
    source: "https://www.OBA.org/why-we-need-to-implement-province-wide-mandatory-mediation-in-ontario/",
  },
];

export const FIRST_MEETING: { bringList: string[]; questions: string[] } = {
  bringList: [
    "One-page chronology (key events in date order: agreements signed, payments due and made, notices received, meetings, court documents served). If you do not know an exact date, say so — approximate dates beat false confidence.",
    "Parties list — full legal names, roles, and lawyers involved for every relevant person or organisation (small naming errors create confusion later, and lawyers need these for conflict checks), plus witness names.",
    "The 5–10 most important documents, plus a short index listing each document, its date and why it matters. If there are hundreds, flag the most important — do not bring an unlabelled mass.",
    "All court materials you have received.",
    "A list of every deadline and urgent risk — bring every notice, court document or communication containing a date; flag if money is being transferred, property may be sold, or evidence may disappear.",
    "A short written statement of the outcome you want.",
    "Your written questions for the lawyer.",
    "ID (the Law Society requires lawyers to verify identity).",
  ],
  questions: [
    "What are the weaknesses in my position?",
    "What will this cost to get through discovery, and what will it cost to get to trial?",
    "How long will each stage take?",
    "What would you do if you were me?",
    "Is there a resolution short of litigation I should pursue first?",
    "Who will run the file day to day?",
    "What is the limitation period for my specific type of claim?",
    "Have you handled cases like mine — or against this insurer or company — before?",
    "How long do cases like mine typically take?",
    "How are fees calculated, what does the current scope include, what disbursements may arise, when are estimates revisited, and who authorises additional work?",
    "Can we take it in stages so I can reassess as the case develops?",
    "What are the realistic outcomes and costs — not only the best case?",
  ],
};

export const DOC_SORTING: { folders: string[]; naming: string; rules: string[] } = {
  folders: [
    "Contract",
    "Invoices & Payments",
    "Correspondence — with subfolders by person and date",
    "Photos",
    "Court Documents",
    "Receipts",
  ],
  naming: "YYYY-MM-DD — [type] — [who/what]",
  rules: [
    "Index, don't dump: a short index listing each document, its date and why it matters; identify the 5–10 most important.",
    "Preserve, don't edit: do not edit or delete unfavourable messages, send an angry demand simply because a consultation is booked, or contact represented parties in a way that may complicate the dispute. Preserve the record as it exists.",
    "Under Rule 30, a 'document' includes sound recordings, video, film, photographs, charts, graphs, maps, plans, surveys, books of account, and data or information in electronic form (emails, texts, social media).",
    "Every relevant document in your possession, control or power must be disclosed in an Affidavit of Documents (Form 30A/30B) — Schedule A (in your possession), Schedule B (privileged — listed but not produced), Schedule C (once had, no longer have) — whether or not it helps your case.",
    "Privilege (for example, lawyer communications) protects production, not listing.",
    "The duty to disclose is automatic, immediate and ongoing — file supplementary affidavits if more documents turn up (Rule 30.07). Your lawyer must certify they explained full disclosure to you (Rule 30.03(4)).",
    "Concealing or destroying documents can lead to cost sanctions, adverse inferences, or having a claim or defence struck (Rule 30.08).",
  ],
};

export const SOURCES: Array<{ name: string; link: string; note?: string }> = [
  {
    name: "Ontario.ca — Civil claims: suing and being sued",
    link: "https://www.ontario.ca/page/civil-claims-suing-and-being-sued",
  },
  {
    name: "Ontario.ca — Small claims court: being sued",
    link: "https://www.ontario.ca/page/being-sued-small-claims-court",
  },
  {
    name: "Ontario.ca — Small claims court: suing someone",
    link: "http://www.ontario.ca/page/suing-someone-small-claims-court",
  },
  {
    name: "Ontario Courts — Steps to a Civil Case (Superior Court)",
    link: "https://www.ontariocourts.ca/scj/guides-and-service-resources/guide-to-representing-yourself/civil-resources-to-help-self-represented-litigants/steps-to-civil-case/",
    note: "Some figures on this page were stale at Nov 2026 — cross-check the $50,000 Small Claims limit against Ontario.ca.",
  },
  {
    name: "Steps to Justice (CLEO)",
    link: "https://stepstojustice.ca/",
  },
  {
    name: "CLEO (Community Legal Education Ontario)",
    link: "https://www.cleo.on.ca/",
  },
  {
    name: "Ontario e-Laws — Rules of Civil Procedure (R.R.O. 1990, Reg. 194), Limitations Act, 2002, O. Reg. 626/00 and O. Reg. 42/25 (Small Claims limit)",
    link: "https://www.ontario.ca/laws/regulation/000626",
    note: "Amending regulation O. Reg. 42/25: https://www.ontario.ca/laws/regulation/r25042",
  },
  {
    name: "Ontario Court Forms",
    link: "https://ontariocourtforms.on.ca/",
  },
  {
    name: "Law Society of Ontario — Lawyer Referral Service",
    link: "https://lso.ca/public-resources/finding-a-lawyer-or-paralegal/law-society-referral-service",
    note: "Request a referral at https://www.findlegalhelp.ca",
  },
  {
    name: "Legal Aid Ontario",
    link: "https://www.legalaid.on.ca/",
  },
  {
    name: "Pro Bono Ontario — Free Legal Advice Hotline",
    link: "https://www.probonoontario.org/free-legal-advice-hotline/",
  },
  {
    name: "JusticeNet",
    link: "https://www.justicenet.ca/who-qualifies/",
  },
  {
    name: "Ontario Legal Information Centre",
    link: "https://legalinfocentre.ca",
    note: "Phone 1-844-343-7462.",
  },
  {
    name: "CanLII",
    link: "https://www.canlii.org/",
  },
  {
    name: "National Self-Represented Litigants Project (NSRLP)",
    link: "https://representingyourselfcanada.com",
  },
  {
    name: "Ontario.ca — Civil court fees",
    link: "https://www.ontario.ca/page/civil-court-fees#section-4",
  },
];
