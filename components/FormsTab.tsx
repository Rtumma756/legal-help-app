// Court form guidance — a guided picker for the common Ontario civil
// forms verified in the research report and lawyer review pack only.
// Direction and organisation only — NEVER legal advice.
"use client";

import { useEffect, useMemo, useState } from "react";
import { FORM_GUIDES, FORM_SITUATIONS, FORMS_NOT_COVERED } from "../lib/forms";
import { STAGES } from "../lib/stages";
import type { StageId } from "../lib/types";
import { Disclaimer, SearchInput, ShortText } from "./ui";

export default function FormsTab({
  stage,
  filterSeed,
}: {
  stage: StageId;
  filterSeed: StageId | null;
}) {
  const [situation, setSituation] = useState<string>("respond");
  const [stageFilter, setStageFilter] = useState<StageId | "all">(stage);
  const [query, setQuery] = useState("");
  const [openForm, setOpenForm] = useState<string | null>(null);

  // Jumping here from a stage or a case event re-filters to that stage.
  useEffect(() => {
    if (filterSeed) setStageFilter(filterSeed);
  }, [filterSeed]);

  const active = FORM_SITUATIONS.find((s) => s.id === situation) ?? FORM_SITUATIONS[1];

  const shown = useMemo(() => {
    // A typed search is global: it searches every verified form, ignoring
    // the situation and stage filters — a user typing "30A" expects to find
    // it whatever they picked above. Clearing the search restores the filters.
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return FORM_GUIDES.filter((f) => `${f.form} ${f.name} ${f.when} ${f.court}`.toLowerCase().includes(q));
    }
    let list = FORM_GUIDES.filter((f) => active.forms.includes(f.form));
    if (stageFilter !== "all") list = list.filter((f) => f.stages.includes(stageFilter));
    return list;
  }, [active, stageFilter, query]);

  const stageName = stageFilter === "all" ? "all stages" : STAGES.find((s) => s.id === stageFilter)?.title ?? stageFilter;

  return (
    <div className="d-flex flex-column gap-4">
      <Disclaimer />

      <section className="card p-3">
        <h2 className="section-title h5">Which form do you need?</h2>
        <p className="muted small mb-2">
          Pick the situation that matches yours. Every form below is one the research verified — form number,
          when it is used, deadline and fee where verified, where to get it, and what to have ready.
        </p>
        <div className="d-flex flex-wrap gap-2" role="group" aria-label="What do you need to do">
          {FORM_SITUATIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`btn btn-sm ${situation === s.id ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => {
                setSituation(s.id);
                // A situation is itself a filter — its forms may belong to
                // another stage, so clear the stage filter or the list would
                // come up empty for a reason that looks like a bug.
                setStageFilter("all");
              }}
              aria-pressed={situation === s.id}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p className="small mt-2 mb-0"><strong>{active.label}:</strong> {active.question}</p>
      </section>

      <section className="card p-3">
        <div className="d-flex flex-wrap gap-2 align-items-center mb-2">
          <h2 className="section-title h5 mb-0">Forms — {stageName}</h2>
          <span className="ms-auto small muted">Filter by stage:</span>
          <select
            className="form-select w-auto"
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value as StageId | "all")}
            aria-label="Filter forms by stage"
          >
            <option value="all">All stages</option>
            {STAGES.map((s) => (
              <option key={s.id} value={s.id}>{s.title}</option>
            ))}
          </select>
        </div>
        <div className="mb-3">
          <SearchInput value={query} onChange={setQuery} placeholder="Search forms — e.g. 18A, defence, affidavit…" label="Search forms" />
        </div>
        {shown.length === 0 && (
          <p className="muted mb-0">
            No verified form is listed for this stage and situation. That does not mean no form exists — it means
            the research behind this app did not verify one. See the &ldquo;not covered&rdquo; list below, and ask
            a lawyer or check ontariocourtforms.on.ca.
          </p>
        )}
        <div className="d-flex flex-column gap-2">
          {shown.map((f) => {
            const open = openForm === f.form;
            return (
              <div key={f.form} className="card p-3">
                <div className="d-flex flex-wrap gap-2 align-items-start">
                  <div className="flex-grow-1">
                    <h3 className="h6 mb-0">
                      Form {f.form} — {f.name}
                    </h3>
                    <div className="small muted">{f.court}</div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    aria-expanded={open}
                    onClick={() => setOpenForm(open ? null : f.form)}
                  >
                    {open ? "Hide details" : "What to have ready"}
                  </button>
                </div>
                <ShortText text={f.when} className="small mb-1" />
                {f.deadline && (
                  <p className="small mb-1"><strong>Deadline:</strong> {f.deadline}</p>
                )}
                {f.fee ? (
                  <p className="small mb-1">
                    <strong>Filing fee:</strong> {f.fee}
                    {f.feeNote && <span className="muted"> — {f.feeNote}</span>}
                  </p>
                ) : (
                  <p className="small mb-1 muted">Filing fee: not verified in the research — re-check before paying.</p>
                )}
                {open && (
                  <div className="mt-2">
                    <p className="small mb-1"><strong>Where to get it:</strong> {f.getIt}</p>
                    {f.guidedPathway && (
                      <p className="small mb-1">
                        <strong>Free help filling it in:</strong> Steps to Justice Guided Pathways are free online
                        interviews that fill in this form —{" "}
                        <a href="https://stepstojustice.ca/" target="_blank" rel="noreferrer">stepstojustice.ca</a>.
                      </p>
                    )}
                    <strong className="small d-block">What to have ready:</strong>
                    <ul className="small mb-1">
                      {f.ready.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                    <p className="small muted mb-0">
                      Source: <a href={f.source} target="_blank" rel="noreferrer">{f.sourceLabel}</a>
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <p className="small muted mt-3 mb-0">
          Get the forms at{" "}
          <a href="https://ontariocourtforms.on.ca/" target="_blank" rel="noreferrer">ontariocourtforms.on.ca</a>.
          File online through the Ontario Courts Public Portal / Civil Claims Online where eligible, in person, or
          by mail. Court staff can give procedural information, not legal advice.
        </p>
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">What this guide does not cover</h2>
        <p className="muted small">
          These topics were not verified in the research behind this app, so no form is listed for them here.
          The gap is stated rather than hidden.
        </p>
        <ul className="mb-0">
          {FORMS_NOT_COVERED.map((n) => (
            <li key={n.topic}><strong>{n.topic}:</strong> {n.why}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
