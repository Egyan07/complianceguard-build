# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: the person at a 10–200 person software company who owns the audit — usually a CTO,
co-founder, head of engineering, or the first security/IT hire. They are six to twelve weeks out
from a SOC 2 Type I or Type II observation window, or from an ISO 27001 certification audit. They
have no compliance team, no dedicated GRC tool budget, and a spreadsheet of controls someone
forwarded them.

Secondary: the security engineer or IT admin at a larger company running an air-gapped or
regulated environment, where sending endpoint data to a vendor cloud is not permitted.

Tertiary: the external auditor, who receives the exported evidence pack and needs to see which
control each item maps to, who collected it, when, and whether it was tampered with.

## Product Purpose

Collect compliance evidence directly from Windows, macOS and Linux endpoints, score it against
control frameworks, and name the gaps. It exists because the expensive, slow part of an audit is
not the auditor — it is proving what the machines in your fleet are actually configured to do.
Success is a founder walking into the audit with a complete, signed evidence pack they assembled
in an afternoon, and an auditor who can trace every line back to a real host.

## Positioning

The evidence comes from the endpoint itself, not from cloud, SaaS, identity or MDM integrations.
That means it works offline and air-gapped, it needs no agent-side cloud account, and the raw
evidence never leaves the customer's network until they export it. A cloud-first compliance
platform cannot copy this without abandoning the integration model its product is built on.

It also refuses the category's central claim: ComplianceGuard never tells you that you are
compliant. It reports what it can prove, what it found missing, and what no scan can settle. The
compliance opinion belongs to the auditor.

## Operating Context

- A single scan pass runs on a host and produces hashed, timestamped evidence items.
- Evidence is scored per control and per framework, with a coverage percentage and a gap list.
- Manual evidence upload exists for controls no scan can settle (policy documents, signed
  reviews, training records).
- The Pro and Enterprise tiers add a dashboard, PDF evidence reports mapped control by control,
  remediation scripts, a per-framework heatmap and coverage trend, and manual evaluation history.
- Enterprise adds an HMAC-SHA256 hash-chained, tamper-evident audit log, RBAC (admin and auditor
  roles), custom PDF branding, NDJSON export, and an air-gapped Docker bundle with zero telemetry.
- Pricing is flat, billed annually: Free $0 (1 machine, all 43 SOC 2 criteria), Pro $149/month
  self-hosted or $229 managed (10 machines, 10 users, five frameworks), Enterprise $599
  self-hosted or $999 managed (unlimited).
- Source is available under BSL 1.1. The desktop app installs from GitHub Releases.
- Current release 4.3.2. Five frameworks: SOC 2 (43 criteria), ISO 27001:2022 (93 controls),
  HIPAA (47), GDPR (38), NIST CSF 2.0 (98 of 106 subcategories).

## Capabilities and Constraints

- Do not claim certification, compliance, or guaranteed audit outcomes.
- Do not invent customers, logos, testimonials, analysts, benchmark numbers, or partner
  integrations; none exist to show.
- Real numbers that may be stated: 43 SOC 2 criteria, 93 ISO 27001 controls, 47 HIPAA controls,
  38 GDPR articles, 98 of 106 NIST CSF 2.0 subcategories, 1,369 automated tests, version 4.3.2,
  BSL 1.1 licence, Windows/macOS/Linux, free tier, no account required.
- The download link is the GitHub "latest release" page, not a gated form.
- Competitor comparison may only use publicly available information about Vanta and Drata as of
  2026, stated as such.
- Enterprise is positioned for regulated and air-gapped buyers; telemetry is excluded there.

## Brand Commitments

- Name: ComplianceGuard. Voice: plain, precise, unexcited, evidence-first. Short declarative
  sentences. No hype adjectives, no "journey", "grind", "hustle", "game changer".
- The product's honesty about gaps and about not being a compliance opinion is a brand asset, not
  a limitation to paper over.
- The desktop application uses an azure accent; the site should not feel like a different company.

## Evidence on Hand

- `src/lib/site.ts` — version, pricing tiers, framework counts, download and contact URLs.
- `src/routes/changelog.tsx` — release history 4.3.0, 4.3.1, 4.3.2 with real changes.
- `src/routes/trust.tsx` — the line-by-line collection inventory.
- `src/routes/security.tsx` — architecture, hashing, RBAC, air-gap bundle.
- `src/components/ChainDemo.tsx` — a working hash-chain demonstration.
- `/videos/complianceguard-demo.mp4` — a real 60-second product demo, same-origin.
- No customer names, quotes, ratings, or funding claims exist. Absences are not to be filled.

## Product Principles

1. Show the evidence, not a promise about it. Any claim on the page should be traceable to a real
   artefact in the product.
2. The gap is the feature. Naming what is missing is more credible than a green checkmark.
3. Local and air-gapped is architecture, not a marketing line; never depict a cloud that does not
   exist in the deployment.
4. The auditor is the audience of the output, so every artefact should read as something an
   auditor would accept.
5. Flat pricing and a real free tier are part of the offer; never hide them behind a form.
