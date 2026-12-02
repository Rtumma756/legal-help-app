// What's changed — legislation and court-rule changes the app tracks.
// Built on a versioned local data file (lib/changes.ts), updated by hand.
// See that file for the honest limit: this is NOT a live feed.
"use client";

import { useState } from "react";
import { CHANGE_ENTRIES, CHANGES_HOW_IT_WORKS, CHANGES_LAST_REVIEWED, type ChangeStatus } from "../lib/changes";
import { Disclaimer } from "./ui";

const STATUS_BADGE: Record<ChangeStatus, string> = {
  "In force": "bg-success",
  "Coming into force": "bg-warning text-dark",
  "Proposed — not law": "bg-secondary",
  "Reported — verify": "bg-info text-dark",
};

export default function ChangesTab() {
  const [category, setCategory] = useState<string>("all");
  const categories = Array.from(new Set(CHANGE_ENTRIES.map((c) => c.category)));
  const shown = CHANGE_ENTRIES.filter((c) => category === "all" || c.category === category).sort((a, b) =>
    b.date.localeCompare(a.date),
  );

  return (
    <div className="d-flex flex-column gap-4">
      <Disclaimer />

      <section className="card p-3">
        <h2 className="section-title h5">What&apos;s changed</h2>
        <p className="muted small mb-2">
          Legislation and court-rule changes this app tracks, newest first. Last reviewed{" "}
          <strong>{CHANGES_LAST_REVIEWED}</strong>.
        </p>
        <div className="alert alert-info mb-2" role="note">
          <strong>How this list works:</strong> {CHANGES_HOW_IT_WORKS}
        </div>
        <div className="d-flex flex-wrap gap-2 align-items-center">
          <span className="small muted">Filter:</span>
          <div className="btn-group btn-group-sm flex-wrap" role="group" aria-label="Filter changes by category">
            <button type="button" className={`btn ${category === "all" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setCategory("all")}>All</button>
            {categories.map((c) => (
              <button key={c} type="button" className={`btn ${category === c ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>
        </div>
      </section>

      <div className="d-flex flex-column gap-2">
        {shown.map((c) => (
          <article key={`${c.date}-${c.title}`} className="card p-3">
            <div className="d-flex flex-wrap gap-2 align-items-center">
              <strong>{c.date}</strong>
              <span className={`badge ${STATUS_BADGE[c.status]}`}>{c.status}</span>
              <span className="badge bg-secondary">{c.category}</span>
            </div>
            <h3 className="h6 mt-2 mb-1">{c.title}</h3>
            <p className="small mb-1">{c.what}</p>
            <p className="small muted mb-0">
              Source: <a href={c.source} target="_blank" rel="noreferrer">{c.sourceLabel}</a>
            </p>
          </article>
        ))}
        {shown.length === 0 && <p className="muted">No changes in this category yet.</p>}
      </div>

      <section className="card p-3">
        <h2 className="section-title h5">What would make this a live tracker?</h2>
        <p className="small mb-0">
          A real source would mean a scheduled check of Ontario.ca, e-Laws and Steps to Justice — or a court or
          government change feed — with new entries added automatically and dated. This app has none of that
          today: the list above is maintained by hand, and the daily automatic fact-check has no live source
          connected. Until a source is connected, treat this page as a dated snapshot, not a watch — and confirm
          anything that affects your case with the court or a lawyer.
        </p>
      </section>
    </div>
  );
}
