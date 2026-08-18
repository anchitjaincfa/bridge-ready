"use client";

import { useMemo, useState } from "react";
import { chooseRoute, syntheticBlockers } from "@/lib/case-rules";

type Mode = "Borrower" | "Specialist" | "Partner";
type BorrowerView = "Overview" | "Packet" | "Ledger" | "Plan" | "Sharing";

const facts = [
  ["Operating start", "April 2025", "Borrower attested", "origin-attested"],
  ["Business cadence", "Monthly deposits vary", "Computed from synthetic activity", "origin-computed"],
  ["Support record", "Specialist note attached", "Verified synthetic reference", "origin-verified"],
  ["Case timeline", "April 2025 → current", "Computed from the sample facts", "origin-computed"],
];

function Pill({ children, tone = "slate" }: { children: React.ReactNode; tone?: string }) {
  return <span className={"status status-" + tone}>{children}</span>;
}

function Card({ eyebrow, title, children }: { eyebrow?: string; title: string; children: React.ReactNode }) {
  return (
    <section className="panel">
      <div className="panel-title">
        <div>
          {eyebrow ? <p className="eyebrow compact">{eyebrow}</p> : null}
          <h2>{title}</h2>
        </div>
      </div>
      {children}
    </section>
  );
}

export function PilotWorkbench() {
  const [mode, setMode] = useState<Mode>("Borrower");
  const [view, setView] = useState<BorrowerView>("Overview");
  const [consent, setConsent] = useState(true);
  const [packetConfirmed, setPacketConfirmed] = useState(false);
  const [commitmentDone, setCommitmentDone] = useState(false);
  const [route, setRoute] = useState<"pending" | "accepted" | "overridden">("pending");
  const [shareActive, setShareActive] = useState(true);

  const routeName = chooseRoute(syntheticBlockers);
  const readyForRelease = consent && packetConfirmed && commitmentDone && route !== "pending";
  const progress = Number(packetConfirmed) + Number(commitmentDone);

  const releaseChecks = useMemo(
    () => [
      ["Scoped synthetic consent is active", consent],
      ["Packet summary confirmed", packetConfirmed],
      ["Primary commitment completed", commitmentDone],
      ["Specialist route confirmed", route !== "pending"],
    ],
    [consent, packetConfirmed, commitmentDone, route],
  );

  const borrowerContent = () => {
    if (view === "Packet") {
      return (
        <div className="content-stack">
          <div className="notice notice-blue">
            <strong>Provenance is explicit.</strong> A fact’s source category is shown
            beside it; labels are never silently upgraded in this sample.
          </div>
          <Card eyebrow="Synthetic BR-204" title="Readiness packet">
            <div className="fact-table">
              {facts.map(([label, value, origin, className]) => (
                <div className="fact-row" key={label}>
                  <div><strong>{label}</strong><span>Fictional sample information</span></div>
                  <div className="fact-value">{value}</div>
                  <span className={"origin " + className}>{origin}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card eyebrow="Prototype boundary" title="What this packet does not do">
            <p className="body-copy">
              It does not collect files, contact an institution, or produce an outcome.
              It simply makes the support conversation more legible.
            </p>
          </Card>
        </div>
      );
    }

    if (view === "Ledger") {
      return (
        <div className="content-stack">
          <Card eyebrow="Three factual blockers" title="Blocker ledger">
            <div className="ledger">
              {syntheticBlockers.map((blocker) => (
                <article className="ledger-row" key={blocker.id}>
                  <div className="ledger-header">
                    <div>
                      <h3>{blocker.title}</h3>
                      <p>{blocker.observation}</p>
                    </div>
                    <Pill tone={blocker.class === "structural" ? "amber" : "blue"}>
                      {blocker.class === "structural" ? "Route-out candidate" : "Monitorable"}
                    </Pill>
                  </div>
                  <div className="ledger-detail">
                    <span><b>Threshold</b>{blocker.threshold}</span>
                    <span><b>Next action</b>{blocker.nextAction}</span>
                  </div>
                </article>
              ))}
            </div>
          </Card>
          <div className="notice notice-amber">
            A blocker is a preparation task with evidence and ownership. It is not a
            judgment about a person or a future result.
          </div>
        </div>
      );
    }

    if (view === "Plan") {
      return (
        <div className="content-stack">
          <Card eyebrow="One primary commitment" title="Stabilize the cash buffer practice">
            <div className="commitment">
              <div>
                <Pill tone="blue">Synthetic verified metric</Pill>
                <h3>Keep a 30-day operating buffer for the next monitoring window.</h3>
                <p>
                  The sample shows one commitment only. Other tasks remain visible in
                  the ledger instead of competing for attention.
                </p>
              </div>
              <button className={"button " + (commitmentDone ? "button-soft" : "button-primary")} onClick={() => setCommitmentDone((value) => !value)}>
                {commitmentDone ? "Marked complete in demo" : "Complete sample step"}
              </button>
            </div>
          </Card>
          <Card eyebrow={progress + " of 2 borrower steps"} title="Release preparation">
            <div className="progress-track"><span style={{ width: (progress * 50) + "%" }} /></div>
            <div className="check-grid">
              <button className="check-item" onClick={() => setPacketConfirmed((value) => !value)}>
                <span className={packetConfirmed ? "check-dot done" : "check-dot"}>{packetConfirmed ? "✓" : ""}</span>
                <span><b>Confirm packet summary</b><small>Borrower attestation in this demo</small></span>
              </button>
              <div className="check-item">
                <span className={commitmentDone ? "check-dot done" : "check-dot"}>{commitmentDone ? "✓" : ""}</span>
                <span><b>Complete primary commitment</b><small>Simulated local state</small></span>
              </div>
            </div>
          </Card>
        </div>
      );
    }

    if (view === "Sharing") {
      return (
        <div className="content-stack">
          {!consent ? <div className="notice notice-red">Sharing is paused because sample consent is inactive.</div> : null}
          <Card eyebrow="Borrower controlled" title="Consent and sharing">
            <div className="sharing-grid">
              <div className="sharing-box">
                <div className="row-between">
                  <div><h3>Limited case consent</h3><p>Case summary, ledger status, and plan status only.</p></div>
                  <button className={consent ? "switch on" : "switch"} onClick={() => setConsent((value) => !value)} aria-label="Toggle sample consent" aria-pressed={consent}><span /></button>
                </div>
                <ul className="scope-list"><li>✓ Case summary</li><li>✓ Blocker status</li><li>✓ Plan status</li></ul>
              </div>
              <div className="sharing-box">
                <h3>Sample share link</h3>
                <p>Seven-day fictional link. It carries no data and has no recipient.</p>
                <code>bridge-ready.demo/share/BR-204</code>
                <div className="row-between">
                  <Pill tone={shareActive && consent ? "green" : "red"}>{shareActive && consent ? "Active in demo" : "Revoked / paused"}</Pill>
                  <button className="text-button" onClick={() => setShareActive((value) => !value)}>
                    {shareActive ? "Revoke sample link" : "Restore sample link"}
                  </button>
                </div>
              </div>
            </div>
          </Card>
          <Card eyebrow="Visible history" title="Sample activity">
            <ol className="timeline">
              <li><b>09:18</b><span>Limited synthetic-case consent was enabled.</span></li>
              <li><b>10:07</b><span>Case entered specialist route review.</span></li>
              <li><b>10:22</b><span>No external account, document, or recipient was accessed.</span></li>
            </ol>
          </Card>
        </div>
      );
    }

    return (
      <div className="content-stack">
        <div className="notice notice-blue">
          <strong>Preparation experience.</strong> The pilot organizes a sample case
          and next actions. Nothing here makes, submits, or predicts a financial outcome.
        </div>
        <div className="metric-grid">
          <Card eyebrow="4 facts" title="Packet">
            <p className="body-copy">Two attested facts, one verified reference, and one computed timeline are kept separate.</p>
          </Card>
          <Card eyebrow="3 open" title="Ledger">
            <p className="body-copy">Every item is paired with evidence, threshold, and a concrete next action.</p>
          </Card>
          <Card eyebrow={consent ? "Active" : "Paused"} title="Consent">
            <p className="body-copy">Sample consent can be paused, and the partner view reacts immediately.</p>
          </Card>
        </div>
        <Card eyebrow="Transparent sequence" title="What happens next">
          <ol className="sequence">
            {[
              "Borrower confirms the synthetic packet summary.",
              "Borrower completes the single primary commitment.",
              "A specialist accepts or overrides the support route.",
              "A limited, consented sample packet becomes ready for demonstration.",
            ].map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}
          </ol>
        </Card>
      </div>
    );
  };

  const specialistContent = () => (
    <div className="specialist-layout">
      <Card eyebrow="Exception-first" title="Specialist queue">
        <div className="queue">
          {[["BR-204", "Northstar Studio · selected", "Route review"], ["BR-211", "Harbor Works · synthetic", "Packet confirmation"], ["BR-212", "Iris Market · synthetic", "Consent update"]].map(([id, name, state], index) => (
            <button className={"queue-item " + (index === 0 ? "selected" : "")} key={id}>
              <span><b>{id}</b><small>{name}</small></span><em>{state}</em>
            </button>
          ))}
        </div>
      </Card>
      <div className="content-stack">
        <Card eyebrow="Human route decision" title={routeName}>
          <div className="route-card">
            <div><Pill tone={route === "accepted" ? "green" : route === "overridden" ? "amber" : "blue"}>{route === "pending" ? "Awaiting review" : route === "accepted" ? "Accepted" : "Overridden"}</Pill>
            <p>The route is proposed from the visible sample facts. A specialist owns the actual decision and may document a different route.</p></div>
            {route === "pending" ? <div className="button-row"><button className="button button-primary" onClick={() => setRoute("accepted")}>Accept route</button><button className="button button-secondary" onClick={() => setRoute("overridden")}>Override route</button></div> : <button className="text-button" onClick={() => setRoute("pending")}>Reset demo decision</button>}
          </div>
        </Card>
        <Card eyebrow="Human release gate" title="Limited packet release">
          <div className="release-list">
            {releaseChecks.map(([label, complete]) => <div key={label}><span>{label}</span><Pill tone={complete ? "green" : "amber"}>{complete ? "Complete" : "Outstanding"}</Pill></div>)}
          </div>
          <button className={"button " + (readyForRelease ? "button-primary" : "button-disabled")} disabled={!readyForRelease}>
            {readyForRelease ? "Sample packet ready" : "Complete the release conditions"}
          </button>
          <p className="helper">“Ready” here means prepared for the defined sample view only.</p>
        </Card>
      </div>
    </div>
  );

  const partnerContent = () => (
    <div className="content-stack">
      <div className="notice notice-blue">Partner mode begins with fictional cohort counts. It does not compare, rank, or direct action for people.</div>
      <div className="metric-grid">
        {[["24", "Active sample consents"], ["11", "Open primary commitments"], ["8", "Plan steps completed"]].map(([value, label]) => <Card key={label} eyebrow={label} title={value}><p className="body-copy">Aggregate synthetic count for interface demonstration.</p></Card>)}
      </div>
      <Card eyebrow="Consent gate" title="Named sample case">
        {consent ? <div className="named-access"><div><Pill tone="green">Consent active</Pill><p><b>Northstar Studio · BR-204</b> is visible in this limited sample because current fictional consent permits the case summary, ledger, and plan status.</p></div><button className="text-button">View sample consent record →</button></div> : <div className="notice notice-slate">Named-case access is unavailable while sample consent is paused. Aggregate sample counts remain visible.</div>}
      </Card>
    </div>
  );

  return (
    <main className="workbench">
      <header className="workbench-header">
        <a className="brand" href="/"><span className="brand-mark">B</span><span>BridgeReady</span></a>
        <div className="mode-switch">
          {(["Borrower", "Specialist", "Partner"] as Mode[]).map((item) => <button key={item} onClick={() => setMode(item)} className={mode === item ? "active" : ""} aria-pressed={mode === item}>{item}</button>)}
        </div>
        <Pill tone="green">Synthetic data only</Pill>
      </header>
      <div className="shell workbench-shell">
        <div className="pilot-banner" role="status">Synthetic demonstration only — do not enter personal, financial, or document information.</div><div className="case-bar">
          <div><p className="crumb">Pilot cases / BR-204</p><h1>Northstar Studio <span>· sample case</span></h1></div>
          <div className="consent-chip"><span className="dot" /><div><small>Consent</small><b>{consent ? "Active, limited scope" : "Paused"}</b></div></div>
        </div>
        {mode === "Borrower" ? <div className="borrower-layout"><aside className="sidebar"><p>Borrower workspace</p>{(["Overview", "Packet", "Ledger", "Plan", "Sharing"] as BorrowerView[]).map((item) => <button className={view === item ? "active" : ""} key={item} onClick={() => setView(item)}>{item}<span>›</span></button>)}<div className="sidebar-note">The pilot never accepts uploads or identity information.</div></aside><section>{borrowerContent()}</section></div> : mode === "Specialist" ? specialistContent() : partnerContent()}
        <p className="sr-only" aria-live="polite">Current workspace: {mode}. Sample consent is {consent ? "active" : "paused"}.</p><footer className="workbench-footer">● Sample-only data · ◌ No external case action · ◐ Human review remains visible</footer>
      </div>
    </main>
  );
}
