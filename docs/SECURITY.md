# Security and deployment posture

## Prototype boundary

The shipped application is a stateless, synthetic-only presentation prototype. Do not add private information, uploads, credentials, document-like samples, third-party scripts, storage, processing SDKs, or runtime calls without a reviewed release-boundary change.

## GitHub

Keep the repository private. Protect `main` with pull requests and required CI when account settings permit. Do not place credentials, documents, personal examples, or records in commits, issues, pull requests, logs, or screenshots. Use private security advisories for vulnerability reports.

## Vercel

The Vercel deployment is sourced from this private repository and contains generated fixtures only. It has no runtime secrets. A future processing service must be separate from this presentation project and must not move original documents or extracted text through this deployment.

## Claude review protocol

For every material implementation and deployment step, give Claude the requirement, release boundary, diff, checks, and preview. Resolve Critical and High findings before promotion and record accepted risks in the review record.
