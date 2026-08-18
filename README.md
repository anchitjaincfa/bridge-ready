# BridgeReady

> A synthetic-data, presentation-only prototype for specialist-operated readiness casework.

## What is here

BridgeReady demonstrates a high-trust borrower, specialist, and partner experience:

- an evidence-aware case packet that separates attested and computed facts;
- a factual blocker ledger, with no composite ranking;
- one primary commitment and visible progress;
- human route confirmation and a limited release gate;
- scoped, revocable sample sharing and partner access.

Every person, value, case state, and activity in the deployment is generated. The app has no supported workflow for entering, uploading, transmitting, or storing real information.

## Product boundary

This prototype does not make, submit, or predict financial outcomes. It has no authentication, upload, database, account connection, OCR, model call, background job, partner integration, or runtime secret.

Any future live-data system requires the G0 validation gates in [the product plan](docs/PLAN.md) and a separate private processing/data plane. Original documents and extracted text must not flow through this Vercel presentation app.

## Verification

GitHub Actions remotely runs linting, type checks, synthetic-data boundary checks, tests, and the production build.

```sh
npm install --ignore-scripts
npm run verify
```

## Documentation

- [Product plan and validation gates](docs/PLAN.md)
- [Security and deployment posture](docs/SECURITY.md)
- [Claude planning-review record](docs/reviews/plan-debate.md)
