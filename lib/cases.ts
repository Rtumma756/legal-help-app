// Legal Help App — public cases by category (Ontario).
// Direction and organisation only — NEVER legal advice. Past results do not
// predict any individual outcome.
//
// Verification limit (from the research report, 28 Nov 2026): direct CanLII
// fetches returned HTTP 403 on 28 Nov 2026, so case facts below rest on
// secondary summaries that cite the CanLII citation, not on the full CanLII
// text read first-hand. Re-verify each citation on CanLII before relying on it.

export const CASES_WARNING =
  "Past results do not predict any individual outcome. Every case turned on its own contract wording, evidence, credibility, limitation dates and procedural history. Most civil cases settle and never produce a published decision, so CanLII decisions are a skewed sample — they over-represent trials, motions and cases where someone fought to the end. Settlement terms are usually confidential and invisible. Case facts below come from secondary summaries citing CanLII (direct CanLII fetches returned HTTP 403 on 28 Nov 2026); re-verify each citation on CanLII before relying on it.";

export interface CaseExample {
  caseName: string;
  citation: string;
  noCitation?: boolean;
  route: string;
  outcome: string;
  sourceLabel: string;
  sourceUrl: string;
  study?: boolean;
}

export interface CaseCategory {
  id: string;
  title: string;
  appears: string;
  forum: string;
  deadlineTrap: string;
  pattern: string;
  examples: CaseExample[];
}

export const CASE_CATEGORIES: CaseCategory[] = [
  {
    id: "contract",
    title: "Contract disputes",
    appears: "Unpaid invoices and unpaid work, breach of service and supply contracts, failure to pay for goods or services, disputes over contract interpretation and change orders.",
    forum: "Small Claims Court up to $50,000; Simplified Procedure (Rule 76) up to $200,000; Ordinary Procedure above $200,000.",
    deadlineTrap: "Two years from discovery under the Limitations Act, 2002 (sections 4–5), with a 15-year ultimate period (section 15). Change-order disputes often turn on when the extra work was agreed — keep dated approvals.",
    pattern: "Where the contract and performance are documented (signed contract, invoices, photos, text approvals), plaintiffs commonly recover the contract price or the cost to complete, less amounts not proved; undocumented extras and after-the-fact complaints are commonly discounted. This is a pattern observed across the examples, not a statistical finding.",
    examples: [
      {
        caseName: "Century 21 Leading Edge Realty Inc. v. Khanna",
        citation: "2025 CanLII 150066 (ON SCSM)",
        route: "Small Claims Court trial.",
        outcome: "Brokerage commission after a failed sale. The sellers refused to complete after an accepted Agreement of Purchase and Sale (4.25% commission). The court held the brokerage had earned its commission (it produced a ready, willing and able buyer) but reduced recovery because the brokerage breached its fiduciary duty by invoicing the full 4.25% ($52,827.50) when the cooperating brokerage had released its share — the correct amount was $21,752.50.",
        sourceLabel: "Ontario Real Estate Source (secondary summary)",
        sourceUrl: "https://ontariorealestatesource.com/seller-cancels-real-estate-deal-after-accepted-offer-brokerage-still-entitled-to-commission/",
      },
      {
        caseName: "Peel Exterior Maintenance Inc. v. 2497353 Ontario Corp.",
        citation: "2026 ONSC 5372",
        route: "Simplified Procedure action arising from an unpaid Small Claims judgment, then a motion to strike the defence.",
        outcome: "Unpaid services, then a second Superior Court fight over the judgment. The underlying Small Claims judgment was $27,121.09 after a 3-day Small Claims trial for landscaping and snow-removal services. The plaintiff's motion to strike the defence for failure to comply with production orders was dismissed, but the defendants were ordered to pay $8,315.70 in motion costs on a partial-indemnity basis. A win in Small Claims may still require further proceedings to collect.",
        sourceLabel: "Canadian Lawyer Magazine (secondary summary, PDF)",
        sourceUrl: "https://app-canadianlawyermag-eastus.azurewebsites.net/cl-plus/cases/download/16342/12939/Peel%20Exterior%20Maintenance%20Inc.%20v.%202497353%20Ontario%20Corp.,%202026%20ONSC%205372.pdf",
      },
    ],
  },
  {
    id: "employment",
    title: "Employment / wrongful dismissal",
    appears: "Termination without cause, disputes over whether a termination clause limits the employee to Employment Standards Act minimums, mitigation, bonuses and benefits during the notice period, and aggravated damages for the manner of dismissal.",
    forum: "Superior Court (Ordinary Procedure or Simplified Procedure depending on the amount); Court of Appeal on appeal.",
    deadlineTrap: "Two years from discovery under the Limitations Act, 2002. Termination clauses are litigated intensely — get advice early, before signing a release.",
    pattern: "Reasonable notice is assessed case-by-case on the Bardal factors: (1) character of employment, (2) length of service, (3) age, (4) availability of similar employment given experience, training and qualifications (Bardal v. Globe & Mail Ltd., 1960). No catalogue or formula; the Supreme Court has confirmed courts add further factors. The commonly cited upper range is about 24 months, with occasional awards above that. Short-service or junior employees commonly get a few months; long-service, senior or older employees commonly get 12–24 months; written termination clauses are litigated intensely and often fail if ambiguous or not properly incorporated. Most wrongful-dismissal cases settle (mandatory mediation settles 50–54% of wrongful-dismissal and negligence cases at mediation, vs 21–36% for contract and commercial cases, per the Hann/Baar evaluation).",
    examples: [
      {
        caseName: "Ruel v. Air Canada",
        citation: "2022 ONSC 1779",
        route: "Superior Court action → trial / summary trial.",
        outcome: "Long service, large award. A senior executive with 24+ years' service, terminated without cause in June 2020. The court awarded 24 months' pay in lieu of reasonable notice (over $400,000 in damages) plus bonuses, benefits and post-retirement travel privileges during the notice period; some bonus amounts were left to a later summary trial.",
        sourceLabel: "Carters charity bulletin (secondary summary, prints the CanLII link)",
        sourceUrl: "https://carters.ca/pub/bulletin/charity/2022/chylb514.pdf",
      },
      {
        caseName: "K. v. Thunder Bay Electronics Ltd.",
        citation: "2024 ONCA 332",
        route: "Superior Court trial → Court of Appeal.",
        outcome: "24 months plus aggravated damages, upheld on appeal. A building maintenance supervisor with nearly 30 years' service, dismissed hours after returning from back surgery. At trial: 24 months' reasonable notice (damages for the unpaid balance $48,576 after 16 months' salary continuation) plus $50,000 aggravated damages for the manner of dismissal; two related companies were jointly liable as common employers. The Court of Appeal dismissed the appeal; expert medical evidence is not necessarily required to prove incapacity affecting mitigation.",
        sourceLabel: "Toronto Employment Lawyer (secondary summary)",
        sourceUrl: "https://torontoemploymentlawyer.com/2026/09/24-month-notice-aggravated-damages-ontario/",
      },
      {
        caseName: "Holland v. Hostopia.com Inc.",
        citation: "2015 ONCA 762",
        route: "Superior Court trial → Court of Appeal.",
        outcome: "Termination clause does NOT always limit the employee to ESA minimums. The employee signed an employment agreement 9 months after starting, limiting termination to ESA notice; he was terminated without cause after 7 years. The trial judge limited damages to ESA amounts; the Court of Appeal allowed the appeal in part — the employee was entitled to common-law reasonable notice (8 months) plus commissions.",
        sourceLabel: "CanLII Connects (secondary summary)",
        sourceUrl: "https://canliiconnects.org/en/summaries/84800",
      },
    ],
  },
  {
    id: "personal-injury",
    title: "Personal injury (motor vehicle accidents)",
    appears: "Rear-end and T-bone collisions. Liability is often admitted, with damages and the Insurance Act 'threshold' (permanent, serious impairment of an important physical, mental or psychological function, s. 267.5) as the fight: general damages, past and future income loss, future care costs, and the statutory deductible on general damages.",
    forum: "Superior Court (Ordinary Procedure or Simplified Procedure depending on the amount).",
    deadlineTrap: "Two years from discovery under the Limitations Act, 2002 — and only 7 days to notify your own insurer after a car accident. Missing the insurer notice can jeopardise accident benefits.",
    pattern: "Outcomes are bimodal — either the threshold is met and damages are assessed by comparison to similar injuries, or it is not met and the claim fails entirely (with costs). Contingency fees (20–40%) are standard for plaintiffs here; insurers usually defend.",
    examples: [
      {
        caseName: "West v. Hanna",
        citation: "2025 ONSC 7088",
        route: "Superior Court trial.",
        outcome: "Threshold met, substantial general damages. The plaintiff was rear-ended by a cube van (2017); liability was admitted. The judge assessed general damages at $200,000 (comparable range cited $167,000–$250,000), after weighing pre-existing vulnerabilities.",
        sourceLabel: "Vedang Valuations (secondary summary, PDF)",
        sourceUrl: "https://vedangvaluations.ca/wp-content/uploads/2026/02/West-v.-Hannah-2025-ONSC-7088.pdf",
      },
      {
        caseName: "Trieu v. Aubin",
        citation: "2025 ONSC 1141",
        route: "Superior Court, threshold motion (Rule 21 / summary process) — no full trial on damages.",
        outcome: "Threshold NOT met, claim dismissed plus heavy costs. The plaintiff in a 2015 T-bone collision proved permanence but not seriousness (no substantial interference with employment, education or daily living); the general-damages claim was dismissed. The plaintiff had rejected two Rule 49 offers (dismissal without costs; dismissal plus $35,000 costs); the court awarded the defendant $150,000 in partial-indemnity costs.",
        sourceLabel: "OTLA Blog (secondary summary)",
        sourceUrl: "https://otlablog.com/trieu-v-aubin-2025-onsc-1141canlii/",
      },
      {
        caseName: "Barry v. Anantharajah",
        citation: "2024 ONSC 1267",
        route: "3-week jury trial → costs decision.",
        outcome: "Tiny damages, huge costs — why settlement matters. A pedestrian struck in a crosswalk sought more than $1,000,000; the jury awarded $21,166 general damages plus $26,000 past income loss, less 15% contributory negligence and the statutory deductible, for $16,160.50 in damages; the injuries did not meet the threshold. The plaintiff had offered to settle for $500,000 before trial; the defendant made no monetary offer. The court awarded the plaintiff $300,000 in costs.",
        sourceLabel: "Gardiner Roberts LLP (secondary summary)",
        sourceUrl: "https://grllp.com/court-orders-defendant-to-pay-costs-of-300000-for-refusing-to-settle-claim-barry-v-anantharajah",
      },
    ],
  },
  {
    id: "property",
    title: "Property / real estate",
    appears: "Failed Agreements of Purchase and Sale (buyer cannot close, or seller refuses to close), specific performance vs damages, deposit disputes, commission disputes, and boundary, fence and neighbour disputes.",
    forum: "Superior Court (Ordinary Procedure); Court of Appeal on appeal.",
    deadlineTrap: "Two years from discovery under the Limitations Act, 2002. Deposit and closing-date disputes move fast — a missed closing date can itself be treated as a breach.",
    pattern: "For a unique property, courts may order the deal completed; otherwise damages are usually the price difference on resale plus carrying costs, with mitigation judged on reasonableness, not perfection.",
    examples: [
      {
        caseName: "Coffey v. High",
        citation: "2024 ONSC 420",
        route: "Action → summary judgment motion.",
        outcome: "Specific performance granted. A cottage sale for $475,000 (hand-amended from $450,000, initialled by all). The court found a valid Agreement of Purchase and Sale and ordered the sale completed (specific performance) because the cottage was unique — a peninsula, waterfront on two sides, with no substitute.",
        sourceLabel: "Legal 500 (secondary summary)",
        sourceUrl: "https://www.legal500.com/intelligence/canada/real-estate-and-construction/specific-performance-ordered-in-cottage-purchase-dispute-coffey-v-high",
      },
      {
        caseName: "Singh and Kaur v. Feneich",
        citation: "2024 ONSC 5776",
        route: "Action → summary judgment.",
        outcome: "Buyer breach; damages are the price difference plus carrying costs. Agreed price $1,250,000; the buyer could not get financing; the sellers re-sold for $965,000. The defendant conceded breach and liability; the court rejected the failure-to-mitigate argument (sellers need only take reasonable steps, not pursue every avenue). Damages formula: contract price minus resale price plus additional carrying costs.",
        sourceLabel: "Legal 500 (secondary summary)",
        sourceUrl: "https://www.legal500.com/intelligence/canada/real-estate-and-construction/no-failure-to-mitigate-by-sellers-in-failed-real-estate-transaction-singh-and-kaur-v-feneich",
      },
      {
        caseName: "Gill v. Gill",
        citation: "2024 ONCA 877",
        route: "Superior Court trial → Court of Appeal.",
        outcome: "Specific performance refused at trial, granted on appeal. A father and stepmother vs their son over a Brockville family home (the son bought it for $218,000 in 2011 with the parents' help). The trial dismissed the parents' specific-performance claim; the Court of Appeal allowed the appeal, holding the trial judge applied the uniqueness factors too narrowly (personal and subjective uniqueness matters, not just physical attributes).",
        sourceLabel: "Legal 500 (secondary summary)",
        sourceUrl: "https://www.legal500.com/intelligence/canada/litigation-mediation-arbitration/specific-performance-ordered-in-dispute-between-father-and-son-over-family-home-gill-v-gill",
      },
    ],
  },
  {
    id: "landlord-tenant",
    title: "Landlord and tenant",
    appears: "Evictions, arrears, repairs, illegal entry, and damage after move-out. Most residential tenancy disputes belong at the Landlord and Tenant Board (LTB), not in civil court.",
    forum: "Landlord and Tenant Board — exclusive jurisdiction under s. 168(2) of the Residential Tenancies Act, 2006. Small Claims or Superior Court generally hear only matters outside the Act (commercial tenancies; shared bathroom or kitchen exemptions; claims outside the LTB's former-tenant provisions).",
    deadlineTrap: "Since 1 Sep 2021, landlord claims against a former tenant for rent arrears (s. 87), out-of-pocket costs (s. 88.1), utilities (s. 88.2) and wilful or negligent damage (s. 89) must be applied for within 1 year of the tenant ceasing to be in possession (Form L10). An expired LTB deadline does NOT automatically create court jurisdiction — get advice before filing.",
    pattern: "The Board can order up to the greater of $10,000 and the Small Claims monetary jurisdiction (now $50,000) (s. 207). A landlord damage claim 'lives or dies on documentation' — move-in and move-out condition, photos, quotes and invoices; ordinary wear and tear (worn carpet, small nail holes, faded paint) is not recoverable. LTB delays are a major reported problem (see the Problems section — Ombudsman, May 2023). No verified CanLII LTB or Small Claims landlord-tenant decision example was obtained in the research — no case example is given here rather than inventing one. Link to Tribunals Ontario / LTB forms, the forum guides below, and Steps to Justice housing pages instead.",
    examples: [],
  },
  {
    id: "defamation",
    title: "Defamation",
    appears: "Online reviews, blogs, YouTube, social-media posts, emails to a community; neighbour and business-reputation disputes. The plaintiff must prove (1) the words were defamatory, (2) they referred to the plaintiff, (3) they were published to at least one other person (Grant v. Torstar, 2009 SCC 61).",
    forum: "Small Claims Court up to $50,000; Superior Court above that. Anti-SLAPP (Courts of Justice Act s. 137.1) is not available in Small Claims Court.",
    deadlineTrap: "Short notice and limitation rules apply — under the Libel and Slander Act, notice of libel is generally required within 6 weeks for newspaper or broadcast defamation. NOT VERIFIED against the statute in the research — do not rely on this figure until it is checked.",
    pattern: "Small Claims defamation is capped by the $50,000 limit; Superior Court awards vary enormously with reach, persistence and malice; not defending is catastrophic (default judgment plus injunction). For scale: McMullan v. Davidoff, 2015 CanLII 77266 (ON SCSM) — $25,000 (then the Small Claims limit) for blog posts seen by an estimated 140,000–200,000 people; Busseri v. Doe, 2014 ONSC 819 — $200,000 default judgment for libellous Stockhouse posts (plus injunction); Vanderkooy v. Vanderkooy, 2013 ONSC 4796 — $125,000 general damages for defamatory family emails.",
    examples: [
      {
        caseName: "Duncan v. Buckles",
        citation: "2020 ONSC 3219",
        route: "Small Claims nuisance/trespass claim (dismissed — the fence was legal) → Superior Court defamation action → default judgment.",
        outcome: "Default judgment, $70,000. A neighbour fence dispute escalated online. The defendant Lepp did not defend, was noted in default, and his motion to set aside was dismissed (2019 ONSC 5044; $18,000 costs, 2019 ONSC 6003). On the motion for default judgment, Favreau J. awarded $50,000 general plus $10,000 aggravated plus $10,000 punitive damages — $70,000 in total — plus a permanent injunction to remove the posts and videos and not republish.",
        sourceLabel: "Gardiner Roberts LLP (secondary summary)",
        sourceUrl: "https://grllp.com/fence-dispute-leads-to-70000-defamation-judgment",
      },
      {
        caseName: "Horvat v. Goldstein",
        citation: "2024 ONSC 486",
        route: "Small Claims → transfer motion → Superior Court.",
        outcome: "Transfer out of Small Claims. A $35,000 (then-limit) Small Claims defamation claim against the Law Society Treasurer; the Superior Court granted transfer because the defences required interpreting Law Society governance and bencher conduct rules and full documentary discovery — transfer is discretionary and should be rare. The defendant's costs bill on the motion alone exceeded $46,000 — more than the claim.",
        sourceLabel: "Legal 500 (secondary summary)",
        sourceUrl: "https://www.legal500.com/intelligence/canada/litigation-mediation-arbitration/defamation-action-against-law-society-treasurer-transferred-from-small-claims-to-superior-court-horvat-v-goldstein",
      },
      {
        caseName: "Macdonald v. Feldman",
        citation: "2022 ONSC 4818",
        route: "Small Claims (stayed there).",
        outcome: "Anti-SLAPP does not apply in Small Claims. A Google-review defamation claim for $35,000 in Small Claims; the defendant sought an anti-SLAPP motion (Courts of Justice Act s. 137.1) and transfer. The court held that the unavailability of anti-SLAPP in Small Claims was not alone enough to show the case could not be fairly resolved there (Laurentide Kitchens Inc. v. Homestars Inc., 2022 ONCA 48).",
        sourceLabel: "Legal 500 (secondary summary)",
        sourceUrl: "https://www.legal500.com/intelligence/canada/litigation-mediation-arbitration/lawyer%27s-defamation-action-allowed-to-proceed-in-small-claims-court",
      },
    ],
  },
  {
    id: "debt",
    title: "Debt collection",
    appears: "Unpaid invoices for goods or services, unpaid loans, collection claims by finance companies or assignees, and NSF cheques.",
    forum: "Small Claims Court up to $50,000; Superior Court above that.",
    deadlineTrap: "Two years from discovery under the Limitations Act, 2002. Collection claims fail if they are started too late — even if the underlying debt was real.",
    pattern: "Documented debts (signed delivery, invoices, payment history) commonly succeed. Claims fail on limitation, on the underlying contract being void or rescinded (Consumer Protection Act s. 95: an assignee has no greater rights than the seller), or on collectability — winning is not collecting.",
    examples: [
      {
        caseName: "Canadian Home Improvement Credit Corporation v. Rodrigues",
        citation: "2024 ONSC 6014",
        route: "Superior Court action → dismissal.",
        outcome: "Collection claim dismissed as time-barred. $19,909.62 was claimed on a $189.99-per-month furnace and filter lease carrying 34.489% default interest, with a Notice of Security Interest registered in February 2019. The claim was dismissed as brought years outside the two-year limitation period.",
        sourceLabel: "Oakwell Partners (secondary summary)",
        sourceUrl: "https://www.oakwellpartners.ca/lawsuits/chicc-ontario-record",
      },
      {
        caseName: "CHICC v. Hakansson",
        citation: "2024 CanLII 96493 (ON SCSM)",
        route: "Small Claims trial.",
        outcome: "Collection claim dismissed after the underlying contract was rescinded. The finance company sued to collect on an Ontario Green Savings contract; a deputy judge had already rescinded the contract (26 Mar 2024) for Consumer Protection Act breaches. The claim was dismissed; the court recorded as common ground that the seller and the finance company were a 'matrix of companies'; $1,500 costs were awarded against the finance company's former counsel.",
        sourceLabel: "Oakwell Partners (secondary summary)",
        sourceUrl: "https://www.oakwellpartners.ca/cases/chicc-v-hakansson-2024",
      },
      {
        caseName: "Lawyer's anonymised case study — small business owed about $58,000",
        citation: "No citation — anonymised case study, not a published decision",
        study: true,
        route: "Small Claims Court (claim capped at the then-$35,000 limit).",
        outcome: "A small business owed about $58,000 over 8 months was advised to cap the claim at the then-$35,000 Small Claims limit and abandon about $23,000, rather than sue for the full amount in Superior Court, because a fast, cheap, collectible $35,000 judgment was worth more than a slow, expensive $58,000 paper victory against a debtor who might not pay. The claim was largely collected.",
        sourceLabel: "Treadstone Law — lawyer's anonymised case study (names changed, not a published decision)",
        sourceUrl: "https://treadstonelaw.ca/case-studies/small-claims-sault-ste-marie",
      },
    ],
  },
  {
    id: "construction",
    title: "Construction / renovation",
    appears: "Unfinished or defective work, unpaid final instalments, change-order disputes ('fixed price' vs extras agreed by text), deposits, and Consumer Protection Act 'future performance' contract requirements.",
    forum: "Small Claims Court up to $50,000; Superior Court above that.",
    deadlineTrap: "Two years from discovery under the Limitations Act, 2002. Construction Act lien deadlines are separate and much shorter — get advice before relying on the two-year period for a lien claim.",
    pattern: "Damages are usually the cost to complete or correct the work by someone else, less amounts not yet paid; undocumented change orders and thin service or work records are the usual reason awards fall short of the amount claimed.",
    examples: [
      {
        caseName: "Polito v. Tri-Bear Construction",
        citation: "",
        noCitation: true,
        route: "Small Claims trial → Superior Court appeal.",
        outcome: "Deposit returned, counterclaim dismissed, appeal dismissed. A homeowner signed a $50,000 sunroom contract and paid a $4,000 deposit; work could not start until plans and a permit were approved, and the relationship broke down. The homeowner sued in Small Claims for cancellation and return of the deposit; the contractor counterclaimed $4,384 for designs and plans. The trial judge found the contract did not comply with the Consumer Protection Act's future-performance requirements (16 prescribed items, including business address and performance dates) and that no final binding agreement was entered into; judgment for the homeowner, counterclaim dismissed. The contractor's appeal to the Superior Court was dismissed (palpable-and-overriding-error standard). Citation not verified in the research — no citation is printed here until it is verified.",
        sourceLabel: "Carlson Associates (secondary summary; source gives a truncated CanLII link)",
        sourceUrl: "https://carlsonassociates.ca/reno-contracts-should-never-be-taken-lightly/",
      },
      {
        caseName: "Lawyer's anonymised case study — contractor owed about $28,000",
        citation: "No citation — anonymised case study, not a published decision",
        study: true,
        route: "Small Claims trial (about 8 months).",
        outcome: "A contractor owed about $28,000 (final $10,000 instalment plus about $18,000 in verbally approved change orders) won most of the claim at Small Claims trial after about 8 months, with a signed contract plus timestamped photos plus text approvals as the deciding evidence.",
        sourceLabel: "Treadstone Law — lawyer's anonymised case study (names changed, not a published decision)",
        sourceUrl: "https://treadstonelaw.ca/case-studies/small-claims-cornwall",
      },
      {
        caseName: "Lawyer's anonymised case study — invoicing mixed scope and change orders",
        citation: "No citation — anonymised case study, not a published decision",
        study: true,
        route: "Settlement conference adjourned, then settled.",
        outcome: "A contractor whose invoicing mixed original scope and change orders had a settlement conference adjourned so both sides could rebuild their numbers — then settled on the contractor's terms after the records were rebuilt.",
        sourceLabel: "Treadstone Law — lawyer's anonymised case study (names changed, not a published decision)",
        sourceUrl: "https://treadstonelaw.ca/case-studies/pretrial-conference-strategy-picton",
      },
    ],
  },
  {
    id: "consumer",
    title: "Consumer disputes (incl. door-to-door / HVAC contracts)",
    appears: "Door-to-door sales of furnaces, water heaters and filters; long leases with high buyouts and default interest; Notices of Security Interest (NOSIs) registered on title; claims of misrepresentation about rebates or government affiliation.",
    forum: "Small Claims Court up to $50,000; Superior Court above that.",
    deadlineTrap: "Two years from discovery under the Limitations Act, 2002. Consumer Protection Act rescission rights have their own one-year window (s. 18) — do not assume the two-year period is the only deadline.",
    pattern: "Where misrepresentation or a Consumer Protection Act breach is proved, rescission plus discharge of security plus sometimes punitive damages; where the claim is stale, it fails on limitation even if the underlying debt was real. Legal hooks to surface (verify wording before use): Consumer Protection Act, 2002 — s. 18 (rescission for unfair practice, within 1 year by notice), s. 43.1 (an uninvited door-to-door sale of prescribed goods on or after 1 Mar 2018 is void), s. 95 (an assignee has no greater rights than the seller); Homeowner Protection Act, 2024 (consumer-goods NOSIs deemed expired 6 June 2024).",
    examples: [
      {
        caseName: "Thompson v. Canadian Home Improvement Credit Corporation",
        citation: "2023 ONSC 5159",
        route: "Superior Court action → default judgment.",
        outcome: "Agreements rescinded, punitive damages. A homeowner sued after Ontario Green Savings representatives falsely claimed government and rebate affiliation, promised $40-per-month rebates, and left her facing more than $28,000 to cancel plus two NOSIs on title. Default judgment against Ontario Green Savings: the agreements were rescinded for fraudulent misrepresentation and unfair practice, the NOSIs discharged, and $988.65 plus $10,000 punitive damages plus $7,636 costs awarded; the action against the finance company was dismissed when not pursued (it had discharged its NOSIs after being sued).",
        sourceLabel: "Oakwell Partners (secondary summary)",
        sourceUrl: "https://www.oakwellpartners.ca/lawsuits/ontario-green-savings-enforcement",
      },
      {
        caseName: "Lim v. Khan",
        citation: "2024 ONSC 2628",
        route: "Motions to strike — claim survived and proceeds.",
        outcome: "A seniors' scheme claim against Simply Green and CHICC survived motions to strike. The claim proceeds — this is not a win on the merits.",
        sourceLabel: "Oakwell Partners (secondary summary)",
        sourceUrl: "https://www.oakwellpartners.ca/lawsuits/chicc-ontario-record",
      },
      {
        caseName: "Arctic Home Services v. CHICC",
        citation: "2024 ONSC 3265",
        route: "Superior Court application → dismissed.",
        outcome: "CHICC had paid $1.7 million for a 10-year stream of consumer lease payments including early-buyout income; the court held CHICC keeps that income; the application was dismissed.",
        sourceLabel: "Oakwell Partners (secondary summary)",
        sourceUrl: "https://www.oakwellpartners.ca/lawsuits/chicc-ontario-record",
      },
    ],
  },
];
