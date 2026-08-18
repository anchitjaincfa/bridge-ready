"use client";

import Link from "next/link";
import { useMemo, useState, type KeyboardEvent, type ReactNode } from "react";
import { chooseRoute, syntheticBlockers } from "@/lib/case-rules";
import { summarizeProvenance, syntheticFacts } from "@/lib/prototype-data";

type Mode = "Borrower" | "Specialist" | "Partner";
type View = "Overview" | "Packet" | "Ledger" | "Plan" | "Sharing";
type Tone = "green" | "blue" | "amber" | "red" | "slate";
type Decision = "pending" | "accepted" | "overridden";
type ReleaseCheck = { label: string; complete: boolean };

const views: View[] = ["Overview", "Packet", "Ledger", "Plan", "Sharing"];
const queue = [
  { id: "BR-204", name: "Northstar Studio", state: "Route review" },
  { id: "BR-211", name: "Harbor Works", state: "Packet confirmation" },
  { id: "BR-212", name: "Iris Market", state: "Consent update" },
] as const;

function Pill({ children, tone = "slate" }: { children: ReactNode; tone?: Tone }) {
  return <span className={"status status-" + tone}>{children}</span>;
}
function Card({ title, eyebrow, children }: { title: string; eyebrow?: string; children: ReactNode }) {
  return <section className="panel"><div className="panel-title"><div>{eyebrow ? <p className="eyebrow compact">{eyebrow}</p> : null}<h2>{title}</h2></div></div>{children}</section>;
}

export function PilotWorkbench() {
  const [mode, setMode] = useState<Mode>("Borrower");
  const [view, setView] = useState<View>("Overview");
  const [consent, setConsent] = useState(true);
  const [packetConfirmed, setPacketConfirmed] = useState(false);
  const [commitmentDone, setCommitmentDone] = useState(false);
  const [decision, setDecision] = useState<Decision>("pending");
  const [shareEnabled, setShareEnabled] = useState(true);
  const [selectedQueue, setSelectedQueue] = useState(0);
  const [released, setReleased] = useState(false);
  const [consentRecordVisible, setConsentRecordVisible] = useState(false);

  const provenance = useMemo(() => summarizeProvenance(syntheticFacts), []);
  const routeName = chooseRoute(syntheticBlockers);
  const shareActive = consent && shareEnabled;
  const releaseChecks = useMemo<ReleaseCheck[]>(() => [
    { label: "Scoped synthetic consent is active", complete: consent },
    { label: "Packet summary is confirmed", complete: packetConfirmed },
    { label: "Primary commitment is complete", complete: commitmentDone },
    { label: "Specialist route is confirmed", complete: decision !== "pending" },
  ], [consent, packetConfirmed, commitmentDone, decision]);
  const readyForRelease = releaseChecks.every((check) => check.complete);

  function toggleConsent() {
    setConsent((current) => {
      if (current) setShareEnabled(false);
      return !current;
    });
  }
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? views.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + views.length) % views.length;
    setView(views[next]);
    document.getElementById("borrower-tab-" + views[next])?.focus();
  }

  function borrowerPanel() {
    if (view === "Packet") return <div className="content-stack">
      <div className="notice notice-blue"><strong>Provenance stays explicit.</strong> Every sample fact shows its source category; this prototype never silently upgrades a label.</div>
      <Card title="Readiness packet" eyebrow="Synthetic BR-204"><div className="fact-table">{syntheticFacts.map((fact) => <div className="fact-row" key={fact.label}><div><strong>{fact.label}</strong><span>Fictional sample information</span></div><div className="fact-value">{fact.value}</div><span className={"origin origin-" + fact.tone}>{fact.origin}</span></div>)}</div></Card>
      <Card title="Prototype boundary" eyebrow="No data intake"><p className="body-copy">This packet does not accept files, contact an institution, or produce an outcome. It only makes a support conversation more legible.</p></Card>
    </div>;

    if (view === "Ledger") return <div className="content-stack">
      <Card title="Blocker ledger" eyebrow="Three factual blockers"><div className="ledger">{syntheticBlockers.map((blocker) => <article className="ledger-row" key={blocker.id}><div className="ledger-header"><div><h3>{blocker.title}</h3><p>{blocker.observation}</p></div><Pill tone={blocker.class === "structural" ? "amber" : "blue"}>{blocker.class === "structural" ? "Route-out candidate" : "Monitorable"}</Pill></div><div className="ledger-detail"><span><b>Threshold</b>{blocker.threshold}</span><span><b>Next action</b>{blocker.nextAction}</span></div></article>)}</div></Card>
      <div className="notice notice-amber">A blocker is a preparation task with evidence and ownership, not a judgment about a person or a future result.</div>
    </div>;

    if (view === "Plan") return <div className="content-stack">
      <Card title="Stabilize the cash-buffer practice" eyebrow="One primary commitment"><div className="commitment"><div><Pill tone="blue">Synthetic verified metric</Pill><h3>Keep a 30-day operating buffer for the next monitoring window.</h3><p>The sample shows one commitment only; other work remains visible in the ledger.</p></div><button type="button" className={"button " + (commitmentDone ? "button-soft" : "button-primary")} onClick={() => setCommitmentDone((current) => !current)}>{commitmentDone ? "Marked complete in demo" : "Complete sample step"}</button></div></Card>
      <Card title="Release preparation" eyebrow={(Number(packetConfirmed) + Number(commitmentDone)) + " of 2 borrower steps"}><div className="progress-track"><span style={{ width: (Number(packetConfirmed) + Number(commitmentDone)) * 50 + "%" }} /></div><div className="check-grid"><button type="button" className="check-item" onClick={() => setPacketConfirmed((current) => !current)}><span className={packetConfirmed ? "check-dot done" : "check-dot"}>{packetConfirmed ? "✓" : ""}</span><span><b>Confirm packet summary</b><small>Borrower attestation in this demonstration</small></span></button><div className="check-item"><span className={commitmentDone ? "check-dot done" : "check-dot"}>{commitmentDone ? "✓" : ""}</span><span><b>Complete primary commitment</b><small>Local synthetic state only</small></span></div></div></Card>
    </div>;

    if (view === "Sharing") return <div className="content-stack">
      {!consent ? <div className="notice notice-red">Sharing is paused because synthetic consent is inactive.</div> : null}
      <Card title="Consent and sharing" eyebrow="Borrower controlled"><div className="sharing-grid"><div className="sharing-box"><div className="row-between"><div><h3>Limited case consent</h3><p>Case summary, ledger status, and plan status only.</p></div><button type="button" className={consent ? "switch on" : "switch"} onClick={toggleConsent} aria-label="Toggle synthetic consent" aria-pressed={consent}><span /></button></div><ul className="scope-list"><li>✓ Case summary</li><li>✓ Blocker status</li><li>✓ Plan status</li></ul></div><div className="sharing-box"><h3>Sample share link</h3><p>Seven-day fictional link. It carries no data and has no recipient.</p><code>bridge-ready.demo/share/BR-204</code><div className="row-between"><Pill tone={shareActive ? "green" : "red"}>{shareActive ? "Active in demo" : "Revoked or paused"}</Pill><button type="button" className="text-button" disabled={!consent} onClick={() => setShareEnabled((current) => !current)}>{shareEnabled ? "Revoke sample link" : "Restore sample link"}</button></div></div></div></Card>
      <Card title="Sample activity" eyebrow="Illustrated state changes"><ol className="timeline"><li><b>Step 1</b><span>Consent is {consent ? "active" : "paused"} for the fictional case.</span></li><li><b>Step 2</b><span>The sample link is {shareActive ? "available" : "not available"} in this interface.</span></li><li><b>Step 3</b><span>No external account, document, recipient, or service was accessed.</span></li></ol></Card>
    </div>;

    return <div className="content-stack">
      <div className="notice notice-blue"><strong>Preparation experience.</strong> The pilot organizes a sample case and next actions. Nothing here makes, submits, or predicts a financial outcome.</div>
      <div className="metric-grid"><Card title="Packet" eyebrow={syntheticFacts.length + " facts"}><p className="body-copy">{provenance.attested} attested fact, {provenance.verified} verified reference, and {provenance.computed} computed facts remain visibly separate.</p></Card><Card title="Ledger" eyebrow={syntheticBlockers.length + " open"}><p className="body-copy">Every item is paired with evidence, threshold, and a next action.</p></Card><Card title="Consent" eyebrow={consent ? "Active" : "Paused"}><p className="body-copy">Synthetic consent can be paused, and the partner view responds immediately.</p></Card></div>
      <Card title="What happens next" eyebrow="Transparent sequence"><ol className="sequence">{["Borrower confirms the synthetic packet summary.","Borrower completes the single primary commitment.","A specialist accepts or overrides the support route.","A limited, consented sample packet becomes ready for demonstration."].map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol></Card>
    </div>;
  }

  function specialistPanel() {
    const selected = queue[selectedQueue];
    return <div className="specialist-layout"><Card title="Specialist queue" eyebrow="Exception-first"><div className="queue">{queue.map((item, index) => <button type="button" className={"queue-item " + (index === selectedQueue ? "selected" : "")} key={item.id} onClick={() => setSelectedQueue(index)} aria-pressed={index === selectedQueue}><span><b>{item.id}</b><small>{item.name} · synthetic</small></span><em>{item.state}</em></button>)}</div></Card><div className="content-stack">
      <Card title={routeName} eyebrow={"Selected " + selected.id}><div className="route-card"><div><Pill tone={decision === "accepted" ? "green" : decision === "overridden" ? "amber" : "blue"}>{decision === "pending" ? "Awaiting review" : decision === "accepted" ? "Accepted" : "Overridden"}</Pill><p>The route is proposed from visible sample facts. A specialist owns the decision and may document a different route.</p></div>{decision === "pending" ? <div className="button-row"><button type="button" className="button button-primary" onClick={() => setDecision("accepted")}>Accept route</button><button type="button" className="button button-secondary" onClick={() => setDecision("overridden")}>Override route</button></div> : <button type="button" className="text-button" onClick={() => setDecision("pending")}>Reset demo decision</button>}</div></Card>
      <Card title="Limited packet release" eyebrow="Human release gate"><div className="release-list">{releaseChecks.map((check) => <div key={check.label}><span>{check.label}</span><Pill tone={check.complete ? "green" : "amber"}>{check.complete ? "Complete" : "Outstanding"}</Pill></div>)}</div>{released ? <div className="notice notice-blue">Sample packet marked ready. This only changes the local demonstration; no packet was sent or made accessible.</div> : <button type="button" className={"button " + (readyForRelease ? "button-primary" : "button-disabled")} disabled={!readyForRelease} onClick={() => readyForRelease && setReleased(true)}>{readyForRelease ? "Mark sample packet ready" : "Complete the release conditions"}</button>}<p className="helper">“Ready” means prepared for the defined sample view only.</p></Card>
    </div></div>;
  }

  function partnerPanel() {
    return <div className="content-stack"><div className="notice notice-blue">Partner mode begins with fictional cohort counts. It does not compare, rank, or direct action for people.</div><div className="metric-grid">{[["24", "Active sample consents"], ["11", "Open primary commitments"], ["8", "Plan steps completed"]].map(([value, label]) => <Card key={label} title={value} eyebrow={label}><p className="body-copy">Aggregate synthetic count for interface demonstration.</p></Card>)}</div><Card title="Named sample case" eyebrow="Consent gate">{consent ? <div className="named-access"><div><Pill tone="green">Consent active</Pill><p><b>Northstar Studio · BR-204</b> is visible because fictional consent permits the case summary, ledger, and plan status.</p>{consentRecordVisible ? <div className="notice notice-blue">Illustrated scope: summary + ledger + plan status; no recipients, documents, or external access.</div> : null}</div><button type="button" className="text-button" onClick={() => setConsentRecordVisible((current) => !current)}>{consentRecordVisible ? "Hide sample consent record" : "View sample consent record"}</button></div> : <div className="notice notice-slate">Named-case access is unavailable while synthetic consent is paused. Aggregate sample counts remain visible.</div>}</Card></div>;
  }

  const announcement = mode + " workspace. Sample consent is " + (consent ? "active" : "paused") + ".";
  return <main className="workbench"><header className="workbench-header"><Link className="brand" href="/"><span className="brand-mark">B</span><span>BridgeReady</span></Link><nav className="mode-switch" aria-label="Pilot role">{(["Borrower", "Specialist", "Partner"] as Mode[]).map((item) => <button type="button" key={item} onClick={() => setMode(item)} className={mode === item ? "active" : ""} aria-pressed={mode === item}>{item}</button>)}</nav><Pill tone="green">Synthetic data only</Pill></header><div className="shell workbench-shell"><div className="pilot-banner">Synthetic demonstration only — do not enter personal, financial, or document information.</div><div className="case-bar"><div><p className="crumb">Pilot cases / BR-204</p><h1>Northstar Studio <span>· sample case</span></h1></div><div className="consent-chip"><span className="dot" /><div><small>Consent</small><b>{consent ? "Active, limited scope" : "Paused"}</b></div></div></div>{mode === "Borrower" ? <div className="borrower-layout"><aside className="sidebar" role="tablist" aria-label="Borrower workspace" aria-orientation="vertical"><p>Borrower workspace</p>{views.map((item, index) => <button type="button" role="tab" id={"borrower-tab-" + item} aria-selected={view === item} aria-controls="borrower-panel" tabIndex={view === item ? 0 : -1} className={view === item ? "active" : ""} key={item} onClick={() => setView(item)} onKeyDown={(event) => navigate(event, index)}>{item}<span>›</span></button>)}<div className="sidebar-note">The pilot never accepts uploads or identity information.</div></aside><section role="tabpanel" id="borrower-panel" aria-labelledby={"borrower-tab-" + view}>{borrowerPanel()}</section></div> : mode === "Specialist" ? specialistPanel() : partnerPanel()}<p className="sr-only" aria-live="polite">{announcement}</p><footer className="workbench-footer">● Sample-only data · ◌ No external case action · ◐ Human review remains visible</footer></div></main>;
}
