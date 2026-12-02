// The Process tab: which court, the 10-step defendant's road (filterable by
// stage), key forms, limitation periods, and common mistakes.
// UI pass: the road and the mistakes are one step at a time (swipeable
// carousel); long intros collapsed behind "Learn more".
"use client";

import { useMemo, useState } from "react";
import { KEY_FORMS, LIMITATIONS, MISTAKES, PROCESS_STEPS, WHICH_COURT } from "../lib/data";
import { STAGES } from "../lib/stages";
import type { StageId } from "../lib/types";
import { Disclaimer, SearchInput, ShortText, StepCarousel } from "./ui";

export default function ProcessTab({ appStage, setAppStage, onGoToForms }: { appStage: StageId; setAppStage: (s: StageId) => void; onGoToForms: (s: StageId) => void }) {
  const [formQuery, setFormQuery] = useState("");
  const [stepIdx, setStepIdx] = useState(0);
  const [mistakeIdx, setMistakeIdx] = useState(0);
  const stage = STAGES.find((s) => s.id === appStage) ?? STAGES[1];
  const filteredSteps = useMemo(() => {
    if (stage.processSteps.length === 0) return PROCESS_STEPS;
    return PROCESS_STEPS.filter((s) => stage.processSteps.includes(s.n));
  }, [stage]);

  const forms = KEY_FORMS.filter((f) =>
    `${f.form} ${f.name} ${f.when}`.toLowerCase().includes(formQuery.toLowerCase()),
  );
  const step = filteredSteps[Math.min(stepIdx, filteredSteps.length - 1)];
  const mistake = MISTAKES[Math.min(mistakeIdx, MISTAKES.length - 1)];

  return (
    <div className="d-flex flex-column gap-4">
      <Disclaimer />

      <section className="card p-3">
        <h2 className="section-title h5">Which court?</h2>
        <p className="muted small">
          The Small Claims limit rose from $35,000 to <strong>$50,000 on 1 Oct 2025</strong> (O. Reg. 42/25) —
          many guides still say $35,000.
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
          <select className="form-select w-auto" value={appStage} onChange={(e) => { setAppStage(e.target.value as StageId); setStepIdx(0); }} aria-label="Filter process by stage">
            {STAGES.map((s) => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>
        </div>
        <p className="muted small">
          Showing the steps that matter at the &ldquo;{stage.title}&rdquo; stage.
          {stage.processSteps.length === 0 && " This stage sits outside the standard court road — showing all 10 steps."}
        </p>
        {step && (
          <StepCarousel label="Defendant's road" count={filteredSteps.length} index={Math.min(stepIdx, filteredSteps.length - 1)} onChange={setStepIdx}>
            <div className="card p-3">
              <h3 className="h6">Step {step.n} — {step.title}</h3>
              <ShortText text={step.body} className="mb-1 small" />
              {step.forms.length > 0 && (
                <p className="mb-1 small muted">Forms: {step.forms.join(", ")}</p>
              )}
              <p className="mb-0 small muted">Source: <a href={step.source} target="_blank" rel="noreferrer">{step.source}</a></p>
            </div>
          </StepCarousel>
        )}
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
        <p className="muted small">
          The table below is a quick reference. For the guided version — pick your situation, see the deadline
          and fee where verified, and what to have ready —{" "}
          <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={() => onGoToForms(appStage)}>
            open the form guide for the {stage.title} stage →
          </button>
        </p>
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
          Self-represented litigants are held to the same standard as represented parties — not having a lawyer
          does not excuse non-compliance with the Rules.
        </p>
        {mistake && (
          <StepCarousel label="Common mistakes" count={MISTAKES.length} index={mistakeIdx} onChange={setMistakeIdx}>
            <div className="card p-3">
              <h3 className="h6">{mistake.title}</h3>
              <ShortText text={mistake.body} className="mb-0 small" />
            </div>
          </StepCarousel>
        )}
      </section>
    </div>
  );
}
