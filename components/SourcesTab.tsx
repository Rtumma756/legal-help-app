// Sources tab: the trustworthy sources the app links to, what could not be
// verified, and the facts date.
"use client";

import { FACTS_DATE, SOURCES } from "../lib/data";
import { Disclaimer } from "./ui";

const GAPS: string[] = [
  "CanLII full text not verified: direct CanLII fetches returned HTTP 403 on 28 Nov 2026. Case facts in this app rest on secondary summaries citing CanLII. Re-verify each citation on CanLII before relying on a case page.",
  "Legal Aid Ontario income thresholds are 2020 figures, still cited in 2026 — verify current thresholds before relying on them.",
  "The defamation 6-week notice rule for newspaper/broadcast libel was not verified against the statute in the research.",
  "Polito v. Tri-Bear Construction has no verified full CanLII citation — the source gave a truncated link.",
  "No verified landlord/tenant CanLII decision example was obtained — the app shows forum rules instead of an invented example.",
  "Law Help Ontario centre locations come from a 2014 guide — verify current locations and hours.",
  "Court fees index to inflation from 1 Jan 2027 — re-check current fees on Ontario.ca.",
  "No citable Ontario forum/Reddit dataset was found — the app does not present forum anecdotes as evidence.",
  "Proposed Civil Rules Review reforms (including a possible 3-year limitation period) are not law as of the sources read.",
];

export default function SourcesTab() {
  return (
    <div className="d-flex flex-column gap-4">
      <Disclaimer />
      <section className="card p-3">
        <h2 className="section-title h5">Where the facts come from</h2>
        <p className="muted">
          Every fact in this app was researched on <strong>{FACTS_DATE}</strong> from the sources below, preferring
          primary sources (Ontario courts, e-Laws, the Law Society of Ontario, CLEO, Steps to Justice, Legal Aid
          Ontario) over secondary summaries. Deadlines, limits and fees change — re-check them before relying on
          them.
        </p>
        <ul className="mb-0">
          {SOURCES.map((s) => (
            <li key={s.link} className="mb-2">
              <a href={s.link} target="_blank" rel="noreferrer"><strong>{s.name}</strong></a>
              {s.note && <span className="muted"> — {s.note}</span>}
            </li>
          ))}
        </ul>
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">What could not be verified — read this before relying on the app</h2>
        <ul className="mb-0">
          {GAPS.map((g) => (
            <li key={g} className="mb-2">{g}</li>
          ))}
        </ul>
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">About this app</h2>
        <p className="mb-0">
          This app gives general information, direction and organisation for people in Ontario facing civil
          (non-family, non-criminal) litigation. It is not legal advice, it is not a lawyer, and it creates no
          solicitor–client relationship. When a lawyer advises you, the app is meant to act like a guide that
          helps you follow that advice — tracking what they ask you to do, organising the documents they need,
          and keeping your deadlines in one place. All data you enter is stored only in your own browser.
        </p>
      </section>
    </div>
  );
}
