// My Case workspace — the tracking core: matters with deadlines, tasks,
// chronology, document index, Rule 49 offers log, cost log, and a copyable
// lawyer-ready brief. All saved in the browser (localStorage).
"use client";

import { useMemo, useState } from "react";
import { STAGES } from "../lib/stages";
import { FIRST_MEETING } from "../lib/data";
import { formatDate, daysBetween, todayISO, computeDeadline, DEFENCE_TRACKS } from "../lib/deadlines";
import type { Matter, StageId, ChronoEvent, EvidenceItem } from "../lib/types";
import { newMatter, uid } from "../lib/types";
import { CopyButton, Modal, StageRoadmap } from "./ui";

type SubTab = "deadlines" | "tasks" | "chronology" | "documents" | "offers" | "costs" | "brief";

const SUBTABS: Array<{ id: SubTab; label: string }> = [
  { id: "deadlines", label: "Deadlines" },
  { id: "tasks", label: "Tasks" },
  { id: "chronology", label: "Case organizer" },
  { id: "documents", label: "Documents" },
  { id: "offers", label: "Rule 49 offers" },
  { id: "costs", label: "Costs" },
  { id: "brief", label: "Lawyer-ready brief" },
];

export default function MyCase({
  matters,
  updateMatters,
  toast,
  onGoToForms,
}: {
  matters: Matter[];
  updateMatters: (updater: (prev: Matter[]) => Matter[]) => void;
  toast: (t: string) => void;
  onGoToForms: (s: StageId) => void;
}) {
  const [selectedId, setSelectedId] = useState<string>("");
  const [subTab, setSubTab] = useState<SubTab>("deadlines");
  const [showNew, setShowNew] = useState(false);
  const [newName, setNewName] = useState("");
  const [newStage, setNewStage] = useState<StageId>("served");
  const [taskFilter, setTaskFilter] = useState<"all" | "stage">("stage");
  const [docQuery, setDocQuery] = useState("");

  const matter = matters.find((m) => m.id === selectedId) ?? matters[0] ?? null;
  const stage = STAGES.find((s) => s.id === matter?.stage) ?? STAGES[1];

  const nextDeadline = useMemo(() => {
    if (!matter) return null;
    const open = matter.deadlines.filter((d) => !d.done).sort((a, b) => a.date.localeCompare(b.date));
    return open[0] ?? null;
  }, [matter]);

  function patchMatter(id: string, patch: (m: Matter) => Matter) {
    updateMatters((prev) => prev.map((m) => (m.id === id ? patch(m) : m)));
  }

  function createMatter() {
    if (!newName.trim()) {
      toast("Give the case a name first.");
      return;
    }
    const m = newMatter({ name: newName.trim(), stage: newStage });
    updateMatters((prev) => [m, ...prev]);
    setSelectedId(m.id);
    setShowNew(false);
    setNewName("");
    toast(`Case "${m.name}" created.`);
  }

  function deleteMatter(id: string) {
    if (!window.confirm("Delete this case and all its deadlines, tasks, documents and costs? This cannot be undone.")) return;
    updateMatters((prev) => prev.filter((m) => m.id !== id));
    setSelectedId("");
    toast("Case deleted.");
  }

  function buildBrief(m: Matter): string {
    const lines: string[] = [];
    lines.push(`LAWYER-READY BRIEF — ${m.name}`);
    lines.push(`Prepared by the client for a first consultation. General information only — not legal advice.`);
    lines.push("");
    lines.push(`Other party: ${m.otherParty || "—"}`);
    lines.push(`Court / forum: ${m.court || "—"}`);
    lines.push(`Category: ${m.category || "—"}`);
    lines.push(`Stage: ${stage.title}`);
    lines.push(`Date served (if applicable): ${m.servedDate ? formatDate(m.servedDate) : "—"}`);
    lines.push("");
    lines.push("DEADLINES");
    if (m.deadlines.length === 0) lines.push("— none recorded —");
    m.deadlines
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date))
      .forEach((d) => lines.push(`- [${d.done ? "done" : "OPEN"}] ${formatDate(d.date)} — ${d.title}${d.note ? ` (${d.note})` : ""}`));
    lines.push("");
    lines.push("CHRONOLOGY (one page — key events in date order)");
    if (m.chronology.length === 0) lines.push("— none recorded —");
    m.chronology
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date))
      .forEach((e) => {
        lines.push(`- ${e.date}: ${e.title}${e.detail ? ` — ${e.detail}` : ""}`);
        if (e.who) lines.push(`    Who was involved: ${e.who}`);
        if (e.response) lines.push(`    Response / action that followed: ${e.response}`);
        const linked = (e.docIds ?? [])
          .map((id) => m.documents.find((d) => d.id === id)?.name)
          .filter((n): n is string => Boolean(n));
        if (linked.length > 0) lines.push(`    Supporting documents: ${linked.join("; ")}`);
        const have = (e.evidence ?? []).filter((x) => x.have).map((x) => x.label);
        const missing = (e.evidence ?? []).filter((x) => !x.have).map((x) => x.label);
        if (have.length > 0) lines.push(`    Evidence held: ${have.join("; ")}`);
        if (missing.length > 0) lines.push(`    Evidence still missing: ${missing.join("; ")}`);
      });
    lines.push("");
    lines.push("KEY DOCUMENTS (5–10 most important)");
    const keyDocs = m.documents.filter((d) => d.key);
    const docs = keyDocs.length > 0 ? keyDocs : m.documents.slice(0, 10);
    if (docs.length === 0) lines.push("— none recorded —");
    docs.forEach((d) => {
      // Document names often already start with their date (the app's own
      // naming guidance is YYYY-MM-DD — [type] — [who/what]); don't print
      // the date twice in the brief.
      const nameStartsWithDate = d.name.startsWith(d.date);
      lines.push(
        nameStartsWithDate
          ? `- ${d.name} [${d.category}] — ${d.why}`
          : `- ${d.date} — ${d.name} [${d.category}] — ${d.why}`,
      );
    });
    lines.push("");
    lines.push("SETTLEMENT OFFERS (Rule 49)");
    if (m.offers.length === 0) lines.push("— none recorded —");
    m.offers.forEach((o) =>
      lines.push(`- ${o.side === "made" ? "Made" : "Received"}: ${o.amount} on ${o.date}, expires ${o.expires || "—"}${o.note ? ` — ${o.note}` : ""}`),
    );
    lines.push("");
    lines.push("COSTS SO FAR");
    const total = m.costs.reduce((s, c) => s + c.amount, 0);
    lines.push(`Total recorded: $${total.toLocaleString("en-CA", { minimumFractionDigits: 2 })}`);
    m.costs.forEach((c) => lines.push(`- ${c.date} [${c.stage}] ${c.description}: $${c.amount.toLocaleString("en-CA", { minimumFractionDigits: 2 })} (${c.kind})`));
    lines.push("");
    lines.push("HEARING PREPARATION");
    const hp = m.hearingPrep;
    if (hp && (hp.checked.length > 0 || hp.notes.trim())) {
      if (hp.checked.length > 0) lines.push(`Ready (${hp.checked.length} items): ${hp.checked.map((c) => c.split(".")[0]).join("; ")}`);
      if (hp.notes.trim()) lines.push(`Practice notes: ${hp.notes.trim()}`);
    } else {
      lines.push("— no hearing preparation recorded yet —");
    }
    lines.push("");
    lines.push("DESIRED OUTCOME");
    lines.push(m.outcome || "— not written yet —");
    lines.push("");
    lines.push("QUESTIONS FOR THE LAWYER");
    if (m.questions.length === 0) lines.push("— none written yet —");
    m.questions.forEach((q, i) => lines.push(`${i + 1}. ${q}`));
    return lines.join("\n");
  }

  if (!matter) {
    return (
      <div className="card p-4 text-center">
        <h2 className="h5">No case yet</h2>
        <p className="muted">
          Start from the deadline calculator on the Start tab, or create a case here. Everything you enter is
          saved in this browser only — nothing leaves your device.
        </p>
        <div>
          <button type="button" className="btn btn-primary" onClick={() => setShowNew(true)}>New case</button>
        </div>
        {showNew && (
          <NewMatterModal
            name={newName}
            setName={setNewName}
            stage={newStage}
            setStage={setNewStage}
            onCreate={createMatter}
            onClose={() => setShowNew(false)}
          />
        )}
      </div>
    );
  }

  const stageTasks = taskFilter === "stage" ? matter.tasks.filter((t) => t.stage === matter.stage || t.stage === "") : matter.tasks;
  const keyCount = matter.documents.filter((d) => d.key).length;
  const missingEvidence = matter.chronology
    .flatMap((e) => e.evidence ?? [])
    .filter((x) => !x.have).length;
  const filteredDocs = matter.documents.filter((d) =>
    `${d.name} ${d.category} ${d.why}`.toLowerCase().includes(docQuery.toLowerCase()),
  );
  const costTotal = matter.costs.reduce((s, c) => s + c.amount, 0);

  return (
    <div className="d-flex flex-column gap-3">
      <div className="d-flex flex-wrap gap-2 align-items-center">
        <select
          className="form-select w-auto"
          aria-label="Select case"
          value={matter.id}
          onChange={(e) => setSelectedId(e.target.value)}
        >
          {matters.map((m) => (
            <option key={m.id} value={m.id}>{m.name}</option>
          ))}
        </select>
        <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => setShowNew(true)}>+ New case</button>
        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => window.print()}>Print / save as PDF</button>
        <button type="button" className="btn btn-outline-danger btn-sm ms-auto" onClick={() => deleteMatter(matter.id)}>Delete case</button>
      </div>

      {nextDeadline && (
        <div className="alert alert-warning mb-0" role="alert">
          <strong>Next deadline: {nextDeadline.title} — {formatDate(nextDeadline.date)}</strong>
          {" "}
          ({(() => { const n = daysBetween(todayISO(), nextDeadline.date); return n < 0 ? `${Math.abs(n)} days overdue` : n === 0 ? "today" : `in ${n} days`; })()})
          {nextDeadline.note && <div className="small">{nextDeadline.note}</div>}
        </div>
      )}

      {/* Matter header */}
      <section className="card p-3">
        <StageRoadmap current={Math.max(0, STAGES.findIndex((s) => s.id === matter.stage))} total={STAGES.length} />
        <div className="row g-3">
          <div className="col-md-3">
            <label className="form-label" htmlFor="m-name">Case name</label>
            <input id="m-name" className="form-control" value={matter.name} onChange={(e) => patchMatter(matter.id, (m) => ({ ...m, name: e.target.value }))} />
          </div>
          <div className="col-md-3">
            <label className="form-label" htmlFor="m-other">Other party</label>
            <input id="m-other" className="form-control" value={matter.otherParty} onChange={(e) => patchMatter(matter.id, (m) => ({ ...m, otherParty: e.target.value }))} placeholder="Full legal name" />
          </div>
          <div className="col-md-2">
            <label className="form-label" htmlFor="m-court">Court / forum</label>
            <input id="m-court" className="form-control" value={matter.court} onChange={(e) => patchMatter(matter.id, (m) => ({ ...m, court: e.target.value }))} placeholder="e.g. Small Claims" />
          </div>
          <div className="col-md-2">
            <label className="form-label" htmlFor="m-cat">Category</label>
            <input id="m-cat" className="form-control" value={matter.category} onChange={(e) => patchMatter(matter.id, (m) => ({ ...m, category: e.target.value }))} placeholder="e.g. Contract" />
          </div>
          <div className="col-md-2">
            <label className="form-label" htmlFor="m-served">Date served</label>
            <input id="m-served" type="date" className="form-control" value={matter.servedDate} onChange={(e) => patchMatter(matter.id, (m) => ({ ...m, servedDate: e.target.value }))} />
          </div>
        </div>
        <div className="row g-3 mt-1">
          <div className="col-md-6">
            <label className="form-label" htmlFor="m-stage">What stage are you in?</label>
            <select id="m-stage" className="form-select" value={matter.stage} onChange={(e) => { patchMatter(matter.id, (m) => ({ ...m, stage: e.target.value as StageId })); toast(`Stage changed to ${STAGES.find((s) => s.id === e.target.value)?.title}. Checklists and deadlines now follow this stage.`); }}>
              {STAGES.map((s) => (
                <option key={s.id} value={s.id}>{s.title}</option>
              ))}
            </select>
            <div className="form-text">{stage.short}</div>
          </div>
          <div className="col-md-6">
            <div className="alert alert-info mb-0 py-2">
              <strong>{stage.title} — what to do now:</strong>
              <ol className="mb-0 mt-1">
                {stage.whatToDoNow.slice(0, 3).map((w, i) => (
                  <li key={i}>{w}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Stage checklist */}
      <section className="card p-3">
        <h2 className="section-title h5">Checklist — {stage.title}</h2>
        <p className="muted small mb-2">This checklist follows your current stage. Change the stage above and it changes with you.</p>
        <div className="row g-2">
          {stage.checklist.map((c, i) => (
            <div key={i} className="col-12 col-md-6">
              <div className="card h-100 p-2">
                <strong className="small">{c.label}</strong>
                <span className="small muted">{c.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sub-tabs */}
      <div className="card">
        <div className="card-header">
          <ul className="nav nav-tabs card-header-tabs flex-wrap" role="tablist">
            {SUBTABS.map((t) => (
              <li key={t.id} className="nav-item" role="presentation">
                <button type="button" role="tab" aria-selected={subTab === t.id} className={`nav-link ${subTab === t.id ? "active" : ""}`} onClick={() => setSubTab(t.id)}>
                  {t.label}
                  {t.id === "deadlines" && matter.deadlines.filter((d) => !d.done).length > 0 && (
                    <span className="badge bg-warning text-dark ms-1">{matter.deadlines.filter((d) => !d.done).length}</span>
                  )}
                  {t.id === "tasks" && matter.tasks.filter((t2) => !t2.done).length > 0 && (
                    <span className="badge bg-primary ms-1">{matter.tasks.filter((t2) => !t2.done).length}</span>
                  )}
                  {t.id === "chronology" && missingEvidence > 0 && (
                    <span className="badge bg-warning text-dark ms-1" title="Evidence still missing">{missingEvidence} missing</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="card-body">
          {subTab === "deadlines" && (
            <DeadlinePanel matter={matter} patch={(p) => patchMatter(matter.id, p)} toast={toast} />
          )}
          {subTab === "tasks" && (
            <TaskPanel matter={matter} patch={(p) => patchMatter(matter.id, p)} toast={toast} filter={taskFilter} setFilter={setTaskFilter} visible={stageTasks} />
          )}
          {subTab === "chronology" && (
            <ChronoPanel matter={matter} patch={(p) => patchMatter(matter.id, p)} toast={toast} onGoToForms={onGoToForms} />
          )}
          {subTab === "documents" && (
            <DocsPanel matter={matter} patch={(p) => patchMatter(matter.id, p)} toast={toast} query={docQuery} setQuery={setDocQuery} visible={filteredDocs} keyCount={keyCount} />
          )}
          {subTab === "offers" && (
            <OffersPanel matter={matter} patch={(p) => patchMatter(matter.id, p)} toast={toast} />
          )}
          {subTab === "costs" && (
            <CostsPanel matter={matter} patch={(p) => patchMatter(matter.id, p)} toast={toast} total={costTotal} />
          )}
          {subTab === "brief" && (
            <BriefPanel matter={matter} patch={(p) => patchMatter(matter.id, p)} brief={buildBrief(matter)} toast={toast} />
          )}
        </div>
      </div>

      {showNew && (
        <NewMatterModal
          name={newName}
          setName={setNewName}
          stage={newStage}
          setStage={setNewStage}
          onCreate={createMatter}
          onClose={() => setShowNew(false)}
        />
      )}
    </div>
  );
}

function NewMatterModal({
  name, setName, stage, setStage, onCreate, onClose,
}: {
  name: string; setName: (v: string) => void; stage: StageId; setStage: (s: StageId) => void;
  onCreate: () => void; onClose: () => void;
}) {
  return (
    <Modal title="New case" onClose={onClose}>
      <div className="mb-3">
        <label className="form-label" htmlFor="nm-name">Case name</label>
        <input id="nm-name" className="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Contractor dispute — Smith" autoFocus />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="nm-stage">What stage are you in?</label>
        <select id="nm-stage" className="form-select" value={stage} onChange={(e) => setStage(e.target.value as StageId)}>
          {STAGES.map((s) => (
            <option key={s.id} value={s.id}>{s.title}</option>
          ))}
        </select>
      </div>
      <div className="d-flex gap-2">
        <button type="button" className="btn btn-primary" onClick={onCreate}>Create case</button>
        <button type="button" className="btn btn-outline-secondary" onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}

function DeadlinePanel({ matter, patch, toast }: { matter: Matter; patch: (p: (m: Matter) => Matter) => void; toast: (t: string) => void }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const sorted = matter.deadlines.slice().sort((a, b) => a.date.localeCompare(b.date));
  return (
    <div>
      <div className="muted small">
        Record every deadline with its source document.{" "}
        <details className="d-inline">
          <summary className="d-inline">Counting rule</summary>
          <span>
            {" "}Rule 3.01: exclude the day of service, include the last day; if it falls on a weekend or court
            holiday, the next day that is not a holiday.
          </span>
        </details>
      </div>
      <div className="row g-2 mb-3">
        <div className="col-md-5"><input className="form-control" placeholder="Deadline — e.g. File Statement of Defence" value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Deadline title" /></div>
        <div className="col-md-3"><input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Deadline date" /></div>
        <div className="col-md-3"><input className="form-control" placeholder="Note / source (optional)" value={note} onChange={(e) => setNote(e.target.value)} aria-label="Deadline note" /></div>
        <div className="col-md-1">
          <button type="button" className="btn btn-primary w-100" onClick={() => {
            if (!title.trim() || !date) { toast("Add a title and a date."); return; }
            patch((m) => ({ ...m, deadlines: [...m.deadlines, { id: uid(), title: title.trim(), date, done: false, note: note.trim() }] }));
            setTitle(""); setDate(""); setNote(""); toast("Deadline added.");
          }}>Add</button>
        </div>
      </div>
      {sorted.length === 0 && <p className="muted">No deadlines yet — use the calculator on the Start tab or add one above.</p>}
      <ul className="list-group">
        {sorted.map((d) => {
          const n = daysBetween(todayISO(), d.date);
          return (
            <li key={d.id} className={`list-group-item d-flex flex-wrap gap-2 align-items-center ${d.done ? "text-decoration-line-through muted" : ""}`}>
              <input type="checkbox" className="form-check-input" checked={d.done} aria-label={`Mark ${d.title} done`} onChange={() => patch((m) => ({ ...m, deadlines: m.deadlines.map((x) => (x.id === d.id ? { ...x, done: !x.done } : x)) }))} />
              <div className="flex-grow-1">
                <strong>{d.title}</strong> — {formatDate(d.date)}
                <span className={`badge ms-2 ${n < 0 ? "bg-danger" : n <= 7 ? "bg-warning text-dark" : "bg-secondary"}`}>
                  {n < 0 ? `${Math.abs(n)} days overdue` : n === 0 ? "today" : `in ${n} days`}
                </span>
                {d.note && <div className="small muted">{d.note}</div>}
              </div>
              <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => patch((m) => ({ ...m, deadlines: m.deadlines.filter((x) => x.id !== d.id) }))}>Remove</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function TaskPanel({ matter, patch, toast, filter, setFilter, visible }: {
  matter: Matter; patch: (p: (m: Matter) => Matter) => void; toast: (t: string) => void;
  filter: "all" | "stage"; setFilter: (f: "all" | "stage") => void; visible: Matter["tasks"];
}) {
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");
  const [owner, setOwner] = useState<"you" | "lawyer">("you");
  return (
    <div>
      <p className="muted small">
        After every consultation, write down the next step, who is responsible, and any deadline.
      </p>
      <div className="btn-group btn-group-sm mb-3" role="group" aria-label="Task filter">
        <button type="button" className={`btn ${filter === "stage" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setFilter("stage")}>This stage only</button>
        <button type="button" className={`btn ${filter === "all" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setFilter("all")}>All tasks</button>
      </div>
      <div className="row g-2 mb-3">
        <div className="col-md-5"><input className="form-control" placeholder="Task — e.g. Send the contract to my lawyer" value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Task title" /></div>
        <div className="col-md-3"><input type="date" className="form-control" value={due} onChange={(e) => setDue(e.target.value)} aria-label="Task due date" /></div>
        <div className="col-md-2">
          <select className="form-select" value={owner} onChange={(e) => setOwner(e.target.value as "you" | "lawyer")} aria-label="Task owner">
            <option value="you">Owner: me</option>
            <option value="lawyer">Owner: lawyer</option>
          </select>
        </div>
        <div className="col-md-2">
          <button type="button" className="btn btn-primary w-100" onClick={() => {
            if (!title.trim()) { toast("Describe the task first."); return; }
            patch((m) => ({ ...m, tasks: [...m.tasks, { id: uid(), title: title.trim(), due, owner, done: false, stage: m.stage }] }));
            setTitle(""); setDue(""); toast("Task added.");
          }}>Add</button>
        </div>
      </div>
      {visible.length === 0 && <p className="muted">No tasks here yet.</p>}
      <ul className="list-group">
        {visible.map((t) => (
          <li key={t.id} className={`list-group-item d-flex flex-wrap gap-2 align-items-center ${t.done ? "text-decoration-line-through muted" : ""}`}>
            <input type="checkbox" className="form-check-input" checked={t.done} aria-label={`Mark ${t.title} done`} onChange={() => patch((m) => ({ ...m, tasks: m.tasks.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)) }))} />
            <div className="flex-grow-1">
              <strong>{t.title}</strong>
              <span className="badge bg-secondary ms-2">{t.owner === "you" ? "Me" : "Lawyer"}</span>
              {t.due && <span className="small muted ms-2">due {formatDate(t.due)}</span>}
              {t.stage && <span className="small muted ms-2">· {STAGES.find((s) => s.id === t.stage)?.title}</span>}
            </div>
            <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => patch((m) => ({ ...m, tasks: m.tasks.filter((x) => x.id !== t.id) }))}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ChronoPanel({ matter, patch, toast, onGoToForms }: { matter: Matter; patch: (p: (m: Matter) => Matter) => void; toast: (t: string) => void; onGoToForms: (s: StageId) => void }) {
  // Structured case organizer (upgraded from the plain chronology, Dec 2, 2026):
  // five fields per event — what happened, when, who was involved, which
  // documents support it, what response or action followed — plus a per-event
  // evidence checklist. Entries render as a timeline in date order.
  const [date, setDate] = useState("");
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [who, setWho] = useState("");
  const [response, setResponse] = useState("");
  const [docIds, setDocIds] = useState<string[]>([]);
  const [evidence, setEvidence] = useState<EvidenceItem[]>([]);
  const [evidenceLabel, setEvidenceLabel] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const sorted = matter.chronology.slice().sort((a, b) => a.date.localeCompare(b.date));
  const eventStage = STAGES.find((s) => s.id === matter.stage);

  function resetForm() {
    setDate(""); setTitle(""); setDetail(""); setWho(""); setResponse("");
    setDocIds([]); setEvidence([]); setEvidenceLabel(""); setEditingId(null);
  }

  function startEdit(e: ChronoEvent) {
    // Pre-fill EVERYTHING — an edit that changes nothing must not drop a
    // flag, a document link or an evidence item.
    setDate(e.date); setTitle(e.title); setDetail(e.detail ?? "");
    setWho(e.who ?? ""); setResponse(e.response ?? "");
    setDocIds([...(e.docIds ?? [])]);
    setEvidence((e.evidence ?? []).map((x) => ({ ...x })));
    setEvidenceLabel(""); setEditingId(e.id);
  }

  function saveEntry() {
    if (!date || !title.trim()) { toast("Add a date and a short description."); return; }
    const entry: ChronoEvent = {
      id: editingId ?? uid(), date, title: title.trim(), detail: detail.trim(),
      who: who.trim(), response: response.trim(), docIds, evidence,
    };
    if (editingId) {
      patch((m) => ({ ...m, chronology: m.chronology.map((x) => (x.id === editingId ? entry : x)) }));
    } else {
      patch((m) => ({ ...m, chronology: [...m.chronology, entry] }));
    }
    resetForm();
    toast(editingId ? "Entry updated." : "Event added to the organizer.");
  }

  function addDeadline(track: (typeof DEFENCE_TRACKS)[number], e: ChronoEvent, dl: string) {
    const titleText = `${track.label} — ${e.title}`;
    if (matter.deadlines.some((d) => d.title === titleText && d.date === dl)) {
      toast("That deadline is already in your Deadlines list.");
      return;
    }
    patch((m) => ({
      ...m,
      deadlines: [...m.deadlines, { id: uid(), title: titleText, date: dl, done: false, note: track.detail }],
    }));
    toast(`Deadline added: ${track.label}, ${formatDate(dl)}.`);
  }

  return (
    <div>
      <p className="muted small">
        Five things per event — what happened, when, who was involved, which documents support it, and what
        response followed. The timeline below is your case story in date order — the single most useful thing
        you can bring to a lawyer.
      </p>

      {/* Entry form — add or edit */}
      <div className="card p-3 mb-3">
        <strong className="small d-block mb-2">{editingId ? "Edit event" : "Add an event"}</strong>
        <div className="row g-2">
          <div className="col-6 col-md-2">
            <label className="form-label" htmlFor="co-date">When</label>
            <input id="co-date" type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Event date" />
          </div>
          <div className="col-12 col-md-5">
            <label className="form-label" htmlFor="co-what">What happened?</label>
            <input id="co-what" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Contractor stopped work" aria-label="What happened" />
          </div>
          <div className="col-12 col-md-5">
            <label className="form-label" htmlFor="co-who">Who was involved?</label>
            <input id="co-who" className="form-control" value={who} onChange={(e) => setWho(e.target.value)} placeholder="e.g. Me, the contractor" aria-label="Who was involved" />
          </div>
          <div className="col-12 col-md-6">
            <label className="form-label" htmlFor="co-detail">Detail (optional)</label>
            <input id="co-detail" className="form-control" value={detail} onChange={(e) => setDetail(e.target.value)} placeholder="Short detail — amounts, dates" aria-label="Event detail" />
          </div>
          <div className="col-12 col-md-6">
            <label className="form-label" htmlFor="co-response">What response or action followed?</label>
            <input id="co-response" className="form-control" value={response} onChange={(e) => setResponse(e.target.value)} placeholder="e.g. I emailed asking for a new date; no reply yet" aria-label="Response or action that followed" />
          </div>
        </div>

        {/* Supporting documents — link from the Documents tab index */}
        <div className="mt-3">
          <span className="form-label d-block">Supporting documents</span>
          {matter.documents.length === 0 && (
            <p className="muted small mb-0">No documents indexed yet — add them on the Documents tab, then link them here.</p>
          )}
          {matter.documents.map((d) => (
            <div key={d.id} className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id={`co-doc-${d.id}`}
                checked={docIds.includes(d.id)}
                onChange={() => setDocIds((prev) => (prev.includes(d.id) ? prev.filter((x) => x !== d.id) : [...prev, d.id]))}
              />
              <label className="form-check-label small" htmlFor={`co-doc-${d.id}`}>{d.name} <span className="muted">· {d.category}</span></label>
            </div>
          ))}
        </div>

        {/* Evidence checklist — what proof exists, what is still missing */}
        <div className="mt-3">
          <span className="form-label d-block">Evidence checklist</span>
          <div className="input-group input-group-sm mb-2" style={{ maxWidth: 420 }}>
            <input className="form-control" placeholder="Proof needed — e.g. Contract" value={evidenceLabel} onChange={(e) => setEvidenceLabel(e.target.value)} aria-label="Evidence item" />
            <button type="button" className="btn btn-outline-primary" onClick={() => {
              if (!evidenceLabel.trim()) return;
              setEvidence((prev) => [...prev, { id: uid(), label: evidenceLabel.trim(), have: false }]);
              setEvidenceLabel("");
            }}>Add proof</button>
          </div>
          {evidence.length === 0 && <p className="muted small mb-0">No evidence listed yet — add each piece of proof this event needs.</p>}
          <ul className="list-group list-group-flush">
            {evidence.map((x) => (
              <li key={x.id} className="list-group-item px-0 py-1 d-flex gap-2 align-items-center">
                <input
                  type="checkbox"
                  className="form-check-input"
                  checked={x.have}
                  aria-label={`I have: ${x.label}`}
                  onChange={() => setEvidence((prev) => prev.map((y) => (y.id === x.id ? { ...y, have: !y.have } : y)))}
                />
                <span className={`flex-grow-1 small ${x.have ? "" : "muted"}`}>{x.label} {x.have ? <span className="badge bg-success ms-1">have it</span> : <span className="badge bg-warning text-dark ms-1">still missing</span>}</span>
                <button type="button" className="btn btn-sm btn-outline-danger" aria-label={`Remove evidence ${x.label}`} onClick={() => setEvidence((prev) => prev.filter((y) => y.id !== x.id))}>×</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="d-flex gap-2 mt-3">
          <button type="button" className="btn btn-primary" onClick={saveEntry}>{editingId ? "Save changes" : "Add event"}</button>
          {editingId && <button type="button" className="btn btn-outline-secondary" onClick={resetForm}>Cancel edit</button>}
        </div>
      </div>

      {sorted.length === 0 && <p className="muted">No events yet — start with the agreement, the first payment, and the first notice you received.</p>}
      <ol className="list-group list-group-numbered">
        {sorted.map((e) => {
          const linkedDocs = (e.docIds ?? [])
            .map((id) => matter.documents.find((d) => d.id === id))
            .filter((d): d is NonNullable<typeof d> => Boolean(d));
          const haveCount = (e.evidence ?? []).filter((x) => x.have).length;
          const missingCount = (e.evidence ?? []).length - haveCount;
          return (
            <li key={e.id} className="list-group-item">
              <div className="d-flex flex-wrap gap-2 align-items-start">
                <div className="flex-grow-1">
                  <div><strong>{formatDate(e.date)}</strong> — {e.title}</div>
                  {e.detail && <div className="small muted">{e.detail}</div>}
                  {e.who && <div className="small"><strong>Who:</strong> {e.who}</div>}
                  {e.response && <div className="small"><strong>Response / action:</strong> {e.response}</div>}
                  {linkedDocs.length > 0 && (
                    <div className="small"><strong>Documents:</strong> {linkedDocs.map((d) => d.name).join("; ")}</div>
                  )}
                  {(e.evidence ?? []).length > 0 && (
                    <div className="small">
                      <strong>Evidence:</strong> {haveCount} have · {missingCount} still missing
                      <span className="muted"> — {(e.evidence ?? []).map((x) => `${x.have ? "✓" : "○"} ${x.label}`).join(" · ")}</span>
                    </div>
                  )}
                  <details className="small mt-1">
                    <summary>Deadlines from this date</summary>
                    <div className="muted">Guide only — confirm with the court or a lawyer before relying on it.</div>
                    <ul className="list-unstyled mb-0">
                      {DEFENCE_TRACKS.map((t) => {
                        const dl = computeDeadline(e.date, t.days);
                        return (
                          <li key={t.key} className="d-flex flex-wrap gap-2 align-items-center py-1">
                            <span>{t.label}: <strong>{formatDate(dl)}</strong> <span className="muted">— {t.detail}</span></span>
                            <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => addDeadline(t, e, dl)}>Add to Deadlines</button>
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                  <div className="small mt-1">
                    <span className="muted">Filing something about this event? </span>
                    <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={() => onGoToForms(matter.stage)}>
                      Court forms for the {eventStage?.title ?? "current"} stage
                      {eventStage && eventStage.forms.length > 0 ? ` (${eventStage.forms.join(", ")})` : ""} →
                    </button>
                  </div>
                </div>
                <div className="d-flex gap-1">
                  <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => startEdit(e)}>Edit</button>
                  <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => patch((m) => ({ ...m, chronology: m.chronology.filter((x) => x.id !== e.id) }))}>Remove</button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function DocsPanel({ matter, patch, toast, query, setQuery, visible, keyCount }: {
  matter: Matter; patch: (p: (m: Matter) => Matter) => void; toast: (t: string) => void;
  query: string; setQuery: (v: string) => void; visible: Matter["documents"]; keyCount: number;
}) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("Contract");
  const [why, setWhy] = useState("");
  return (
    <div>
      <div className="muted small">
        Index, don&apos;t dump. List each document, its date, and why it matters — and star the 5–10 most
        important. Name files <span className="kbd-chip">YYYY-MM-DD — [type] — [who/what]</span>.{" "}
        <details className="d-inline">
          <summary className="d-inline">Learn more</summary>
          <span>
            {" "}Preserve the record as it exists: do not edit or delete unfavourable messages. At discovery
            (Rule 30) every relevant document must be disclosed — even if it hurts your case.
          </span>
        </details>
      </div>
      <div className="d-flex flex-wrap gap-2 mb-3 align-items-center">
        <input className="form-control w-auto flex-grow-1" type="search" placeholder="Search documents…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search documents" />
        <span className="badge bg-primary">{keyCount} / 10 key documents starred</span>
      </div>
      <div className="row g-2 mb-3">
        <div className="col-md-4"><input className="form-control" placeholder="Document name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Document name" /></div>
        <div className="col-md-2"><input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Document date" /></div>
        <div className="col-md-2">
          <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Document category">
            {["Contract", "Invoices & Payments", "Correspondence", "Photos", "Court Documents", "Receipts", "Other"].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="col-md-3"><input className="form-control" placeholder="Why it matters" value={why} onChange={(e) => setWhy(e.target.value)} aria-label="Why it matters" /></div>
        <div className="col-md-1">
          <button type="button" className="btn btn-primary w-100" onClick={() => {
            if (!name.trim()) { toast("Name the document first."); return; }
            patch((m) => ({ ...m, documents: [...m.documents, { id: uid(), name: name.trim(), date: date || todayISO(), category, why: why.trim(), key: false }] }));
            setName(""); setDate(""); setWhy(""); toast("Document added to the index.");
          }}>Add</button>
        </div>
      </div>
      {visible.length === 0 && <p className="muted">No documents indexed yet.</p>}
      <div className="table-responsive">
        <table className="table table-hover align-middle table-stack-sm">
          <thead><tr><th>★</th><th>Document</th><th>Date</th><th>Category</th><th>Why it matters</th><th></th></tr></thead>
          <tbody>
            {visible.map((d) => (
              <tr key={d.id}>
                <td data-label="Key">
                  <button
                    type="button"
                    className={`btn btn-sm ${d.key ? "btn-warning" : "btn-outline-secondary"}`}
                    aria-label={d.key ? `Unstar ${d.name}` : `Star ${d.name} as key`}
                    onClick={() => {
                      if (!d.key && keyCount >= 10) { toast("You already have 10 key documents — unstar one first."); return; }
                      patch((m) => ({ ...m, documents: m.documents.map((x) => (x.id === d.id ? { ...x, key: !x.key } : x)) }));
                    }}
                  >★</button>
                </td>
                <td data-label="Document">
                  <strong>{d.name}</strong>
                  {(() => {
                    const usedIn = matter.chronology.filter((e) => (e.docIds ?? []).includes(d.id));
                    return usedIn.length > 0 ? (
                      <div className="small muted">Used in: {usedIn.map((e) => e.title).join("; ")}</div>
                    ) : null;
                  })()}
                </td>
                <td data-label="Date">{d.date}</td>
                <td data-label="Category">{d.category}</td>
                <td data-label="Why it matters" className="small muted">{d.why}</td>
                <td data-label=""><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => patch((m) => ({ ...m, documents: m.documents.filter((x) => x.id !== d.id) }))}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OffersPanel({ matter, patch, toast }: { matter: Matter; patch: (p: (m: Matter) => Matter) => void; toast: (t: string) => void }) {
  const [side, setSide] = useState<"made" | "received">("received");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [expires, setExpires] = useState("");
  const [note, setNote] = useState("");
  return (
    <div>
      <div className="alert alert-info">
        <strong>Rule 49 offers to settle change everything.</strong> A written offer made at least 7 days before
        trial and left open until trial starts carries cost consequences.{" "}
        <details className="d-inline">
          <summary className="d-inline">Learn more</summary>
          <span>
            {" "}If a plaintiff beats their own offer at trial, they get substantial indemnity costs after the
            offer date; if a defendant beats their offer, the defendant gets partial indemnity costs from the
            offer date — even though the plaintiff &ldquo;won&rdquo;. Failing to make, or unreasonably rejecting,
            a reasonable offer is a recognised source of adverse costs. Most cases settle — only a small minority
            reach trial.
          </span>
        </details>
      </div>
      <div className="row g-2 mb-3">
        <div className="col-md-2">
          <select className="form-select" value={side} onChange={(e) => setSide(e.target.value as "made" | "received")} aria-label="Offer side">
            <option value="received">Received</option>
            <option value="made">Made</option>
          </select>
        </div>
        <div className="col-md-3"><input className="form-control" placeholder="Amount — e.g. $12,000" value={amount} onChange={(e) => setAmount(e.target.value)} aria-label="Offer amount" /></div>
        <div className="col-md-2"><input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Offer date" /></div>
        <div className="col-md-2"><input type="date" className="form-control" value={expires} onChange={(e) => setExpires(e.target.value)} aria-label="Offer expiry" /></div>
        <div className="col-md-2"><input className="form-control" placeholder="Note (optional)" value={note} onChange={(e) => setNote(e.target.value)} aria-label="Offer note" /></div>
        <div className="col-md-1">
          <button type="button" className="btn btn-primary w-100" onClick={() => {
            if (!amount.trim() || !date) { toast("Add an amount and a date."); return; }
            patch((m) => ({ ...m, offers: [...m.offers, { id: uid(), side, amount: amount.trim(), date, expires, note: note.trim() }] }));
            setAmount(""); setDate(""); setExpires(""); setNote(""); toast("Offer logged.");
          }}>Add</button>
        </div>
      </div>
      {matter.offers.length === 0 && <p className="muted">No offers logged yet.</p>}
      <ul className="list-group">
        {matter.offers.map((o) => (
          <li key={o.id} className="list-group-item d-flex flex-wrap gap-2 align-items-center">
            <span className={`badge ${o.side === "made" ? "bg-primary" : "bg-success"}`}>{o.side === "made" ? "Made" : "Received"}</span>
            <div className="flex-grow-1">
              <strong>{o.amount}</strong> — {formatDate(o.date)}
              {o.expires && <span className="small muted"> · expires {formatDate(o.expires)}</span>}
              {o.note && <div className="small muted">{o.note}</div>}
            </div>
            <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => patch((m) => ({ ...m, offers: m.offers.filter((x) => x.id !== o.id) }))}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CostsPanel({ matter, patch, toast, total }: {
  matter: Matter; patch: (p: (m: Matter) => Matter) => void; toast: (t: string) => void; total: number;
}) {
  const [stage, setStage] = useState("Pleadings");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [kind, setKind] = useState<"fee" | "disbursement" | "court-fee">("fee");
  const [date, setDate] = useState("");
  const byKind = (k: "fee" | "disbursement" | "court-fee") => matter.costs.filter((c) => c.kind === k).reduce((s, c) => s + c.amount, 0);
  return (
    <div>
      <p className="muted small">
        Log fees and disbursements stage by stage, and compare them against your lawyer&apos;s estimate for that
        stage.
      </p>
      <div className="row g-2 mb-3">
        <div className="col-md-2">
          <select className="form-select" value={stage} onChange={(e) => setStage(e.target.value)} aria-label="Cost stage">
            {["Pleadings", "Discovery", "Motions", "Mediation", "Pre-trial", "Trial", "Other"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="col-md-4"><input className="form-control" placeholder="Description — e.g. Lawyer's invoice" value={description} onChange={(e) => setDescription(e.target.value)} aria-label="Cost description" /></div>
        <div className="col-md-2"><input className="form-control" placeholder="Amount ($)" type="number" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} aria-label="Cost amount" /></div>
        <div className="col-md-2">
          <select className="form-select" value={kind} onChange={(e) => setKind(e.target.value as "fee" | "disbursement" | "court-fee")} aria-label="Cost kind">
            <option value="fee">Lawyer fee</option>
            <option value="disbursement">Disbursement</option>
            <option value="court-fee">Court fee</option>
          </select>
        </div>
        <div className="col-md-1"><input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Cost date" /></div>
        <div className="col-md-1">
          <button type="button" className="btn btn-primary w-100" onClick={() => {
            const n = Number(amount);
            if (!description.trim() || !Number.isFinite(n) || n <= 0) { toast("Add a description and an amount over $0."); return; }
            patch((m) => ({ ...m, costs: [...m.costs, { id: uid(), stage, description: description.trim(), amount: n, kind, date: date || todayISO() }] }));
            setDescription(""); setAmount(""); setDate(""); toast("Cost logged.");
          }}>Add</button>
        </div>
      </div>
      <div className="row g-3 mb-3">
        <div className="col-6 col-md-3"><div className="card p-3 text-center"><div className="h5 mb-0">${total.toLocaleString("en-CA", { minimumFractionDigits: 2 })}</div><div className="small muted">Total recorded</div></div></div>
        <div className="col-6 col-md-3"><div className="card p-3 text-center"><div className="h5 mb-0">${byKind("fee").toLocaleString("en-CA", { minimumFractionDigits: 2 })}</div><div className="small muted">Lawyer fees</div></div></div>
        <div className="col-6 col-md-3"><div className="card p-3 text-center"><div className="h5 mb-0">${byKind("disbursement").toLocaleString("en-CA", { minimumFractionDigits: 2 })}</div><div className="small muted">Disbursements</div></div></div>
        <div className="col-6 col-md-3"><div className="card p-3 text-center"><div className="h5 mb-0">${byKind("court-fee").toLocaleString("en-CA", { minimumFractionDigits: 2 })}</div><div className="small muted">Court fees</div></div></div>
      </div>
      {matter.costs.length === 0 && <p className="muted">No costs logged yet.</p>}
      <ul className="list-group">
        {matter.costs.map((c) => (
          <li key={c.id} className="list-group-item d-flex flex-wrap gap-2 align-items-center">
            <span className="badge bg-secondary">{c.stage}</span>
            <div className="flex-grow-1">{c.description} <span className="small muted">· {c.date} · {c.kind}</span></div>
            <strong>${c.amount.toLocaleString("en-CA", { minimumFractionDigits: 2 })}</strong>
            <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => patch((m) => ({ ...m, costs: m.costs.filter((x) => x.id !== c.id) }))}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BriefPanel({ matter, patch, brief, toast }: {
  matter: Matter; patch: (p: (m: Matter) => Matter) => void; brief: string; toast: (t: string) => void;
}) {
  const [newQuestion, setNewQuestion] = useState("");
  return (
    <div>
      <p className="muted small">
        This brief is built from everything in this case — deadlines, chronology, key documents, offers and costs.
        Copy it, print it, or take it to your first meeting.
      </p>
      <div className="mb-3">
        <label className="form-label" htmlFor="outcome">Desired outcome — in writing, in one short statement</label>
        <textarea id="outcome" className="form-control" rows={2} value={matter.outcome} onChange={(e) => patch((m) => ({ ...m, outcome: e.target.value }))} placeholder="e.g. I want the contract cancelled and my $4,000 deposit back." />
      </div>
      <div className="mb-3">
        <label className="form-label">Questions for the lawyer</label>
        <ul className="list-group mb-2">
          {matter.questions.map((q, i) => (
            <li key={i} className="list-group-item d-flex gap-2 align-items-center">
              <span className="flex-grow-1">{q}</span>
              <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => patch((m) => ({ ...m, questions: m.questions.filter((_, j) => j !== i) }))}>Remove</button>
            </li>
          ))}
        </ul>
        <div className="input-group">
          <input className="form-control" placeholder="Add a question…" value={newQuestion} onChange={(e) => setNewQuestion(e.target.value)} aria-label="New question" />
          <button type="button" className="btn btn-outline-primary" onClick={() => {
            if (!newQuestion.trim()) return;
            patch((m) => ({ ...m, questions: [...m.questions, newQuestion.trim()] }));
            setNewQuestion("");
          }}>Add</button>
        </div>
        <div className="form-text">Suggested questions from lawyer guides:</div>
        <div className="d-flex flex-wrap gap-1 mt-1">
          {FIRST_MEETING.questions.slice(0, 8).map((q) => (
            <button key={q} type="button" className="btn btn-sm btn-outline-secondary" onClick={() => {
              if (!matter.questions.includes(q)) patch((m) => ({ ...m, questions: [...m.questions, q] }));
            }}>+ {q}</button>
          ))}
        </div>
      </div>
      <div className="mb-3">
        <strong>First-meeting bring-list</strong>
        <ul className="small mb-0">
          {FIRST_MEETING.bringList.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
      <div className="d-flex gap-2 mb-3 no-print">
        <CopyButton text={brief} label="Copy brief" onCopied={() => toast("Brief copied — paste it into an email or document.")} />
        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => window.print()}>Print brief</button>
      </div>
      <pre className="card p-3" style={{ whiteSpace: "pre-wrap", fontSize: "0.9rem" }}>{brief}</pre>
    </div>
  );
}
