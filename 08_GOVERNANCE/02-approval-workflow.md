# Yusuf Soft — Brand Approval Workflow

**Version:** 1.0.0 · **Date:** 2026-12-23 · **Owner:** Brand Governance
**Canonical name:** `Yusuf Soft` · Arabic: `يوسف سوفت`
**Primary tagline:** `Build what lasts.` · Arabic: `أبني ما يدوم.`

> Scope: who approves what, how brand versions are numbered (SemVer), how change requests move, how the quarterly audit runs, and how assets are retired. **Yusuf Soft has no announced real products yet.** No role here is assigned to a named individual; role titles are functional and may be held by the founder or delegated as the company grows.

---

## 1. Roles and Responsibilities

| Role | Responsibilities | Veto / sign-off authority |
|---|---|---|
| **Brand Owner** | Stewards purpose, personality, architecture, voice, and overall system coherence; approves new product names, mascot scenes, taglines, and exceptions | Final approval on Tier 0/Tier 1 naming, canonical copy, brand-system version releases |
| **Brand Governance Lead** | Maintains this documentation set, change-request register, asset register, approvals log, and quarterly audit; coordinates EN/AR review | Approves standard applications, asset variant additions, routine copy additions |
| **Design Lead** | Owns `02_IDENTITY_SYSTEM`, `04_DESIGN_TOKENS`, `05_ASSETS`, and visual QA of applications; verifies clear space, contrast, and locked illustration rules | Sign-off on visual compliance before publication |
| **Product / Engineering Lead** | Owns `06_PRODUCT_UI_FOUNDATIONS` implementation; ensures token-only styling, accessibility gates, RTL layout, and performance gates | Sign-off on product UI release readiness |
| **Native Arabic Reviewer** | Authors/transcreates and reviews Arabic copy; verifies MSA register, terminology consistency, and RTL typography (95% size / unchanged line height) | Required sign-off on **every** Arabic public asset |
| **Voice / Content Editor** | Enforces the 4 voice traits, writing rules, terminology table, and copy library; reviews EN copy and bilingual pairing | Required sign-off on public EN copy |
| **Legal Counsel** | Reviews trademark/copyright notices, domain and registration claims, partner licenses, acquisition exceptions, and regulated claims (security, compliance, privacy) | Required sign-off on any legal, partner, licensing, or status claim; can block false claims |
| **Founder** | Provides biographical facts and founder-authored pieces; approves company-level strategic direction | Sign-off on About/biographical statements and founder-authored content |

**Separation of duties:** the person who creates an asset never provides its final brand sign-off alone. Every public asset requires at least one independent reviewer.

---

## 2. Approval Matrix by Asset Type

`R` = required sign-off · `C` = consulted · `—` = not required. Legal sign-off is mandatory whenever a legal notice, registration status, third-party mark, or regulated claim appears.

| Asset type | Brand Owner | Governance Lead | Design Lead | Product Lead | Arabic Reviewer | Voice Editor | Legal |
|---|---|---|---|---|---|---|---|
| Canonical constants (name, taglines, palette) change | R | R | R | C | R | R | R |
| New product / program name (even illustrative) | R | R | C | C | R | R | R |
| Masterbrand logotype, wordmark, symbol, clear space | R | R | R | — | — | — | R |
| New logo variant / background treatment | — | R | R | C | — | — | — |
| "The Architect" new pose, expression, scene, environment | R | R | R | — | C | — | — |
| Design tokens (`04_DESIGN_TOKENS`) change | C | R | R | R | R* | — | — |
| Product UI flow / component pattern | — | C | R | R | R | R | — |
| Corporate website page / hero | R | R | R | C | R | R | C |
| Marketing campaign, social post, ad, OG image | C | R | R | — | R | R | R** |
| Email marketing template / send | — | R | R | — | R | R | R** |
| Deck — general / enterprise | C | R | R | C | R | R | C |
| Deck — investor / financial / legal claims | R | R | R | — | R | R | R |
| Documentation, API reference, release notes | — | R | C | R | R | R | — |
| Boilerplate, About, press fact sheet | R | R | — | — | R | R | R |
| Print / merchandise production | C | R | R | — | R | R | R*** |
| Partner / press asset use or co-branding | R | R | R | — | R | C | R |
| Trademark license / acquisition exception | R | R | C | — | — | — | R |
| Child / sub-page copy only (no new terms, no legal claims) | — | R | — | C | R | R | — |

\* Arabic Reviewer signs off on typography scale and RTL impact of token changes.
\** Legal signs off on any campaign/ad/email making legal, claims, privacy, or regulated statements.
\*** Legal signs off on third-party production, sale, or distribution of branded merchandise.

**Default rule:** if an asset type is not listed, treat it as requiring Governance Lead + Design Lead + Arabic Reviewer + Voice Editor; escalate to Brand Owner and Legal if any canonical constant, mascot, or legal claim is involved.

---

## 3. Brand Versioning (Semantic Versioning)

The brand system is versioned as `vMAJOR.MINOR.PATCH` (SemVer), recorded in `08_GOVERNANCE\CHANGELOG.md`.

| Version bump | Trigger | Examples |
|---|---|---|
| **MAJOR** | Breaking change to canonical constants, architecture, mascot identity, or legal notice that invalidates existing approved assets | Changing the brand name, primary tagline, locked character identity, palette, or Branded House model |
| **MINOR** | Backward-compatible addition of new guidance, tiers, templates, or asset variants | Adding a new application chapter, a new approved "The Architect" scene, a new product naming tier rule |
| **PATCH** | Corrections, clarifications, terminology tweaks, typo fixes, link updates | Fixing a writing-rule example, correcting an Arabic phrasing, updating a URL |

**Version discipline**
1. One version number covers the whole documentation set (`01`–`08`); individual documents carry the current system version in their header.
2. Every release entry states date, version, scope, breaking changes (if any), and migration actions.
3. Major versions require a migration note listing assets that must be retired or replaced.
4. Never silently change a canonical constant. If a change is approved, ship it as a MAJOR release with simultaneous updates to all templates, assets, and third-party notices.

---

## 4. Change Request Process

### 4.1 Steps

1. **Submit.** File a change request with: requester and role, asset or rule affected, business reason, proposed change, EN and AR drafts (for copy), target surfaces, launch date, and any legal or partner implications.
2. **Triage (Governance Lead, 1 business day).** Classify as PATCH / MINOR / MAJOR, check against canonical constants and the approval matrix, and confirm required reviewers.
3. **Review (2 business days standard; 5 business days for Legal or MAJOR).** Reviewers record pass / changes requested / reject with written rationale. Arabic review runs in parallel with English review, never after.
4. **Decide.** Brand Owner resolves conflicts; Legal has binding veto on false or unlawful claims. A rejected request may be revised and resubmitted, not appealed informally.
5. **Implement.** Update documentation, token artifacts (`04_DESIGN_TOKENS`), assets (`05_ASSETS`), and templates together. No partial rollout of a MAJOR change.
6. **Record.** Add a dated entry to `08_GOVERNANCE\CHANGELOG.md`, update the asset register, and notify relevant teams.
7. **Verify.** Run `08_GOVERNANCE\03-brand-checklist.md` on the changed surfaces before publication.

### 4.2 Emergency corrections

For a live factual error (false legal statement, broken RTL layout, wrong canonical spelling, accessibility blocker): Governance Lead may authorize an immediate PATCH correction with post-facto Brand Owner and Legal review within 1 business day. Emergency process may **never** alter canonical constants or mascot identity.

### 4.3 Exception register

Any approved exception (e.g., time-boxed Endorsed architecture for a future acquisition, single exclamation mark in a labeled founder announcement) receives a unique exception ID, rationale, expiry date, approving roles, and a link to the relevant `CHANGELOG.md` entry. Expired exceptions are retired automatically.

---

## 5. Quarterly Brand Audit

Conducted once per calendar quarter and recorded in the governance register.

| Audit area | Checks |
|---|---|
| Canonical constants | Spot-check live site, decks, social, email, and partner materials for `Yusuf Soft` / `يوسف سوفت`, taglines, and forbidden variants |
| Assets | Compare all in-use logos and "The Architect" illustrations against `05_ASSETS`; confirm no altered, recolored, mirrored, or AI-re-generated variants |
| Tokens | Confirm all product and web code consumes `04_DESIGN_TOKENS` with no hard-coded hex drift; verify contrast gates and Arabic 95% size / unchanged line height |
| Voice and terminology | Sample EN and AR copy across surfaces against the 4 voice traits, exclamation policy, and terminology table |
| RTL and accessibility | Re-run keyboard, contrast, zoom, screen-reader, and RTL checks on key pages |
| Legal status | Verify no document or public surface claims registered domains, registered trademarks, customers, funding, or announced products; confirm renewal of clearance actions |
| Third-party use | Review all licenses, co-brandings, and press references; check for unapproved use |
| Exceptions and retirement | Expire time-boxed exceptions; confirm deprecated assets and tokens are removed |

**Output:** an audit report with findings classified as Critical / Major / Minor, owners, remediation deadlines, and verification of closure. Critical findings (false legal claims, altered mascot, broken canonical name, accessibility blocker) require remediation within 5 business days.

---

## 6. Asset and Token Retirement

1. **Deprecate first:** mark the asset or token with `$deprecated` metadata (DTCG 2025.10 for tokens) and a retirement date; record in `CHANGELOG.md` under `### Deprecated`.
2. **Migrate:** publish the replacement asset, variant, or token alias and update all owned templates, product code, and partner kits.
3. **Notify:** inform internal teams and licensed partners with the effective retirement date.
4. **Remove:** delete retired source files from active `05_ASSETS` folders and place them in a clearly labeled archive outside active use; remove corresponding entries from the asset register.
5. **Verify:** confirm no live surface references the retired asset or token during the next quarterly audit.
6. **Never reuse retired marks** for heritage or nostalgia treatments without a new MAJOR approval.

---

## 7. Record Keeping

Every approval, rejection, exception, license, and quarterly audit is logged with date, requester, reviewers, decision, version, and asset link. Records are retained according to the company's document-retention policy once established; until then, Brand Governance maintains the canonical register.
