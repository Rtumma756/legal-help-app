// Costs tab: fee structures, court-fee table, loser-pays and Rule 49,
// indicative totals, and money-saving organisation tips.
"use client";

import { COSTS } from "../lib/data";
import { Disclaimer } from "./ui";

export default function CostsTab() {
  return (
    <div className="d-flex flex-column gap-4">
      <Disclaimer />
      <div className="alert alert-info mb-0">
        <strong>No official rate card exists.</strong> Ranges below are from law-firm published rates and guides
        in 2025–2026 and vary by seniority, firm and complexity. Treat them as <strong>ranges and estimates,
        HST extra</strong>, and get a written estimate from any lawyer you consult.
      </div>

      <section className="card p-3">
        <h2 className="section-title h5">What lawyers charge per hour</h2>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead><tr><th>Who</th><th>Range</th><th>Notes</th></tr></thead>
            <tbody>
              {COSTS.hourly.map((h) => (
                <tr key={h.label}><td><strong>{h.label}</strong></td><td>{h.range}</td><td>{h.note}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small muted mb-0">HST (13%) and disbursements are on top. Time is usually billed in 6-minute (0.1 hr) increments.</p>
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">Fee structures</h2>
        {COSTS.feeStructures.map((f) => (
          <div key={f.name} className="mb-3">
            <h3 className="h6 mb-1">{f.name}</h3>
            <p className="mb-0">{f.body}</p>
          </div>
        ))}
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">Court fees and disbursements</h2>
        <p className="muted small">
          Separate from lawyer fees. Court fees index to inflation from 1 Jan 2027 — re-check the current
          amounts on Ontario.ca before relying on them. You can request a fee waiver if you cannot afford court
          fees.
        </p>
        <div className="table-responsive">
          <table className="table table-hover">
            <thead><tr><th>Item</th><th>Fee</th><th>Notes</th></tr></thead>
            <tbody>
              {COSTS.courtFees.map((f) => (
                <tr key={f.item}><td><strong>{f.item}</strong></td><td>{f.fee}</td><td>{f.note}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">If you lose — adverse costs</h2>
        {COSTS.adverse.map((a) => (
          <div key={a.title} className="mb-3">
            <h3 className="h6 mb-1">{a.title}</h3>
            <p className="mb-0">{a.body}</p>
          </div>
        ))}
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">What a case can cost in total (indicative)</h2>
        <ul className="mb-0">
          {COSTS.totals.map((t) => (
            <li key={t.label}><strong>{t.label}:</strong> {t.body}</li>
          ))}
        </ul>
      </section>

      <section className="card p-3">
        <h2 className="section-title h5">How being organised saves you money</h2>
        <ul className="mb-0">
          {COSTS.savingTips.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
