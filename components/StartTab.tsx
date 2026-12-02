// Start tab: stage picker, defence-deadline calculator, suing / not-sure paths,
// and the problems people themselves report.
// UI pass: one-line hero + Get started; one stage and one problem at a time
// (swipeable carousel); long explanations collapsed behind "Learn more".
"use client";

import { useMemo, useState } from "react";
import { LIMITATIONS, PROBLEMS } from "../lib/data";
import { STAGES } from "../lib/stages";
import { computeDeadline, DEFENCE_TRACKS, formatDate, daysBetween, todayISO } from "../lib/deadlines";
import type { Matter, StageId } from "../lib/types";
import { newMatter } from "../lib/types";
import { useCalculator } from "../lib/store";
import { Disclaimer, ShortText, StageIcon, StageRoadmap, StepCarousel } from "./ui";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function shortDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** Deadline timeline diagram: served → +N days → defence due. Built from the calculator's own values.
 * The right-hand labels are centred at x=324 in a 368-wide viewBox, leaving
 * ~40px of room to the edge — the previous 340-wide viewBox centred them at
 * x=308, so "Defence due" / the date ran past the edge and the final
 * character was clipped by the SVG viewport. `overflow: visible` is a
 * belt-and-braces guard so a wide glyph can never be cut off again. */
function DeadlineTimeline({ servedDate, baseDays, deadline }: { servedDate: string; baseDays: number; deadline: string }) {
  return (
    <svg
      viewBox="0 0 368 86"
      className="w-100 mt-3"
      role="img"
      aria-label={`Timeline: served ${shortDate(servedDate)}, defence due ${shortDate(deadline)} — ${baseDays} days later`}
      style={{ maxWidth: 480, overflow: "visible" }}
      data-testid="deadline-timeline"
    >
      <line x1="32" y1="30" x2="324" y2="30" stroke="var(--lha-primary)" strokeWidth="2" />
      <circle cx="32" cy="30" r="8" fill="var(--lha-primary)" />
      <circle cx="324" cy="30" r="8" fill="var(--lha-warn)" stroke="var(--lha-warn)" />
      <text x="178" y="18" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--lha-text)">
        {baseDays} days
      </text>
      <text x="32" y="52" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--lha-text)">Served</text>
      <text x="32" y="68" textAnchor="middle" fontSize="12" fill="var(--lha-muted)">{shortDate(servedDate)}</text>
      <text x="324" y="52" textAnchor="middle" fontSize="12" fontWeight="600" fill="var(--lha-text)">Defence due</text>
      <text x="324" y="68" textAnchor="middle" fontSize="12" fill="var(--lha-muted)">{shortDate(deadline)}</text>
    </svg>
  );
}

export default function StartTab({
  appStage,
  setAppStage,
  onCreateMatter,
  toast,
  onGoToForms,
}: {
  appStage: StageId;
  setAppStage: (s: StageId) => void;
  onCreateMatter: (m: Matter) => void;
  toast: (t: string) => void;
  onGoToForms: (s: StageId) => void;
}) {
  // Calculator inputs persist in localStorage (see lib/store useCalculator)
  // so they survive tab switches and reloads, like case data.
  const [calc, setCalc] = useCalculator();
  const servedDate = calc.servedDate;
  const trackKey = calc.trackKey;
  const intentToDefend = calc.intentToDefend;
  const matterName = calc.matterName;
  const [path, setPath] = useState<"served" | "suing" | "notsure" | "">("served");
  const [problemIdx, setProblemIdx] = useState(0);

  const track = DEFENCE_TRACKS.find((t) => t.key === trackKey) ?? DEFENCE_TRACKS[0];
  const baseDays = track.days + (intentToDefend && track.key !== "sc-20" ? 10 : 0);
  const deadline = useMemo(
    () => (servedDate ? computeDeadline(servedDate, baseDays) : ""),
    [servedDate, baseDays],
  );
  const daysLeft = deadline ? daysBetween(todayISO(), deadline) : NaN;

  const stageIdx = Math.max(0, STAGES.findIndex((s) => s.id === appStage));
  const stage = STAGES[stageIdx] ?? STAGES[1];
  const problem = PROBLEMS[problemIdx] ?? PROBLEMS[0];

  function getStarted() {
    setPath("served");
    document.getElementById("calc-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => document.getElementById("served-date")?.focus({ preventScroll: true }), 400);
  }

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
      {/* Mobile-only photo band: the same courthouse photo, on the first
          screen above the hero. Visible only on phones in light mode
          (see .lha-photo-band in globals.css); no text sits on it. */}
      <div
        className="lha-photo-band"
        role="img"
        aria-label="A person carrying a folder walks up the stone steps toward a columned courthouse entrance."
      />
      <div className="hero p-4 text-center">
        <h1 className="h3 mb-2">Ontario civil litigation, one step at a time.</h1>
        <p className="mb-3">Direction and organisation for your case — not a lawyer, not legal advice.</p>
        <button type="button" className="btn btn-light btn-lg" id="get-started-btn" onClick={getStarted}>
          Get started
        </button>
      </div>

      <Disclaimer />

      {/* What happened? */}
      <section className="card p-3" id="calc-section">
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
            <div className="muted small mb-1">
              In Superior Court and Small Claims Court you generally have <strong>20 days</strong> from the date
              you were served to file a defence (Rule 18.01 / Form 9A).{" "}
              <details className="d-inline">
                <summary className="d-inline">Learn more</summary>
                <span>
                  {" "}The clock starts on the date of service, not the date on the claim. Missing it can mean
                  being noted in default, being treated as if you admitted the claim, and a default judgment
                  enforceable against wages, bank accounts and property.
                </span>
              </details>
            </div>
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
                <DeadlineTimeline servedDate={servedDate} baseDays={baseDays} deadline={deadline} />
                <span className="small d-block mt-2">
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
            <div className="muted small">
              You generally have <strong>2 years from discovery</strong> of the claim to start a proceeding
              (Limitations Act, 2002), with a 15-year ultimate limit.{" "}
              <details className="d-inline">
                <summary className="d-inline">Learn more</summary>
                <span>
                  {" "}Some claims have much shorter notice periods. Once a limitation period expires, the claim
                  is generally lost for good, regardless of its merits. Get advice before the clock runs out —
                  and preserve your documents now.
                </span>
              </details>
            </div>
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
              <li><strong>Don&apos;t ignore it.</strong> Doing nothing can lead to a default judgment.</li>
              <li><strong>Get a free 30-minute conversation.</strong> Pro Bono Ontario hotline 1-855-255-7256 (civil matters) or the Law Society Referral Service at findlegalhelp.ca.</li>
              <li><strong>Pick your stage below</strong> and work the checklist — it will shape everything the app shows you.</li>
            </ol>
          </div>
        )}
      </section>

      {/* Stage picker — one stage at a time */}
      <section className="card p-3">
        <h2 className="section-title h5">What stage are you in?</h2>
        <p className="muted small">
          The app shapes the process road, checklists and deadlines around your stage. You can change it any time.
        </p>
        <StageRoadmap current={stageIdx} total={STAGES.length} onSelect={(i) => setAppStage(STAGES[i].id)} />
        <StepCarousel label="Stage picker" count={STAGES.length} index={stageIdx} onChange={(i) => setAppStage(STAGES[i].id)}>
          <div
            className="card stage-card selected p-3"
            role="button"
            tabIndex={0}
            aria-pressed="true"
            aria-label={`${stage.title} — selected stage`}
            onClick={() => setAppStage(stage.id)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setAppStage(stage.id); } }}
          >
            <StageIcon stageId={stage.id} label={`${stage.title} icon`} />
            <h3 className="h6 mb-1">{stage.title}</h3>
            <p className="small muted mb-0">{stage.short}</p>
          </div>
        </StepCarousel>

        <div className="mt-3">
          <h3 className="h6">{stage.title} — what to do now</h3>
          <ol className="mb-2">
            {stage.whatToDoNow.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ol>
          <ShortText text={stage.intro} limit={200} className="small muted mb-0" />
          <p className="small mt-2 mb-0">
            <strong>Court forms for this stage:</strong>{" "}
            {stage.forms.length > 0 ? (
              <>
                {stage.forms.join(", ")} —{" "}
                <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={() => onGoToForms(stage.id)}>
                  open the form guide →
                </button>
              </>
            ) : (
              <>
                none verified in the research for this stage —{" "}
                <button type="button" className="btn btn-link btn-sm p-0 align-baseline" onClick={() => onGoToForms(stage.id)}>
                  see the full form list →
                </button>
              </>
            )}
          </p>
          {stage.deadlines.length > 0 && (
            <details className="lha-details mt-2">
              <summary>Deadlines at this stage</summary>
              <ul className="small mb-0">
                {stage.deadlines.map((d, i) => (
                  <li key={i}><strong>{d.title}:</strong> {d.body}</li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </section>

      {/* Problems people report — one at a time */}
      <section className="card p-3">
        <h2 className="section-title h5">What people in your position actually face</h2>
        <p className="muted small">In their own words, from surveys of self-represented litigants.</p>
        <StepCarousel label="Problems people report" count={PROBLEMS.length} index={problemIdx} onChange={setProblemIdx}>
          <div className="card p-3">
            <p className="mb-1"><strong>&ldquo;{problem.quote}&rdquo;</strong></p>
            <ShortText text={problem.evidence} className="small muted mb-0" />
            <p className="small muted mb-0">Source: {problem.source}</p>
          </div>
        </StepCarousel>
      </section>
    </div>
  );
}
