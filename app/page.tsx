// Legal Help App — landing page (front door).
// Direction and organisation only — never legal advice, never a promise
// of a lawyer's review. The app itself lives at /app, one click away.
// W6 landing pattern (TEMPLATES.md) + Saasbright/AppDrop rhythm:
// sticky nav, hero + CTA, proof figures, 3 steps, feature cards,
// free note, closing CTA, minimal footer. Short words, visuals first.
import { Disclaimer } from "../components/ui";

const FEATURES: Array<{ icon: string; title: string; line: string }> = [
  { icon: "◷", title: "Deadline calculator", line: "20 / 40 / 60-day tracks, holidays counted. Know your date." },
  { icon: "▤", title: "My Case workspace", line: "Timeline, documents, tasks and costs — all in one place." },
  { icon: "✎", title: "Court Forms picker", line: "20 verified forms, picked by your situation and stage." },
  { icon: "⚖", title: "Hearing Prep", line: "What the day looks like, what to bring, what to practise." },
  { icon: "$", title: "Costs, explained", line: "Fees, loser-pays and Rule 49 — in plain words." },
  { icon: "✆", title: "Free Help directory", line: "Pro Bono Ontario, clinics, Legal Aid — links and numbers." },
];

const STEPS: Array<{ n: string; title: string; line: string }> = [
  { n: "1", title: "Find your deadline", line: "Enter when you were served. Get your defence date." },
  { n: "2", title: "Organise your case", line: "Build your timeline, star your key documents, log costs." },
  { n: "3", title: "Get ready", line: "A lawyer-ready brief, a hearing checklist, free help contacts." },
];

export default function Landing() {
  return (
    <div className="lha-landing">
      {/* Sticky nav: logo, links, one CTA. */}
      <header className="lha-landing-nav sticky-top">
        <div className="container d-flex align-items-center gap-3 py-2">
          <a href="/" className="lha-landing-brand text-decoration-none">⚖ Legal Help App <span className="badge bg-warning text-dark align-middle">Beta</span></a>
          <nav className="d-none d-md-flex gap-3 ms-2" aria-label="Landing page sections">
            <a href="#how">How it works</a>
            <a href="#features">What you get</a>
            <a href="#free">Free</a>
          </nav>
          <a href="/app" className="btn btn-primary btn-sm ms-auto">Open the app →</a>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="container pb-5">
        {/* Hero: one line on what it does + the CTA. */}
        <section className="hero landing-entrance p-4 p-md-5 mt-3 text-center" aria-label="About this app">
          <p className="mb-2 small fw-bold text-uppercase" style={{ letterSpacing: "0.08em" }}>Ontario · Civil litigation · Beta</p>
          <h1 className="display-6 mb-3">You don&rsquo;t need to know the law.<br />You need to know what to do next.</h1>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: "34rem" }}>
            Direction and organisation for people facing a civil case in Ontario — deadlines, documents, costs and free help, in one place.
          </p>
          <div className="d-flex flex-column flex-sm-row gap-2 justify-content-center">
            <a href="/app" className="btn btn-light btn-lg fw-bold">Open the app →</a>
            <a href="#how" className="btn btn-outline-light btn-lg">How it works</a>
          </div>
          <p className="mt-3 mb-0 small">Free — no account, no sign-in.</p>
        </section>

        <div className="landing-entrance mt-3" style={{ animationDelay: "0.08s" }}>
          <Disclaimer />
        </div>

        {/* Proof: figures from the app's own researched facts (28 Nov 2026). */}
        <section className="landing-entrance mt-4" style={{ animationDelay: "0.14s" }} aria-label="Key figures">
          <div className="row g-2 text-center">
            <div className="col-6 col-md-3"><div className="card h-100 p-3"><div className="fs-4 fw-bold">$50,000</div><div className="small muted">Small Claims limit since 1 Oct 2025</div></div></div>
            <div className="col-6 col-md-3"><div className="card h-100 p-3"><div className="fs-4 fw-bold">20 days</div><div className="small muted">To file a defence, if served in Ontario</div></div></div>
            <div className="col-6 col-md-3"><div className="card h-100 p-3"><div className="fs-4 fw-bold">9 stages</div><div className="small muted">From first filing to appeal — one road</div></div></div>
            <div className="col-6 col-md-3"><div className="card h-100 p-3"><div className="fs-4 fw-bold">1-855-255-7256</div><div className="small muted">Pro Bono Ontario free hotline</div></div></div>
          </div>
          <p className="small muted text-center mt-2 mb-0">Facts researched 28 Nov 2026 — re-check deadlines, limits and fees before relying on them.</p>
        </section>

        {/* How it works — 3 steps. */}
        <section id="how" className="landing-entrance mt-5" style={{ animationDelay: "0.2s" }} aria-label="How it works">
          <h2 className="section-title h3 text-center mb-1">How it works</h2>
          <p className="text-center muted mb-4">Three steps. No law degree needed.</p>
          <div className="row g-3">
            {STEPS.map((s) => (
              <div key={s.n} className="col-12 col-md-4">
                <div className="card h-100 p-4 text-center">
                  <div className="landing-step-num mx-auto mb-2" aria-hidden="true">{s.n}</div>
                  <h3 className="h5">{s.title}</h3>
                  <p className="mb-0 muted">{s.line}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features — short cards, visuals over paragraphs. */}
        <section id="features" className="landing-entrance mt-5" style={{ animationDelay: "0.26s" }} aria-label="What you get">
          <h2 className="section-title h3 text-center mb-1">What you get</h2>
          <p className="text-center muted mb-4">Everything in the app, at a glance.</p>
          <div className="row g-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="col-6 col-md-4">
                <div className="card h-100 p-3">
                  <div className="fs-3 mb-1" aria-hidden="true">{f.icon}</div>
                  <h3 className="h6 mb-1">{f.title}</h3>
                  <p className="small muted mb-0">{f.line}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Free note. */}
        <section id="free" className="landing-entrance mt-5" style={{ animationDelay: "0.32s" }} aria-label="Free">
          <div className="card p-4 text-center">
            <h2 className="h4 mb-2">Free. No paywall, no account.</h2>
            <p className="mb-0 muted mx-auto" style={{ maxWidth: "32rem" }}>
              No sign-in, no billing, no trial. Your case data stays in your browser — nothing is uploaded anywhere.
            </p>
          </div>
        </section>

        {/* Closing CTA. */}
        <section className="landing-entrance hero p-4 p-md-5 mt-4 text-center" style={{ animationDelay: "0.38s" }} aria-label="Get started">
          <h2 className="h3 mb-2">Served with a claim? Start with your deadline.</h2>
          <p className="mb-4">One tap opens the app. Your date is the first thing it works out.</p>
          <a href="/app" className="btn btn-light btn-lg fw-bold">Open the app →</a>
        </section>
      </main>

      <footer className="border-top py-3 small muted">
        <div className="container">
          <strong>Not legal advice.</strong> General information only — direction and organisation, not a lawyer.
          This app does not create a solicitor–client relationship, and no lawyer has reviewed it.
          Facts researched 28 Nov 2026. If you have been served, act quickly — in Ontario you generally have 20 days to file a defence.
        </div>
      </footer>
    </div>
  );
}
