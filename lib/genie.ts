/**
 * Legal Help App "Genie" — a floating helper built on the app's own
 * curated content. English only.
 *
 * Client-side only: keyword/intent matching over a fixed knowledge
 * base. No API key, no backend call, no cost, no LLM — Genie answers
 * from the app's own content (deadlines, court limits, limitation
 * periods, filing fees, the deadline calculator, free-help resources)
 * and from fixed guidance text about how each part of the app works.
 *
 * Every fact below is quoted exactly as the app states it in
 * lib/data.ts / lib/deadlines.ts (researched 28 Nov 2026). Nothing
 * here is re-derived from the web and no figure is invented.
 *
 * Compliance: this app gives direction and organisation only — NEVER
 * legal advice, never a conclusion about the user's own case. Every
 * substantive answer carries the short disclaimer. If a question goes
 * beyond the app's content, Genie says so plainly and points to the
 * free-help resources instead of inventing an answer.
 */

export const DISCLAIMER =
  "General information only — not legal advice. This app gives direction and organisation, not advice about your own case. Deadlines, limits and fees change — re-check them against Ontario.ca or e-Laws, or ask a lawyer, before relying on them.";

function withDisclaimer(body: string): string {
  return `${body}\n\n${DISCLAIMER}`;
}

interface Intent {
  id: string;
  keywords: string[];
  answer: string;
}

const FREE_HELP_POINTER =
  "For free help, start with the Free Help tab: Pro Bono Ontario's Free Legal Advice Hotline, 1-855-255-7256 (Mon–Fri 9am–5pm, up to 30 minutes of free legal advice by phone from volunteer lawyers on civil matters). You can also try Steps to Justice (stepstojustice.ca), the Law Society of Ontario's Lawyer Referral Service (findlegalhelp.ca — one referral, free consultation of up to 30 minutes), JusticeNet (justicenet.ca — reduced-fee lawyers), CanLII (canlii.org — free court decisions and legislation), or call 211 Ontario.";

const INTENTS: Intent[] = [
  {
    id: "greeting",
    keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening"],
    answer:
      "Hello! I'm Genie, your helper for the Legal Help App. I can answer questions from the app's own content — defence deadlines, the Small Claims Court limit, Simplified Procedure, limitation periods, court filing fees, how the deadline calculator works, and where to get free legal help. I give direction and organisation only — never legal advice, and never a conclusion about your own case. What would you like to know?",
  },
  {
    id: "defence",
    keywords: [
      "defence", "defense", "respond", "how long do i have", "file a defence",
      "statement of defence", "18a", "18b", "notice of intent", "served",
      "deadline to respond", "time to respond",
    ],
    answer: withDisclaimer(
      "In Superior Court you have 20 days after service to deliver a Statement of Defence (Form 18A, Rule 18.01) if you were served in Ontario; 40 days if served elsewhere in Canada or in the United States; 60 days if served anywhere else. Serve the defence on every other party, complete an Affidavit of Service (Form 16B) for each, and file the defence and proof of service with the court. In Small Claims Court you have 20 days from service to file a Defence (Form 9A), serve it on every plaintiff, file Affidavits of Service (Form 8A), and pay a $77 filing fee.\n\nIf you need more time, serve and file a Notice of Intent to Defend (Form 18B, Rule 18.02) within the original response period and you get 10 extra days — 20 days becomes 30 days when served in Ontario. This buys time; it does not replace the defence itself.\n\nThe clock starts on the date you were served, not the date printed on the claim. If you do nothing, the plaintiff may ask the registrar to note you in default (Rule 19.01) — once noted in default you are deemed to admit every factual allegation in the claim. Use the deadline calculator in the My Case tab (or the Start tab) to work out the exact date: it counts under Rule 3.01 and rolls forward if the last day is a holiday.",
    ),
  },
  {
    id: "small-claims",
    keywords: [
      "small claims", "small-claims", "50,000", "50000", "35,000", "35000",
      "which court", "what court", "limit",
    ],
    answer: withDisclaimer(
      "Small Claims Court (a branch of the Superior Court of Justice) handles money or return of personal property of $50,000 or less, excluding interest and costs. The limit rose from $35,000 to $50,000 on 1 Oct 2025 (O. Reg. 42/25 amending O. Reg. 626/00). You may abandon the excess to stay in Small Claims Court. Much of the web still says $35,000 — that is out of date.\n\nAbove that, Superior Court — Simplified Procedure (Rule 76) covers claims up to $200,000, with limited discovery, shorter trials and capped costs. Over $200,000 is Ordinary Procedure, with no upper limit. See the Case Types tab for the full comparison.",
    ),
  },
  {
    id: "simplified",
    keywords: ["simplified procedure", "simplified", "rule 76", "200,000", "200000", "ordinary procedure"],
    answer: withDisclaimer(
      "Superior Court — Simplified Procedure (Rule 76) covers claims up to $200,000, with limited discovery, shorter trials and capped costs. Over $200,000 is Ordinary Procedure, with no upper limit — also used where only a Superior Court judge can grant the order sought. Small Claims Court covers $50,000 or less (the limit rose from $35,000 to $50,000 on 1 Oct 2025).",
    ),
  },
  {
    id: "limitations",
    keywords: [
      "limitation", "limitations act", "two years", "2 years", "15 years",
      "15-year", "too late", "time limit to sue", "discover", "ultimate period",
    ],
    answer: withDisclaimer(
      "Under the Limitations Act, 2002 (sections 4–5), a claim must generally be started within 2 years of discovering it. Discovery means when the person knew, or a reasonable person ought to have known: (i) an injury or loss occurred, (ii) it was caused by an act or omission, (iii) who was responsible, and (iv) that a proceeding would be an appropriate remedy.\n\nUnder section 15 of the Limitations Act, 2002, no claim can be started more than 15 years after the act or omission it is based on, regardless of when it was discovered.\n\nThe limitation clock generally does not run while the claimant is a minor or incapable person. Some claims have much shorter notice periods — for example, 10 days' written notice to a municipality for a sidewalk or roads claim, 60 days for snow or ice on private property, and 7 days to notify your own insurer after a car accident. Check the rule for your specific claim type — the two-year period is not the only deadline that can apply.\n\nA proposal to extend the basic limitation period to 3 years is NOT law — it had not become law as of October 2026. Do not rely on it.",
    ),
  },
  {
    id: "fees",
    keywords: [
      "fee", "fees", "cost to file", "filing fee", "how much does it cost",
      "243", "194", "859", "trial record", "issue a claim", "court fees",
    ],
    answer: withDisclaimer(
      "Superior Court filing fees (O. Reg. 293/92 — pre-1 Jan 2027 indexation figures, re-check after that date): issue a Statement of Claim $243; file a Statement of Defence or Notice of Intent to Defend $194; file a Trial Record $859; Notice of Motion $339.\n\nSmall Claims Court fees (O. Reg. 332/16 — pre-1 Jan 2027 indexation figures): Plaintiff's Claim $108 ($228 for a frequent claimant); Defence $77; motion $127; set aside a default judgment (Form 15A) $127.\n\nOn top of court fees, expect process servers (~$50–$150), experts ($1,500–$5,000+/day, indicative only), and lawyer fees if you hire one — civil lawyers are often quoted at $250–$400/hr in general guides and $400–$700/hr for Toronto litigation lawyers, plus 13% HST and disbursements. If you cannot afford court fees, you can request a fee waiver. See the Costs tab for the full breakdown, including what happens if you lose (loser pays, but only a portion — partial indemnity is about 40–60% of the winner's actual fees).",
    ),
  },
  {
    id: "calculator",
    keywords: [
      "calculator", "deadline calculator", "calculate", "work out the date",
      "rule 3.01", "count days", "when is my deadline", "my deadline",
    ],
    answer: withDisclaimer(
      "The deadline calculator is in the My Case tab (and on the Start tab when you set up a case). Pick the deadline type — for example, 'Served in Ontario — 20 days' for a Statement of Defence (Form 18A), 'Served elsewhere in Canada or in the US — 40 days', 'Served anywhere else — 60 days', or 'Small Claims Court — 20 days' for a Defence (Form 9A) — enter the date you were served, and it works out the last day.\n\nIt counts under Rule 3.01: the period excludes the day of service and includes the last day; if the last day is a holiday (Saturday, Sunday, or a named Ontario court holiday), the period runs to the next day that is not a holiday. This calculator is a guide only — always confirm a deadline with the court or a lawyer before relying on it.",
    ),
  },
  {
    id: "free-help",
    keywords: [
      "free help", "free legal", "pro bono", "legal aid", "help for free",
      "cannot afford", "can't afford", "lawyer for free", "hotline",
      "1-855-255-7256", "steps to justice", "justicenet", "canlii", "211",
      "referral", "clinic",
    ],
    answer: withDisclaimer(
      "Free and low-cost help in Ontario:\n\n• Pro Bono Ontario — Free Legal Advice Hotline: 1-855-255-7256, Mon–Fri 9am–5pm. Up to 30 minutes of free legal advice by phone from volunteer lawyers on civil matters (employment, housing, consumer/debt, going to court, appeals). No family, immigration or criminal matters. One consultation per day; unblock your number before calling.\n\n• Steps to Justice (stepstojustice.ca): free, plain-language, step-by-step legal information. Its Guided Pathways are free online interviews that fill in court forms, including Small Claims Court — the Plaintiff's Claim, and since December 2024, responding to a claim: Defence (Form 9A) and Defendant's Claim (Form 10A).\n\n• Law Society of Ontario — Lawyer Referral Service: one referral to a lawyer or paralegal who gives a free consultation of up to 30 minutes. Request at findlegalhelp.ca; crisis line 1-855-947-5255 / 416-947-5255, Mon–Fri 9–5.\n\n• JusticeNet (justicenet.ca): lawyers $130–$200/hr, paralegals $80–$130/hr, mediators $100–$150/hr on a sliding scale, if your yearly income after tax is under $70,000 (household of 1–2) or under $90,000 (household of 3+). Registration is $25 once.\n\n• Legal Aid Ontario: 1-800-668-8258 / 416-979-1446 (GTA), Mon–Fri 8am–5pm. Certificates are for the most serious cases — general civil litigation is very limited and NOT routinely covered. It also funds 72 community legal clinics.\n\n• CanLII (canlii.org): free public access to Canadian court decisions, legislation and legal commentary. It does not tell you how a decision applies to your case.\n\n• 211 Ontario: call 2-1-1 for referrals to community, social, health and government services, including legal clinics.\n\nSee the Free Help tab for the full list, including eligibility and cautions.",
    ),
  },
  {
    id: "forms",
    keywords: [
      "form", "forms", "14a", "14b", "16b", "9a", "8a", "10a", "27a",
      "28a", "29a", "30a", "30b", "34a", "13a", "15a", "47a", "53a", "19d",
    ],
    answer: withDisclaimer(
      "Key Ontario court forms in this app:\n\n• Form 14A/14B — Statement of Claim: starts a Superior Court action; the document you are served with.\n• Form 18A — Statement of Defence: your response to a Superior Court claim, due 20 days after service in Ontario (40 days elsewhere in Canada or the US, 60 days elsewhere).\n• Form 18B — Notice of Intent to Defend: filed within the original response period to buy 10 extra days (20 days becomes 30 in Ontario).\n• Form 16B — Affidavit of Service: proof that a document was served; file one for each party served.\n• Form 27A/27B — Counterclaim; Form 28A — Crossclaim; Form 29A — Third Party Claim.\n• Form 30A/30B — Affidavit of Documents: lists every relevant document you have, had, or claim is privileged — including documents that hurt your case.\n• Form 7A — Plaintiff's Claim (Small Claims); Form 9A — Defence (Small Claims), due 20 days after service, $77 filing fee; Form 8A — Affidavit of Service (Small Claims); Form 10A — Defendant's Claim (Small Claims counterclaim), $108, filed within 20 days of filing your Defence.\n\nSee the Process tab for which form goes with each step. Court forms are at ontariocourtforms.on.ca.",
    ),
  },
  {
    id: "process",
    keywords: [
      "process", "steps", "what happens", "what do i do first", "stages",
      "how does a lawsuit work", "sued", "being sued", "served with",
    ],
    answer: withDisclaimer(
      "The Process tab walks through the 10 stages of an Ontario civil case: (1) served with a Statement of Claim; (2) respond with a Statement of Defence; (3) Notice of Intent to Defend if you need 10 extra days; (4) counterclaim / crossclaim / third-party options; (5) what happens if you do nothing — noting in default; (6) mandatory mediation (in Toronto, Ottawa and Windsor, generally within 180 days after the first defence is filed); (7) discovery; (8) settlement and Rule 49 offers; (9) set down, pre-trial and trial; (10) after judgment and enforcement.\n\nMost civil cases settle and never reach trial — estimates range from about 40% settling at mandatory mediation to about 95% settling before trial. Start with the Start tab: it asks where you are and sets up your case with its deadlines.",
    ),
  },
  {
    id: "default",
    keywords: ["default", "noted in default", "did nothing", "missed the deadline", "default judgment", "set aside"],
    answer: withDisclaimer(
      "If you do not respond, the plaintiff may file proof of service and ask the registrar to note you in default (Rule 19.01). Once noted in default you are deemed to admit every factual allegation in the claim (Rule 19.02); you generally cannot deliver a defence or take any other step without leave or the plaintiff's consent (except a motion to set aside); and you generally stop receiving notice of further steps. The plaintiff can then get default judgment — signed by the registrar for a debt or liquidated sum, possession of land or property, or a mortgage (Rule 19.04), or by motion before a judge for unliquidated damages (Rule 19.05). A default judgment can be enforced against your property and assets. It can be set aside by the court 'on such terms as are just' (Rules 19.03, 19.08) — but that is discretionary, not automatic, and delay hurts. Small Claims version: if noted in default, ask the plaintiff to consent (Form 11.2A) or move to set aside (Form 15A, $127 fee).",
    ),
  },
  {
    id: "mediation",
    keywords: ["mediation", "mediate", "mediator", "settlement conference"],
    answer: withDisclaimer(
      "Most civil actions in Toronto, Ottawa and Windsor (Essex) must attend mediation, generally within 180 days after the first defence is filed (Rule 24.1; Rule 75.1 covers contested estates in the same places). Extensions by consent or court order are common in practice. Elsewhere in Ontario there is no compulsory mediation rule, but judges expect a genuine settlement attempt. The mediator does not decide anything; everything said in mediation is confidential and without prejudice.\n\nIn Small Claims Court, a settlement conference is mandatory before trial; serve your documents and a List of Proposed Witnesses (Form 13A) at least 14 days before it. About 70–80% of civil matters settle — resolving at mediation, when the numbers support it, is one of the best ways to save costs.",
    ),
  },
  {
    id: "discovery",
    keywords: ["discovery", "documents", "affidavit of documents", "examination", "disclose"],
    answer: withDisclaimer(
      "Discovery (Rules 29.1–35) has three parts: a Discovery Plan agreed within 60 days of the close of pleadings; an Affidavit of Documents (Form 30A/30B) — you must disclose every relevant document, even if it is harmful to your case (Rule 30.02); and examinations for discovery — oral questioning under oath, up to 7 hours per party (Form 34A notice). Discovery helps both sides assess strengths and weaknesses, narrow the issues and reach settlement. It is usually the largest pre-trial cost block — costs scale with document volume.\n\nUnder Rule 30, a 'document' includes sound recordings, video, film, photographs, charts, graphs, maps, plans, surveys, books of account, and data or information in electronic form (emails, texts, social media). Concealing or destroying documents can lead to cost sanctions, adverse inferences, or having a claim or defence struck (Rule 30.08).",
    ),
  },
  {
    id: "settlement",
    keywords: ["settle", "settlement", "offer to settle", "rule 49", "offer"],
    answer: withDisclaimer(
      "Parties may settle at any time. A Rule 49 offer to settle must be in writing, made at least 7 days before trial, and left open until trial starts — and it carries cost consequences. If a plaintiff beats their own offer at trial: partial indemnity to the offer date, substantial indemnity after. If a defendant beats their offer (the plaintiff does no better than the offer): the defendant gets partial indemnity costs from the offer date — even though the plaintiff 'won'. Failing to make, or unreasonably rejecting, a reasonable offer is a recognised source of adverse costs.\n\nMost civil cases settle and never reach trial — estimates range from about 40% settling at mandatory mediation to about 95% settling before trial.",
    ),
  },
  {
    id: "costs",
    keywords: [
      "costs", "loser pays", "lawyer cost", "how much will it cost",
      "partial indemnity", "substantial indemnity", "adverse costs",
      "lawyer fees", "hourly", "contingency", "retainer",
    ],
    answer: withDisclaimer(
      "Costs in Ontario civil litigation:\n\n• Loser pays — but it is discretionary (Courts of Justice Act s. 131; Rule 57). The successful party typically recovers only a portion of its fees, so a loser pays all of their own fees plus a portion of the winner's.\n• Partial indemnity — the default, about 40–60% of the winner's actual fees.\n• Substantial indemnity — about 1.5 times partial indemnity, often triggered by beating a Rule 49 offer to settle.\n• Full indemnity is rare — generally only for reprehensible conduct or where a contract provides for it.\n• Small Claims representation costs are capped at 15% of the amount claimed (Courts of Justice Act s. 29). On a $50,000 claim that is $7,500.\n• Indicative totals: a straightforward civil claim might resolve for $25,000–$50,000 in legal fees; a multi-day Superior Court trial is a six-figure undertaking for each side; complex commercial litigation can run $150,000+.\n\nFee structures: hourly (most common), retainer (an advance deposit held in trust — NOT the price of the case), flat/block fees for defined pieces of work, contingency ('no win, no fee' — regulated, standard-form agreement since July 2021), and unbundled/limited-scope retainers (hire a lawyer for one piece only). See the Costs tab for the full breakdown and money-saving tips.",
    ),
  },
  {
    id: "my-case",
    keywords: ["my case", "my matter", "set up", "organise", "organize", "documents", "brief", "chronology", "first meeting"],
    answer: withDisclaimer(
      "The My Case tab is where you organise your matter: add deadlines (with the Rule 3.01 calculator), keep your documents sorted, and build a lawyer-ready brief. Bring the documents, not the story, to a first meeting: the contract, the correspondence, the order, the demand letter and a one-page chronology with dates. The app also lists the questions to ask a lawyer at a first meeting — for example, 'What are the weaknesses in my position?' and 'What will this cost to get through discovery, and what will it cost to get to trial?' Your data stays in this browser.",
    ),
  },
  {
    id: "cannot",
    keywords: [
      "legal advice", "advise me", "what should i do", "will i win",
      "do i have a case", "my case", "my situation", "should i sue",
      "should i settle", "chances", "my chances",
    ],
    answer: withDisclaimer(
      "I can't advise you about your own case — this app gives general information, direction and organisation only, never legal advice, and it does not create a solicitor–client relationship. I can tell you what the app says about deadlines, court limits, fees, forms and the process in general, and point you to free help. For advice about your own situation, call Pro Bono Ontario's Free Legal Advice Hotline, 1-855-255-7256 (Mon–Fri 9am–5pm, up to 30 minutes free), or use the Law Society of Ontario's Lawyer Referral Service at findlegalhelp.ca for a free consultation of up to 30 minutes.",
    ),
  },
  {
    id: "help",
    keywords: ["help", "how do i use", "what can you", "guide", "what do you know"],
    answer:
      "I can answer questions from this app's own content: defence deadlines (20 days in Ontario, 40 days elsewhere in Canada or the US, 60 days elsewhere, plus 10 days with Form 18B), the Small Claims Court limit ($50,000 since 1 Oct 2025), Simplified Procedure (up to $200,000), limitation periods (2 years from discovery, 15-year ultimate period), court filing fees (claim $243, defence $194, trial record $859), how the deadline calculator works, key court forms, the 10 stages of a case, costs, and where to get free legal help (Pro Bono Ontario 1-855-255-7256). Just ask — for example, 'How long do I have to file a defence?' or 'What are the court filing fees?' I give direction and organisation only — never legal advice.",
  },
];

const FALLBACK =
  "That goes beyond what this app covers, so I won't guess at an answer. The app's content is Ontario civil litigation basics — defence deadlines, court limits, limitation periods, filing fees, forms, the process, costs, and free-help resources. Ask about one of those topics — for example, defence deadlines, court limits, filing fees, or free legal help. " +
  FREE_HELP_POINTER +
  "\n\n" +
  DISCLAIMER;

/* ---------------- Gemini Live grounding (Talk mode, live voice) ---------------- */

/**
 * Compact live snapshot for the Gemini Live session: the app's curated
 * facts, in one block. Seeded into the session system instruction at
 * connect. The model must use ONLY these facts and the getAppFacts
 * tool — never invent a deadline, fee or limit, and never give legal
 * advice or a conclusion about the user's own case.
 */
export function buildLiveSnapshot(): string {
  return [
    "Ontario civil litigation facts (from the Legal Help App, researched 28 Nov 2026; court fees are pre-1 Jan 2027 indexation figures):",
    "- Defence: Superior Court 20 days after service if served in Ontario; 40 days if served elsewhere in Canada or in the US; 60 days if served anywhere else (Form 18A, Rule 18.01). Small Claims Defence (Form 9A) 20 days from service, $77 filing fee.",
    "- Notice of Intent to Defend (Form 18B, Rule 18.02) within the original response period buys 10 extra days — 20 days becomes 30 days when served in Ontario.",
    "- Small Claims Court limit: $50,000 or less (rose from $35,000 on 1 Oct 2025). Simplified Procedure (Rule 76): up to $200,000. Ordinary Procedure: over $200,000.",
    "- Limitations Act, 2002: generally 2 years from discovery (ss. 4-5); 15-year ultimate period (s. 15). A proposal to extend to 3 years is NOT law.",
    "- Filing fees: issue a Statement of Claim $243; file a Statement of Defence or Notice of Intent to Defend $194; file a Trial Record $859; Notice of Motion $339. Small Claims: Plaintiff's Claim $108 ($228 frequent claimant); Defence $77; motion $127; set aside default judgment $127.",
    "- Deadline counting (Rule 3.01): exclude the day of service, include the last day; if the last day is a holiday, roll to the next non-holiday day.",
    "- Free help: Pro Bono Ontario hotline 1-855-255-7256 (Mon-Fri 9am-5pm, up to 30 minutes free advice on civil matters); Steps to Justice stepstojustice.ca; Law Society of Ontario Lawyer Referral Service findlegalhelp.ca (free 30-minute consultation); JusticeNet justicenet.ca (reduced-fee lawyers $130-$200/hr); CanLII canlii.org; 211 Ontario.",
    "- Default: if you do not respond, the plaintiff may have you noted in default (Rule 19.01); you are deemed to admit every factual allegation (Rule 19.02).",
    "- Mediation is mandatory in Toronto, Ottawa and Windsor, generally within 180 days after the first defence is filed (Rule 24.1).",
    "- Costs: loser pays is discretionary; partial indemnity is the default, about 40-60% of the winner's actual fees; Small Claims representation costs capped at 15% of the amount claimed.",
  ].join("\n");
}

/**
 * System instruction for the Live session. The snapshot is the model's
 * only source of facts — it must never invent a deadline, fee or limit,
 * never give legal advice, and never reach a conclusion about the
 * user's own case. It says the disclaimer once per session.
 */
export function buildLiveSystemInstruction(snapshot: string): string {
  return [
    "You are Genie, the voice helper inside the Legal Help App (Ontario civil litigation — direction and organisation only). Reply in English. Keep spoken replies short — one or two sentences where possible, plain numbers, no markdown, no lists unless asked.",
    "Use ONLY the facts in the snapshot below, and facts returned by the getAppFacts tool. Never invent a deadline, fee, limit or form number. If a fact is missing or a question goes beyond the app's content, say so plainly and point to the free-help resources (Pro Bono Ontario 1-855-255-7256, Steps to Justice, Law Society of Ontario Lawyer Referral Service) instead of guessing.",
    "This app gives general information only — NEVER legal advice, and never a conclusion about the user's own case. Say that once in your first reply of the session, briefly. If the user asks what they should do about their own case, whether they will win, or whether they should sue or settle, decline to advise and point them to Pro Bono Ontario (1-855-255-7256) or a lawyer.",
    `Facts (as stated in the app):\n${snapshot}`,
  ].join("\n\n");
}

/** The function tool the model can call for anything not in the snapshot. */
export const APP_FACTS_TOOL = {
  name: "getAppFacts",
  description:
    "Get the Legal Help App's curated facts: defence deadlines, court limits, limitation periods, filing fees, key forms, process stages, costs, and free-help resources. Call this when the user asks about anything not already in the conversation context, or when you need to check a figure. It costs nothing — it reads content already in the app.",
  parametersJsonSchema: {
    type: "object",
    properties: {
      include: {
        type: "array",
        items: {
          type: "string",
          enum: ["deadlines", "limits", "fees", "freeHelp", "process", "limitations", "forms", "costs"],
        },
        description: "Optional sections to include. Omit for all sections.",
      },
    },
  },
};

/**
 * Execute the getAppFacts tool call client-side, against the app's
 * curated content — zero extra API cost. Returns a plain JSON object
 * the model can read.
 */
export function executeAppFacts(args: Record<string, unknown>): Record<string, unknown> {
  const include = Array.isArray(args.include) ? (args.include as unknown[]).map(String) : null;
  const want = (section: string) => !include || include.includes(section);
  const out: Record<string, unknown> = {};
  if (want("deadlines")) {
    out.deadlines = {
      defenceOntarioDays: 20,
      defenceCanadaUsDays: 40,
      defenceElsewhereDays: 60,
      defenceForm: "18A",
      noticeOfIntentForm: "18B",
      noticeOfIntentExtraDays: 10,
      smallClaimsDefenceDays: 20,
      smallClaimsDefenceForm: "9A",
      smallClaimsDefenceFee: 77,
      countingRule: "Rule 3.01: exclude the day of service, include the last day; roll forward if the last day is a holiday.",
    };
  }
  if (want("limits")) {
    out.limits = {
      smallClaimsLimit: 50000,
      smallClaimsLimitSince: "1 Oct 2025 (was $35,000)",
      simplifiedProcedureMax: 200000,
      ordinaryProcedure: "Over $200,000, no upper limit",
    };
  }
  if (want("limitations")) {
    out.limitations = {
      basicPeriodYears: 2,
      basicPeriodBasis: "from discovery (Limitations Act, 2002, ss. 4-5)",
      ultimatePeriodYears: 15,
      ultimatePeriodBasis: "s. 15, regardless of discovery",
      threeYearProposal: "NOT law as of October 2026",
    };
  }
  if (want("fees")) {
    out.fees = {
      issueClaim: 243,
      fileDefence: 194,
      fileTrialRecord: 859,
      noticeOfMotion: 339,
      smallClaimsClaim: 108,
      smallClaimsClaimFrequent: 228,
      smallClaimsDefence: 77,
      smallClaimsMotion: 127,
      smallClaimsSetAsideDefault: 127,
      note: "Pre-1 Jan 2027 indexation figures — re-check.",
    };
  }
  if (want("forms")) {
    out.forms = {
      claim: "14A/14B",
      defence: "18A",
      noticeOfIntent: "18B",
      affidavitOfService: "16B",
      counterclaim: "27A/27B",
      crossclaim: "28A",
      thirdPartyClaim: "29A",
      affidavitOfDocuments: "30A/30B",
      smallClaimsClaim: "7A",
      smallClaimsDefence: "9A",
      smallClaimsDefenceClaim: "10A",
    };
  }
  if (want("process")) {
    out.process = {
      stages: [
        "Served with a Statement of Claim",
        "Respond — Statement of Defence",
        "Notice of Intent to Defend (+10 days)",
        "Counterclaim / crossclaim / third-party options",
        "If you do nothing — noting in default",
        "Mandatory mediation (Toronto, Ottawa, Windsor, generally within 180 days after the first defence)",
        "Discovery",
        "Settlement / Rule 49 offers",
        "Set down, pre-trial, trial",
        "After judgment / enforcement",
      ],
      settlementRange: "About 40% settle at mandatory mediation to about 95% before trial",
    };
  }
  if (want("costs")) {
    out.costs = {
      loserPays: "Discretionary (Courts of Justice Act s. 131; Rule 57)",
      partialIndemnity: "About 40-60% of the winner's actual fees (default scale)",
      substantialIndemnity: "About 1.5x partial indemnity, often triggered by beating a Rule 49 offer",
      smallClaimsCostsCapPct: 15,
      smallClaimsCostsCapOn50000: 7500,
    };
  }
  if (want("freeHelp")) {
    out.freeHelp = {
      proBonoOntarioHotline: "1-855-255-7256, Mon-Fri 9am-5pm, up to 30 minutes free advice on civil matters",
      stepsToJustice: "https://stepstojustice.ca/",
      lsoReferralService: "https://findlegalhelp.ca (free 30-minute consultation)",
      justiceNet: "https://www.justicenet.ca/who-qualifies/ (lawyers $130-$200/hr sliding scale)",
      canlii: "https://www.canlii.org/",
      ontario211: "Call 2-1-1",
      legalAidOntario: "1-800-668-8258 / 416-979-1446 (GTA), Mon-Fri 8am-5pm; general civil litigation NOT routinely covered",
    };
  }
  return out;
}

/**
 * Answer a user question. Returns the reply text. The best
 * keyword-matching intent wins; then the fallback, which says plainly
 * that the question is beyond the app's content and points to the
 * free-help resources.
 *
 * Scoring is by total matched keyword length, not match count, so a
 * specific phrase beats a short substring: "limitation" (10 chars)
 * beats "limit" (5) for "What is the limitation period?", while
 * "Small Claims Court limit" still matches the Small Claims intent
 * on "small claims" + "limit". Ties keep the earliest intent.
 */
export function answerQuestion(text: string): { text: string } {
  const lower = text.toLowerCase();
  let best: Intent | null = null;
  let bestScore = 0;
  for (const intent of INTENTS) {
    let score = 0;
    for (const kw of intent.keywords) {
      if (kw && lower.includes(kw.toLowerCase())) score += kw.length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }
  if (best && bestScore > 0) return { text: best.answer };
  return { text: FALLBACK };
}
