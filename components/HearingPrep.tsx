// Hearing preparation — how the day runs, what to bring, questions to ask
// your lawyer, and a per-case practice checklist with notes.
// Direction and organisation only — NEVER legal advice. Everything factual
// below comes from the deep-research report dated 28 Nov 2026.
"use client";

import { useState } from "react";
import { FIRST_MEETING, MISTAKES } from "../lib/data";
import type { Matter } from "../lib/types";
import { Disclaimer, ShortText } from "./ui";

const HOW_THE_DAY_RUNS: Array<{ title: string; body: string }> = [
  {
    title: "Superior Court trial",
    body: "Trial is by judge alone unless a jury is requested (Jury Notice, Form 47A). Juries are rare in civil cases and unavailable for some claims. Parties call witnesses (Summons to Witness, Form 53A) and enter documents as exhibits. Judgment may be given immediately or reserved — the judge may take time to decide.",
  },
  {
    title: "Pre-trial conference (Rule 50)",
    body: "All parties must attend before trial. It discusses settlement, simplification of the issues and trial length. Schedule it within 180 days of set-down. The pre-trial judge cannot preside at trial unless all parties consent.",
  },
  {
    title: "Small Claims settlement conference",
    body: "A settlement conference is mandatory before trial in Small Claims Court. Serve your documents and a List of Proposed Witnesses (Form 13A) at least 14 days before it. Non-attendance or coming unprepared can lead to costs, striking a defence, or dismissal.",
  },
  {
    title: "Small Claims trial",
    body: "Small Claims Court generally awards money or the return of property only. A costs award for legal representation generally cannot exceed 15% of the amount claimed (Courts of Justice Act, s. 29), unless the court penalises unreasonable conduct. On a $50,000 claim that is $7,500.",
  },
  {
    title: "Mediation (Rule 24.1)",
    body: "Most civil actions in Toronto, Ottawa and Windsor (Essex) must attend mediation, generally within 180 days after the first defence is filed. Elsewhere in Ontario there is no compulsory mediation rule, but judges expect a genuine settlement attempt. The mediator does not decide anything; everything said is confidential and without prejudice.",
  },
];

const AVOID_AT_HEARING = MISTAKES.filter((m) =>
  [
    "Going to trial without a real evidence plan",
    "Ignoring or under-preparing for the settlement conference",
    "Treating the courtroom as a venue for the whole story",
    "Underestimating the cost of losing",
  ].includes(m.title),
);

export default function HearingPrep({
  matters,
  updateMatters,
  toast,
}: {
  matters: Matter[];
  updateMatters: (updater: (prev: Matter[]) => Matter[]) => void;
  toast: (t: string) => void;
}) {
  const [selectedId, setSelectedId] = useState<string>(matters[0]?.id ?? "");
  const matter = matters.find((m) => m.id === selectedId) ?? matters[0] ?? null;
  const checked = matter?.hearingPrep?.checked ?? [];
  const notes = matter?.hearingPrep?.notes ?? "";

  function patchPrep(patch: (p: { checked: string[]; notes: string }) => { checked: string[]; notes: string }) {
    if (!matter) return;
    updateMatters((prev) =>
      prev.map((m) =>
        m.id === matter.id
          ? { ...m, hearingPrep: patch(m.hearingPrep ?? { checked: [], notes: "" }) }
          : m,
      ),
    );
  }

  function toggleItem(item: string) {
    patchPrep((p) => ({
      ...p,
      checked: p.checked.includes(item) ? p.checked.filter((x) => x !== item) : [...p.checked, item],
    }));
  }

  return (
    <div className="d-flex flex-column gap-4">
      <Disclaimer />

      <section className="card p-3">
        <h2 className="section-title h5">How the day runs</h2>
        <p className="muted small">
          What happens at each kind of hearing, in plain terms. This is general information about the process —
          not advice about your case, and not a substitute for what your lawyer tells you to expect.
        </p>
        <div className="d-flex flex-column gap-2">
          {HOW_THE_DAY_RUNS.map((h) => (
            <div key={h.title} className="card p-3">
              <h3 className="h6 mb-1">{h.title}</h3>
              <ShortText text={h.body} className="small mb-0" />
            </div>
          ))}
        </div>
        <p className="small muted mt-3 mb-0">
          This view does not cover courtroom procedure in detail — the order of proceedings, how to address the
          court, or similar. Ask your lawyer, or check the Ontario Courts self-help guides on the Sources tab.
        </p>
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">What to bring</h2>
        <p className="muted small">
          The first-consultation bring-list from lawyer guides — the same list appears in your lawyer-ready
          brief in My Case. Tick items off for the case below and the ticks are saved in this browser.
        </p>
        {matter ? (
          <>
            <div className="d-flex flex-wrap gap-2 align-items-center mb-2">
              <span className="small muted">Preparing for:</span>
              <select
                className="form-select w-auto"
                aria-label="Select case to prepare"
                value={matter.id}
                onChange={(e) => setSelectedId(e.target.value)}
              >
                {matters.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
              <span className="badge bg-primary ms-1">
                {checked.length} of {FIRST_MEETING.bringList.length} ready
              </span>
            </div>
            <ul className="list-group">
              {FIRST_MEETING.bringList.map((b) => (
                <li key={b} className="list-group-item d-flex gap-2 align-items-start">
                  <input
                    type="checkbox"
                    className="form-check-input mt-1"
                    checked={checked.includes(b)}
                    aria-label={`Ready: ${b.slice(0, 60)}`}
                    onChange={() => toggleItem(b)}
                  />
                  <span className={`small flex-grow-1 ${checked.includes(b) ? "text-decoration-line-through muted" : ""}`}>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <label className="form-label" htmlFor="hp-notes">Practice notes — what you want to say, in your own words, in order</label>
              <textarea
                id="hp-notes"
                className="form-control"
                rows={4}
                value={notes}
                onChange={(e) => patchPrep((p) => ({ ...p, notes: e.target.value }))}
                placeholder="e.g. Start with the contract date, then the missed payment, then the email where they admitted the delay. Keep it to the facts that prove the claim."
              />
              <div className="form-text">
                Saved in this browser, on this case. Judges decide on the legal issues and admissible evidence —
                keep notes to the facts that prove your point, not the whole story.
              </div>
            </div>
          </>
        ) : (
          <div>
            <p className="muted mb-2">No case yet — the checklist and practice notes live on a case.</p>
            <ul className="mb-0">
              {FIRST_MEETING.bringList.map((b) => (
                <li key={b} className="small">{b}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">Questions to ask your lawyer before the hearing</h2>
        <p className="muted small">
          From lawyer guides. Add the ones that matter to your questions list in My Case — the brief carries
          them to the meeting.
        </p>
        <ul className="mb-0">
          {FIRST_MEETING.questions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        {matter && (
          <div className="d-flex flex-wrap gap-1 mt-2">
            {FIRST_MEETING.questions.slice(0, 6).map((q) => (
              <button
                key={q}
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={() => {
                  if (!matter.questions.includes(q)) {
                    updateMatters((prev) =>
                      prev.map((m) => (m.id === matter.id ? { ...m, questions: [...m.questions, q] } : m)),
                    );
                    toast("Question added to your case.");
                  }
                }}
              >
                + {q}
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">Mistakes to avoid at the hearing</h2>
        <div className="d-flex flex-column gap-2">
          {AVOID_AT_HEARING.map((m) => (
            <div key={m.title}>
              <strong className="small">{m.title}</strong>
              <ShortText text={m.body} className="small muted mb-0" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
