// The Process tab: which court, the 10-step defendant's road (filterable by
// stage), key forms, limitation periods, and common mistakes.
"use client";

import { useMemo, useState } from "react";
import { KEY_FORMS, LIMITATIONS, MISTAKES, PROCESS_STEPS, WHICH_COURT } from "../lib/data";
import { STAGES } from "../lib/stages";
import type { StageId } from "../lib/types";
import { Disclaimer, SearchInput } from "./ui";

export default function ProcessTab({ appStage, setAppStage }: { appStage: StageId; setAppStage: (s: StageId) => void }) {
  const [formQuery, setFormQuery] = useState("");
  const stage = STAGES.find((s) => s.id === appStage) ?? STAGES[1];
  const filteredSteps = useMemo(() => {
    if (stage.processSteps.length === 0) return PROCESS_STEPS;
    return PROCESS_STEPS.filter((s) => stage.processSteps.includes(s.n));
  }, [stage]);

  const forms = KEY_FORMS.filter((f) =>
    `${f.form} ${f.name} ${f.when}`.toLowerCase().includes(formQuery.toLowerCase()),
  );

  return (
    <div className="d-flex flex-column gap-4">
      <Disclaimer />

      <section className="card p-3">
        <h2 className="section-title h5">Which court?</h2>
        <p className="muted small">
          Filing in the wrong court or track can mean transfer, delay, or starting over. The Small Claims limit
          rose from $35,000 to <strong>$50,000 on 1 Oct 2025</strong> (O. Reg. 42/25) — many guides, including
          the Ontario Courts&apos; own &ldquo;Steps to a Civil Case&rdquo;, still say $35,000.
        </p>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead><tr><th>Forum</th><th>Limit / scope</th><th>Notes</th></tr></thead>
            <tbody>
              {WHICH_COURT.map((c) => (
                <tr key={c.forum}><td><strong>{c.forum}</strong></td><td>{c.limit}</td><td>{c.notes}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card p-3">
        <div className="d-flex flex-wrap gap-2 align-items-center mb-2">
          <h2 className="section-title h5 mb-0">The defendant&apos;s road — 10 steps</h2>
          <span className="ms-auto small muted">Filter by stage:</span>
          <select className="form-select w-auto" value={appStage} onChange={(e) => setAppStage(e.target.value as StageId)} aria-label="Filter process by stage">
            {STAGES.map((s) => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>
        </div>
        {stage.processSteps.length === 0 ? (
          <p className="muted small">
            The &ldquo;{stage.title}&rdquo; stage sits outside the standard court road — see the stage guidance on
            the Start tab. Showing all 10 steps below.
          </p>
        ) : (
          <p className="muted small">
            Showing the steps that matter at the &ldquo;{stage.title}&rdquo; stage. Change the stage to see a
            different slice of the road.
          </p>
        )}
        <ol className="list-group list-group-numbered">
          {filteredSteps.map((s) => (
            <li key={s.n} className="list-group-item">
              <strong>{s.title}</strong>
              <p className="mb-1 small">{s.body}</p>
              {s.forms.length > 0 && (
                <p className="mb-1 small muted">Forms: {s.forms.join(", ")}</p>
              )}
              <p className="mb-0 small muted">Source: <a href={s.source} target="_blank" rel="noreferrer">{s.source}</a></p>
            </li>
          ))}
        </ol>
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">Limitation periods — the clock before a claim is even started</h2>
        <ul className="mb-0">
          {LIMITATIONS.map((l) => (
            <li key={l.title}><strong>{l.title}:</strong> {l.body}</li>
          ))}
        </ul>
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">Key court forms</h2>
        <div className="mb-3">
          <SearchInput value={formQuery} onChange={setFormQuery} placeholder="Search forms — e.g. 18A, defence, affidavit…" label="Search forms" />
        </div>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead><tr><th>Form</th><th>Name</th><th>When it is used</th></tr></thead>
            <tbody>
              {forms.map((f) => (
                <tr key={f.form}><td><strong>{f.form}</strong></td><td>{f.name}</td><td>{f.when}</td></tr>
              ))}
              {forms.length === 0 && <tr><td colSpan={3} className="muted">No form matches that search.</td></tr>}
            </tbody>
          </table>
        </div>
        <p className="small muted mb-0">
          Get the forms at <a href="https://ontariocourtforms.on.ca/" target="_blank" rel="noreferrer">ontariocourtforms.on.ca</a>.
          File online through the Ontario Courts Public Portal / Civil Claims Online where eligible, in person, or
          by mail.
        </p>
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">Mistakes self-represented people most often make</h2>
        <p className="muted small">
          From lawyer-written guides and court sources. Self-represented litigants are held to the same standard
          as represented parties — judges and court staff cannot give legal advice, and not having a lawyer does
          not excuse non-compliance with the Rules.
        </p>
        <ol className="mb-0">
          {MISTAKES.map((m) => (
            <li key={m.title} className="mb-2"><strong>{m.title}.</strong> {m.body}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
