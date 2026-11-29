// Start tab: stage picker, defence-deadline calculator, suing / not-sure paths,
// and the problems people themselves report.
"use client";

import { useMemo, useState } from "react";
import { LIMITATIONS, PROBLEMS } from "../lib/data";
import { STAGES } from "../lib/stages";
import { computeDeadline, DEFENCE_TRACKS, formatDate, daysBetween, todayISO } from "../lib/deadlines";
import type { Matter, StageId } from "../lib/types";
import { newMatter } from "../lib/types";
import { useCalculator } from "../lib/store";
import { Disclaimer } from "./ui";

export default function StartTab({
  appStage,
  setAppStage,
  onCreateMatter,
  toast,
}: {
  appStage: StageId;
  setAppStage: (s: StageId) => void;
  onCreateMatter: (m: Matter) => void;
  toast: (t: string) => void;
}) {
  // Calculator inputs persist in localStorage (see lib/store useCalculator)
  // so they survive tab switches and reloads, like case data.
  const [calc, setCalc] = useCalculator();
  const servedDate = calc.servedDate;
  const trackKey = calc.trackKey;
  const intentToDefend = calc.intentToDefend;
  const matterName = calc.matterName;
  const [path, setPath] = useState<"served" | "suing" | "notsure" | "">("served");

  const track = DEFENCE_TRACKS.find((t) => t.key === trackKey) ?? DEFENCE_TRACKS[0];
  const baseDays = track.days + (intentToDefend && track.key !== "sc-20" ? 10 : 0);
  const deadline = useMemo(
    () => (servedDate ? computeDeadline(servedDate, baseDays) : ""),
    [servedDate, baseDays],
  );
  const daysLeft = deadline ? daysBetween(todayISO(), deadline) : NaN;

  const stage = STAGES.find((s) => s.id === appStage) ?? STAGES[1];

  function createMatterFromCalculator() {
    if (!deadline) {
      toast("Enter the date you were served first.");
      return;
    }
    const m = newMatter({
      name: matterName.trim() || "My case",
      stage: "served",
      servedDate,
      deadlines: [
        {
          id: `d-${Date.now()}`,
          title: `File Statement of Defence — ${track.label}`,
          date: deadline,
          done: false,
          note: intentToDefend
            ? "Includes the +10 days from a Notice of Intent to Defend (Form 18B), served and filed within the original period."
            : "Rule 18.01. If this day is a weekend or court holiday, the deadline moves to the next day that is not a holiday.",
        },
      ],
      tasks: [
        { id: `t-${Date.now()}-1`, title: "Read the Statement of Claim carefully — what exactly is being claimed?", due: "", owner: "you", done: false, stage: "served" },
        { id: `t-${Date.now()}-2`, title: "Get advice quickly — Pro Bono Ontario hotline (1-855-255-7256) or Law Society Referral (findlegalhelp.ca)", due: "", owner: "you", done: false, stage: "served" },
        { id: `t-${Date.now()}-3`, title: "Gather the 5–10 key documents and start a one-page chronology", due: "", owner: "you", done: false, stage: "served" },
      ],
    });
    onCreateMatter(m);
    toast(`Case created — defence deadline ${formatDate(deadline)}. Find it in My Case.`);
  }

  return (
    <div className="d-flex flex-column gap-4">
      <div className="hero p-4">
        <h1 className="h3 mb-2">You don&apos;t need to know the law. You need to know what to do next.</h1>
        <p className="mb-0">
          This app gives direction and organisation for people in Ontario facing civil litigation — it is not a
          lawyer and it is not legal advice. Pick your stage, work the checklist, and take an organised file to
          your lawyer.
        </p>
      </div>

      <Disclaimer />

      {/* What happened? */}
      <section className="card p-3">
        <h2 className="section-title h5">What happened?</h2>
        <div className="btn-group flex-wrap" role="group" aria-label="What happened">
          <button type="button" className={`btn ${path === "served" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setPath("served")}>
            I was served / sued
          </button>
          <button type="button" className={`btn ${path === "suing" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setPath("suing")}>
            I&apos;m thinking of suing
          </button>
          <button type="button" className={`btn ${path === "notsure" ? "btn-primary" : "btn-outline-primary"}`} onClick={() => setPath("notsure")}>
            I&apos;m not sure
          </button>
        </div>

        {path === "served" && (
          <div className="mt-3">
            <h3 className="h6">Your defence deadline — the single most important date</h3>
            <p className="muted small">
              In Superior Court a defendant served in Ontario has <strong>20 days</strong> to deliver a Statement
              of Defence (Rule 18.01); in Small Claims Court also 20 days (Form 9A). The clock starts on the{" "}
              <strong>date of service</strong>, not the date on the claim. Missing it can mean being noted in
              default, being treated as if you admitted the claim, and a default judgment enforceable against
              wages, bank accounts and property.
            </p>
            <div className="row g-3">
              <div className="col-md-4">
                <label htmlFor="served-date" className="form-label">Date you were served</label>
                <input id="served-date" type="date" className="form-control" value={servedDate} onChange={(e) => setCalc({ servedDate: e.target.value })} />
              </div>
              <div className="col-md-4">
                <label htmlFor="track" className="form-label">Where were you served?</label>
                <select id="track" className="form-select" value={trackKey} onChange={(e) => setCalc({ trackKey: e.target.value })}>
                  {DEFENCE_TRACKS.map((t) => (
                    <option key={t.key} value={t.key}>{t.label}</option>
                  ))}
                </select>
                <div className="form-text">{track.detail}</div>
              </div>
              <div className="col-md-4 d-flex align-items-end">
                <div className="form-check">
                  <input
                    id="intent"
                    type="checkbox"
                    className="form-check-input"
                    checked={intentToDefend}
                    disabled={track.key === "sc-20"}
                    onChange={(e) => setCalc({ intentToDefend: e.target.checked })}
                  />
                  <label className="form-check-label" htmlFor="intent">
                    I will file a Notice of Intent to Defend (Form 18B) — +10 days
                  </label>
                  <div className="form-text">Serve and file it within the original period (Rule 18.02). Not available for the Small Claims track.</div>
                </div>
              </div>
            </div>
            {deadline && (
              <div className="alert alert-warning mt-3" role="alert">
                <strong>Your defence is due {formatDate(deadline)}</strong>
                {!Number.isNaN(daysLeft) && (
                  <span> — {daysLeft < 0 ? `${Math.abs(daysLeft)} days ago` : daysLeft === 0 ? "today" : `${daysLeft} days from today`}</span>
                )}
                <br />
                <span className="small">
                  Counted under Rule 3.01: the day of service is excluded, the last day is included, and if the
                  last day is a weekend or court holiday the deadline moves to the next day that is not a holiday.
                  This calculator is a guide — confirm the date with the court or a lawyer.
                </span>
              </div>
            )}
            <div className="row g-3 mt-1">
              <div className="col-md-6">
                <label htmlFor="matter-name" className="form-label">Name this case (optional)</label>
                <input id="matter-name" className="form-control" placeholder="e.g. Contractor dispute — Smith" value={matterName} onChange={(e) => setCalc({ matterName: e.target.value })} />
              </div>
              <div className="col-md-6 d-flex align-items-end">
                <button type="button" className="btn btn-primary" onClick={createMatterFromCalculator} disabled={!deadline}>
                  Start My Case with this deadline
                </button>
              </div>
            </div>
          </div>
        )}

        {path === "suing" && (
          <div className="mt-3">
            <h3 className="h6">Before you start anything — the limitation clock</h3>
            <p className="muted small">
              You generally have <strong>2 years from discovery</strong> of the claim to start a proceeding
              (Limitations Act, 2002), with a 15-year ultimate limit. Some claims have much shorter notice
              periods. Once a limitation period expires, the claim is generally lost for good, regardless of its
              merits. Get advice before the clock runs out — and preserve your documents now.
            </p>
            <ul className="mb-0">
              {LIMITATIONS.map((l) => (
                <li key={l.title}><strong>{l.title}:</strong> {l.body}</li>
              ))}
            </ul>
          </div>
        )}

        {path === "notsure" && (
          <div className="mt-3">
            <h3 className="h6">Not sure where you stand? Start here</h3>
            <ol className="mb-0">
              <li><strong>Find the document.</strong> A letter, email, or court papers? The date on it and the date you received it matter — deadlines run from service, not from when the document was written.</li>
              <li><strong>Don&apos;t ignore it.</strong> Panic or avoidance ("shove it in a drawer") turns a manageable problem into an expensive one. Doing nothing can lead to a default judgment.</li>
              <li><strong>Get a free 30-minute conversation.</strong> Pro Bono Ontario hotline 1-855-255-7256 (civil matters) or the Law Society Referral Service at findlegalhelp.ca — both are free and can tell you what kind of help you need.</li>
              <li><strong>Pick your stage below</strong> and work the checklist — it will shape everything the app shows you.</li>
            </ol>
          </div>
        )}
      </section>

      {/* Stage picker */}
      <section className="card p-3">
        <h2 className="section-title h5">What stage are you in?</h2>
        <p className="muted small">
          The app shapes the process road, the checklists, the deadlines and the &quot;what to do now&quot; list
          around your stage. You can change it any time from My Case. Stages are a guide, not a legal
          determination of where your case legally sits.
        </p>
        <div className="row g-3">
          {STAGES.map((s) => (
            <div key={s.id} className="col-12 col-sm-6 col-lg-4">
              <div
                className={`card stage-card p-3 ${appStage === s.id ? "selected" : ""}`}
                role="button"
                tabIndex={0}
                aria-pressed={appStage === s.id}
                onClick={() => setAppStage(s.id)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setAppStage(s.id); } }}
              >
                <h3 className="h6 mb-1">{s.title}</h3>
                <p className="small muted mb-0">{s.short}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3">
          <h3 className="h6">{stage.title} — what to do now</h3>
          <ol className="mb-2">
            {stage.whatToDoNow.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ol>
          <p className="small muted mb-0">{stage.intro}</p>
          {stage.deadlines.length > 0 && (
            <div className="mt-2">
              <strong className="small">Deadlines at this stage:</strong>
              <ul className="small mb-0">
                {stage.deadlines.map((d, i) => (
                  <li key={i}><strong>{d.title}:</strong> {d.body}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Problems people report */}
      <section className="card p-3">
        <h2 className="section-title h5">What people in your position actually face</h2>
        <p className="muted small">
          From surveys and studies of self-represented litigants — in their own terms, with sample sizes and dates
          shown honestly. This app was built around these problems: cost, confusion about first steps, document
          chaos, and finding help.
        </p>
        <div className="row g-3">
          {PROBLEMS.map((p, i) => (
            <div key={i} className="col-12 col-md-6">
              <div className="card h-100 p-3">
                <p className="mb-1"><strong>&ldquo;{p.quote}&rdquo;</strong></p>
                <p className="small muted mb-0">{p.evidence}</p>
                <p className="small muted mb-0">Source: {p.source}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
