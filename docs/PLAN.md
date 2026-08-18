# BridgeReady plan

## Product

BridgeReady is a specialist-operated CDFI readiness triage and verification service. It converts a declined or counseled-out applicant's information into a borrower-controlled readiness record, routes structural cases to useful support, and verifies one narrowly scoped commitment.

It is not a lender, broker, credit-repair company, underwriting system, credit score, lender marketplace, or application-submit service. It will never promise approval, calculate approval odds, recommend a named lender, earn a contingent fee, or share a report without the borrower creating a revocable, time-limited share.

This plan reflects four adversarial Claude reviews. The deployed first release is deliberately synthetic-only.

## Customer and validation thesis

The first customer is a CDFI technical-assistance team, funded with a flat pilot/platform fee. The primary measured value is net specialist-minute reduction, not a claimed funding lift. Borrower-initiated re-apply handoffs are a secondary, directional metric. SBDCs/SCORE/advisors are borrower-directed support partners.

## Core roles

### Borrower

- granular consent and structural attestation
- packet that visibly separates attested and computed facts
- factual blocker ledger, with no composite score
- a plan with one primary verified or attested commitment
- expiring, revocable sharing controls

### Specialist

- exception-first queue, never borrower ranking
- review proposed route and commitment
- accept or override with reason
- human release gate and 30/60/90 decisions

### Partner

- cohort counts by route/stage
- named-borrower view only under an explicit, revocable grant

## Rule and data principles

Every finding must carry a fact, threshold, and counterfactual delta; otherwise rendering fails closed. Rules are deterministic, versioned, frozen for active cohorts, and describe blockers rather than decide credit. An LLM may only compose prose from approved computed facts and provenance; it may not create numbers.

The future production architecture is zoned: Vercel serves presentation/auth-gated reads only; a private worker plane performs sandboxed parsing and deterministic processing; the data plane enforces consent, tenant isolation, retention, immutable snapshots, and audit logs. No untrusted document content enters a privileged tool-calling context.

## Required gates before live data

G0 is mandatory before real ingestion work:

1. partner counsel confirms lawful document re-consent / third-party re-use;
2. CDFI CFO confirms a technical-assistance software license is payable;
3. historical relevant re-approval is at least 15% in twelve months;
4. at least 40% of sampled cases have potentially movable blockers.

G1 requires >=98% golden-corpus field accuracy, zero silent numeric failures, red-team success, provenance enforcement, consent middleware, human review, and audit trails.

The pilot continues only if it reduces specialist minutes and shows high specialist agreement with structural routing. A materially wrong released number, consent breach, share-token incident, or unhandled distress event halts it.

## First release

The Vercel app is a polished synthetic demo that shows:

- landing page and explicit safety boundary
- sample borrower readiness packet and blocker ledger
- synthetic route-out and one-commitment plan
- consent-aware, in-memory share controls
- specialist review/override and release gate
- partner cohort/consent view

It has no login, uploads, persistence, OCR, open banking, LLM, real user data, lender integration, notifications, or live partner access.

## Roadmap

1. Clear G0 with two CDFI design partners and retrospective shadow cases.
2. Build the secure pilot data/processing plane only after G0.
3. Pilot 40+ cases with 100% human release review and versioned evaluation.
4. Add open banking, notifications, formal governance, and procurement hardening only after outcome gates clear.

## References

- FTC Safeguards Rule: https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know
- CFPB small-business lending rule: https://www.consumerfinance.gov/1071-rule/
- SBA SBDC overview: https://www.sba.gov/local-assistance/resource-partners/small-business-development-centers-sbdc
