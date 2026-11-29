// Free Help tab: the full Ontario directory of free and low-cost help,
// searchable, with verbatim links and phone numbers.
"use client";

import { useState } from "react";
import { FREE_HELP } from "../lib/data";
import { Disclaimer, SearchInput, ShortText } from "./ui";

export default function HelpTab() {
  const [query, setQuery] = useState("");
  const filtered = FREE_HELP.filter((h) =>
    `${h.name} ${h.what} ${h.who} ${h.contact}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="d-flex flex-column gap-4">
      <Disclaimer />
      <div className="alert alert-warning mb-0" role="alert">
        <strong>Legal Aid Ontario almost never pays for a general civil case.</strong> Its certificates are for
        criminal, family, immigration/refugee and domestic-violence matters.{" "}
        <details className="d-inline">
          <summary className="d-inline">Learn more</summary>
          <span>
            {" "}General civil litigation (contract, debt, property, personal injury) is very limited and not
            routinely covered by a certificate. The realistic free and low-cost routes for civil cases are below.
          </span>
        </details>
      </div>

      <div>
        <SearchInput value={query} onChange={setQuery} placeholder="Search help — e.g. free, hotline, clinic, JusticeNet…" label="Search free help" />
      </div>

      {filtered.length === 0 && <p className="muted">Nothing matches that search.</p>}

      <div className="row g-3">
        {filtered.map((h) => (
          <div key={h.name} className="col-12 col-md-6">
            <article className="card h-100 p-3">
              <h2 className="h6 mb-1">{h.name}</h2>
              <ShortText text={h.what} className="mb-2" />
              <p className="small mb-2"><strong>Contact:</strong> {h.contact}</p>
              <details className="lha-details mb-2">
                <summary>Who qualifies &amp; notes</summary>
                <div>
                  <p className="small mb-2"><strong>Who qualifies:</strong> {h.who}</p>
                  {h.caution && <p className="small mb-0 text-warning-emphasis"><strong>Note:</strong> {h.caution}</p>}
                </div>
              </details>
              <p className="mb-0">
                <a href={h.link} target="_blank" rel="noreferrer">{h.link}</a>
              </p>
            </article>
          </div>
        ))}
      </div>

      <details className="lha-details">
        <summary>Before you call anyone</summary>
        <ul className="mb-0">
          <li>Have the document in front of you — the date you received it matters more than the date on it.</li>
          <li>Write down your one-sentence version of what happened, and the outcome you want.</li>
          <li>Ask what the service can and cannot do for you (advice vs information vs representation) and whether there is a time limit on the call.</li>
          <li>If you are told to call somewhere else, ask for the name, number and hours — and write them down before you hang up.</li>
        </ul>
      </details>
    </div>
  );
}
