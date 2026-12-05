// Costs tab: fee structures, court-fee table, loser-pays and Rule 49,
// indicative totals, and money-saving organisation tips.
// UI pass: the six sections are one step at a time (swipeable carousel);
// the hourly-rates step gets a bar chart drawn from the app's own ranges.
"use client";

import { useState } from "react";
import { COSTS } from "../lib/data";
import { Disclaimer, ShortText, StepCarousel } from "./ui";

function parseRange(range: string): [number, number] | null {
  const m = range.match(/\$([\d,]+)\s*[–-]\s*\$([\d,]+)/);
  if (!m) return null;
  return [Number(m[1].replace(/,/g, "")), Number(m[2].replace(/,/g, ""))];
}

/** Horizontal range bars for the hourly rates that carry a $min–$max range.
 * HTML/CSS, not SVG: an SVG drawn in a 340-unit viewBox and stretched to
 * full card width rendered its labels ~3x too large on desktop and the bars
 * out of step with their labels. HTML keeps text at normal CSS sizes at
 * every width; every position and axis tick is computed from the same
 * parsed ranges, so the chart and the table below always agree. */
function HourlyChart() {
  const rows = COSTS.hourly
    .map((h) => ({ label: h.label, range: h.range, range2: parseRange(h.range) }))
    .filter((h) => h.range2 !== null) as Array<{ label: string; range: string; range2: [number, number] }>;
  if (rows.length === 0) return null;
  const max = Math.max(...rows.map((r) => r.range2[1]));
  const mid = max / 2;
  return (
    <figure className="mb-3">
      <div className="lha-rate-chart" role="img" aria-label={`Hourly rate ranges chart: ${rows.map((r) => `${r.label} ${r.range}`).join("; ")}`}>
        {rows.map((r) => {
          const left = (r.range2[0] / max) * 100;
          const width = Math.max(((r.range2[1] - r.range2[0]) / max) * 100, 2);
          return (
            <div key={r.label} className="lha-rate-row">
              <div className="lha-rate-label">
                <span>{r.label}</span> — <strong>{r.range}</strong>
              </div>
              <div className="lha-rate-track">
                <span className="lha-rate-grid" style={{ left: "0%" }} aria-hidden="true" />
                <span className="lha-rate-grid" style={{ left: "50%" }} aria-hidden="true" />
                <span className="lha-rate-grid" style={{ left: "100%" }} aria-hidden="true" />
                <span className="lha-rate-bar" style={{ left: `${left}%`, width: `${width}%` }} aria-hidden="true" />
              </div>
            </div>
          );
        })}
        <div className="lha-rate-axis" aria-hidden="true">
          <span>$0</span>
          <span>${Math.round(mid)}</span>
          <span>${max}</span>
        </div>
      </div>
      <figcaption className="small muted">Hourly ranges from the table below. The HST row is a percentage, not an hourly range, so it is not charted.</figcaption>
    </figure>
  );
}

const STEPS = [
  { id: "hourly", title: "What lawyers charge per hour" },
  { id: "structures", title: "Fee structures" },
  { id: "court", title: "Court fees and disbursements" },
  { id: "adverse", title: "If you lose — adverse costs" },
  { id: "totals", title: "What a case can cost in total (indicative)" },
  { id: "saving", title: "How being organised saves you money" },
] as const;

export default function CostsTab() {
  const [stepIdx, setStepIdx] = useState(0);
  const step = STEPS[stepIdx];

  return (
    <div className="d-flex flex-column gap-4">
      <Disclaimer />
      <div className="alert alert-info mb-0">
        <strong>No official rate card exists.</strong> Ranges below are estimates, HST extra — get a written
        estimate from any lawyer you consult.{" "}
        <details className="d-inline">
          <summary className="d-inline">Learn more</summary>
          <span>
            {" "}Ranges are from law-firm published rates and guides in 2025–2026 and vary by seniority, firm
            and complexity.
          </span>
        </details>
      </div>

      <section className="card p-3">
        <h2 className="section-title h5">{step.title}</h2>
        <StepCarousel label="Costs explainer" count={STEPS.length} index={stepIdx} onChange={setStepIdx}>
          {step.id === "hourly" && (
            <div>
              <HourlyChart />
              <div className="table-responsive">
                <table className="table table-hover table-stack-sm">
                  <thead><tr><th>Who</th><th>Range</th><th>Notes</th></tr></thead>
                  <tbody>
                    {COSTS.hourly.map((h) => (
                      <tr key={h.label}><td data-label="Who"><strong>{h.label}</strong></td><td data-label="Range">{h.range}</td><td data-label="Notes">{h.note}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="small muted mb-0">HST (13%) and disbursements are on top. Time is usually billed in 6-minute (0.1 hr) increments.</p>
            </div>
          )}

          {step.id === "structures" && (
            <div>
              {COSTS.feeStructures.map((f) => (
                <div key={f.name} className="mb-3">
                  <h3 className="h6 mb-1">{f.name}</h3>
                  <ShortText text={f.body} className="mb-0" />
                </div>
              ))}
            </div>
          )}

          {step.id === "court" && (
            <div>
              <p className="muted small">
                Separate from lawyer fees. Court fees index to inflation from 1 Jan 2027 — re-check the current
                amounts on Ontario.ca. You can request a fee waiver if you cannot afford court fees.
              </p>
              <div className="table-responsive">
                <table className="table table-hover table-stack-sm">
                  <thead><tr><th>Item</th><th>Fee</th><th>Notes</th></tr></thead>
                  <tbody>
                    {COSTS.courtFees.map((f) => (
                      <tr key={f.item}><td data-label="Item"><strong>{f.item}</strong></td><td data-label="Fee">{f.fee}</td><td data-label="Notes">{f.note}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {step.id === "adverse" && (
            <div>
              {COSTS.adverse.map((a) => (
                <div key={a.title} className="mb-3">
                  <h3 className="h6 mb-1">{a.title}</h3>
                  <ShortText text={a.body} className="mb-0" />
                </div>
              ))}
            </div>
          )}

          {step.id === "totals" && (
            <ul className="mb-0">
              {COSTS.totals.map((t) => (
                <li key={t.label}><strong>{t.label}:</strong> {t.body}</li>
              ))}
            </ul>
          )}

          {step.id === "saving" && (
            <ul className="mb-0">
              {COSTS.savingTips.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          )}
        </StepCarousel>
      </section>
    </div>
  );
}
