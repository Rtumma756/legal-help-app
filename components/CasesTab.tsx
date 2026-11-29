// Case types tab: nine categories of public Ontario cases — what kinds of
// cases appear, concrete examples with citation + route + outcome, and the
// typical pattern (a pattern, never a prediction).
"use client";

import { useState } from "react";
import { CASE_CATEGORIES, CASES_WARNING } from "../lib/cases";
import { Disclaimer, ShortText, StepCarousel } from "./ui";

export default function CasesTab() {
  const [selectedId, setSelectedId] = useState(CASE_CATEGORIES[0]?.id ?? "");
  const [exampleIdx, setExampleIdx] = useState(0);
  const cat = CASE_CATEGORIES.find((c) => c.id === selectedId) ?? CASE_CATEGORIES[0];
  const example = cat.examples[Math.min(exampleIdx, Math.max(cat.examples.length - 1, 0))];

  return (
    <div className="d-flex flex-column gap-4">
      <div className="danger-strip" role="alert">
        <strong>Past results do not predict outcomes.</strong> {CASES_WARNING}
      </div>
      <Disclaimer />

      <div className="d-flex flex-wrap gap-2" role="group" aria-label="Case categories">
        {CASE_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`btn btn-sm ${c.id === cat.id ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => { setSelectedId(c.id); setExampleIdx(0); }}
            aria-pressed={c.id === cat.id}
          >
            {c.title}
          </button>
        ))}
      </div>

      <section className="card p-3">
        <h2 className="section-title h5">{cat.title}</h2>
        <p><strong>What appears:</strong> {cat.appears}</p>
        <p><strong>Forum:</strong> {cat.forum}</p>
        <p><strong>Deadline / limitation trap:</strong> {cat.deadlineTrap}</p>
        <ShortText text={cat.pattern} prefix={<strong>Typical results pattern (a pattern, not a prediction): </strong>} className="mb-0" />
      </section>

      {cat.examples.length === 0 ? (
        <section className="card p-3">
          <h3 className="h6">No published case example shown for this category</h3>
          <p className="mb-0">
            No verified CanLII decision example was obtained for this category in the research. Use the forum
            guidance above and the links on the Free Help tab (Steps to Justice, Tribunals Ontario) instead of
            relying on an invented example.
          </p>
        </section>
      ) : (
        <StepCarousel label="Case examples" count={cat.examples.length} index={Math.min(exampleIdx, cat.examples.length - 1)} onChange={setExampleIdx}>
          {example && (
            <article className="card p-3">
              <h3 className="h6 mb-1">{example.caseName}</h3>
              <p className="small muted mb-2">
                {example.noCitation ? (
                  <span><strong>Citation not verified</strong> — the source gave a truncated CanLII link. Do not rely on a citation until it is verified on CanLII.</span>
                ) : (
                  <span>
                    Citation:{" "}
                    <a
                      href={`https://www.canlii.org/en/#search/type=decision&text=${encodeURIComponent(example.caseName)}`}
                      target="_blank"
                      rel="noreferrer"
                      title="Search this case on CanLII — verify the citation there before relying on it"
                    >
                      {example.citation}
                    </a>{" "}
                    (search on CanLII — verify before relying on it)
                  </span>
                )}
                {example.study && (
                  <span className="badge bg-secondary ms-2">Lawyer&apos;s case study — names changed, not a published decision</span>
                )}
              </p>
              <ShortText text={example.route} prefix={<strong>Route: </strong>} className="mb-1" />
              <ShortText text={example.outcome} prefix={<strong>Outcome: </strong>} className="mb-1" />
              <p className="mb-0 small muted">
                Source actually read: <a href={example.sourceUrl} target="_blank" rel="noreferrer">{example.sourceLabel}</a>
              </p>
            </article>
          )}
        </StepCarousel>
      )}

      <div className="danger-strip" role="alert">
        <strong>Reminder:</strong> {CASES_WARNING}
      </div>
    </div>
  );
}
