import Link from "next/link";

const principles = [
  ["Evidence stays named", "Borrower attestation, verified context, and computed observations are never blended together."],
  ["People own decisions", "A specialist can accept, override, or pause a route. The interface never decides an outcome."],
  ["Consent is visible", "Sharing is deliberately narrow, reviewable, and revocable throughout the sample case."],
];

export default function HomePage() {
  return (
    <main className="landing">
      <header className="shell topbar">
        <Link className="brand" href="/">
          <span className="brand-mark">B</span>
          <span>BridgeReady</span>
        </Link>
        <nav className="site-nav" aria-label="Primary navigation">
          <span>Readiness casework</span>
          <span>Specialist-led</span>
          <Link href="/pilot">Open the pilot <span aria-hidden>→</span></Link>
        </nav>
      </header>

      <section className="shell hero">
        <div className="hero-copy">
          <p className="eyebrow">BridgeReady / G0</p>
          <h1>Make the next responsible step unmistakably clear.</h1>
          <p className="lede">
            A considered workspace for borrowers and CDFI specialists to frame
            evidence, surface blockers, and prepare for a better support conversation.
          </p>
          <div className="hero-actions">
            <Link href="/pilot" className="button button-primary">
              Enter the synthetic pilot <span aria-hidden>→</span>
            </Link>
            <span className="micro-copy">Fictional people, values, and activity only.</span>
          </div>
        </div>

        <aside className="hero-card">
          <div className="case-card-topline">
            <p>Readiness record</p>
            <span>BR-204</span>
          </div>
          <h2>Northstar Studio</h2>
          <p className="hero-card-deck">A sample case structured for a human review.</p>
          <div className="flow-list">
            {[
              ["01", "Record", "Sources stay explicit"],
              ["02", "Ledger", "Blockers get an owner"],
              ["03", "Plan", "One commitment at a time"],
              ["04", "Share", "Consent sets the boundary"],
            ].map(([number, title, detail]) => (
              <div className="flow-row" key={title}>
                <span>{number}</span>
                <p><b>{title}</b><small>{detail}</small></p>
              </div>
            ))}
          </div>
          <p className="safe-callout">Presentation prototype. No sign-in, uploads, storage, external access, or outcome determination.</p>
        </aside>
      </section>

      <section className="landing-statement">
        <div className="shell">
          <p className="eyebrow">A better operating principle</p>
          <p>When a case needs more work, clarity should arrive before automation.</p>
        </div>
      </section>

      <section className="section-band">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">Product commitments</p>
            <p>Designed for careful preparation—not applications, matching, or financial decisions.</p>
          </div>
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
        <span className="dot" /> BridgeReady · synthetic presentation prototype
      </footer>
    </main>
  );
}
