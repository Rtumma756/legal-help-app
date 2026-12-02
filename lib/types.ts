// Legal Help App — shared types.
// All user-entered matter data lives in the browser (localStorage). No backend, no account.

export type StageId =
  | "before"
  | "served"
  | "pleadings"
  | "discovery"
  | "mediation"
  | "pretrial"
  | "postjudgment"
  | "insolvency"
  | "appeal";

export const STAGE_ORDER: StageId[] = [
  "before",
  "served",
  "pleadings",
  "discovery",
  "mediation",
  "pretrial",
  "postjudgment",
  "insolvency",
  "appeal",
];

export interface EvidenceItem {
  id: string;
  label: string; // e.g. "Signed contract", "Photos of the damage"
  have: boolean; // true = proof held, false = still missing
}

// One entry in the structured case organizer (the Chronology tab of My Case).
// The five organizer fields: what happened (title), when (date), who was
// involved (who), what documents support it (docIds → matter.documents),
// what response or action followed (response). `evidence` is the per-entry
// evidence checklist: what proof exists and what is still missing.
// who / response / docIds / evidence were added Dec 2, 2026 — older stored
// entries do not have them, so they are optional and render as empty.
export interface ChronoEvent {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  detail: string;
  who?: string;
  response?: string;
  docIds?: string[];
  evidence?: EvidenceItem[];
}

export interface DocItem {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD
  category: string;
  why: string;
  key: boolean; // starred as one of the 5–10 key documents
}

export interface TaskItem {
  id: string;
  title: string;
  due: string; // YYYY-MM-DD, may be ""
  owner: "you" | "lawyer";
  done: boolean;
  stage: StageId | "";
}

export interface DeadlineItem {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  done: boolean;
  note: string;
}

export interface OfferItem {
  id: string;
  side: "made" | "received";
  amount: string;
  date: string; // YYYY-MM-DD
  expires: string; // YYYY-MM-DD
  note: string;
}

export interface CostEntry {
  id: string;
  stage: string;
  description: string;
  amount: number;
  kind: "fee" | "disbursement" | "court-fee";
  date: string; // YYYY-MM-DD
}

export interface Matter {
  id: string;
  name: string;
  otherParty: string;
  court: string;
  category: string;
  stage: StageId;
  servedDate: string; // YYYY-MM-DD, may be ""
  createdAt: string; // ISO
  deadlines: DeadlineItem[];
  tasks: TaskItem[];
  chronology: ChronoEvent[];
  documents: DocItem[];
  offers: OfferItem[];
  costs: CostEntry[];
  questions: string[];
  outcome: string;
  hearingPrep?: { checked: string[]; notes: string }; // Hearing Prep tab — optional, older stored matters do not have it
}

export function newMatter(partial: Partial<Matter> & { name: string }): Matter {
  return {
    id: `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    name: partial.name,
    otherParty: partial.otherParty ?? "",
    court: partial.court ?? "",
    category: partial.category ?? "",
    stage: partial.stage ?? "served",
    servedDate: partial.servedDate ?? "",
    createdAt: new Date().toISOString(),
    deadlines: partial.deadlines ?? [],
    tasks: partial.tasks ?? [],
    chronology: partial.chronology ?? [],
    documents: partial.documents ?? [],
    offers: partial.offers ?? [],
    costs: partial.costs ?? [],
    questions: partial.questions ?? [],
    outcome: partial.outcome ?? "",
  };
}

export function uid(): string {
  return `x-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
