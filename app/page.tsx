import Link from "next/link";

const principles = [
  ["Provenance first", "Borrower-attested facts and computed facts remain visibly distinct."],
  ["Human casework", "A specialist owns every route decision and records any override."],
  ["Consent as control", "Sharing stays scoped, reviewable, time-bounded, and revocable."],
];

export default function HomePage() {
  return (
    <main>
      <header className="shell topbar">
        <Link className="brand" href="/">
          <span className="brand-mark">B</span>
          <span>BridgeReady</span>
          <span className="pilot-pill">Pilot</span>
        </Link>
        <span className="quiet-label">Synthetic demonstration · no sign-in or upload</span>
      </header>

      <section className="shell hero">
        <div className="hero-copy">
          <p className="eyebrow">Readiness casework, made legible</p>
          <h1>A clear path from “what is missing?” to the next responsible step.</h1>
          <p className="lede">
            BridgeReady gives CDFI specialists and borrowers a common, evidence-aware
            readiness record. It is a preparation experience, not a financial outcome
            engine.
          </p>
          <div className="hero-actions">
            <Link href="/pilot" className="button button-primary">
              Explore the synthetic pilot <span aria-hidden>→</span>
            </Link>
            <span className="micro-copy">All people, values, and activity shown are fictional.</span>
          </div>
        </div>

        <aside className="hero-card">
          <div className="card-head">
            <div>
              <p className="eyebrow compact">Sample case</p>
              <strong>Northstar Studio · BR-204</strong>
            </div>
            <span className="status status-green">Consent active</span>
          </div>
          <div className="flow-list">
            {[
              ["01", "Packet", "Attested and computed facts separated"],
              ["02", "Ledger", "Evidence, threshold, and next action"],
              ["03", "Plan", "One primary commitment"],
              ["04", "Share", "Scoped and revocable in this demo"],
            ].map(([number, title, detail]) => (
              <div className="flow-row" key={title}>
                <span>{number}</span>
                <p><b>{title}</b><small>{detail}</small></p>
              </div>
            ))}
          </div>
          <p className="safe-callout">
            This prototype has no data collection, storage, third-party calls, or
            external case access.
          </p>
        </aside>
      </section>

      <section className="section-band">
        <div className="shell">
          <p className="eyebrow">Product commitments</p>
          <div className="principles">
            {principles.map(([title, detail], index) => (
              <article className="principle" key={title}>
                <span className="principle-number">0{index + 1}</span>
                <h2>{title}</h2>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="shell footer">
        <span className="dot" /> BridgeReady G0 · presentation-only synthetic prototype
      </footer>
    </main>
  );
}
