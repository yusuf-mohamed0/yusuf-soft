# Yusuf Soft — Pre-Launch / Pre-Publish Brand QA Checklist

**Version:** 1.0.0 · **Date:** 2026-12-23 · **Owner:** Brand Governance
**Canonical name:** `Yusuf Soft` · Arabic: `يوسف سوفت`
**Primary tagline:** `Build what lasts.` · Arabic: `أبني ما يدوم.`
**Secondary tagline:** `Software with a signature.` / AR: `برمجيات ببصمة.`

> Use this checklist before publishing **any** public surface: website page, product UI release, deck, social post, ad, email, print job, or partner material. Mark one box per item: `[x] Pass` or `[x] Fail`. A **Critical** failure is a hard blocker. Record the asset name, locale, reviewer, date, and version in the approvals log (`08_GOVERNANCE\02-approval-workflow.md`).
> **Current status reminder:** Yusuf Soft has no announced real products yet. Any example product name must carry `(illustrative example)` / `(مثال توضيحي)`. Formal trademark clearance and registrar confirmation are still required before launch.

**Asset / surface:** ____________________  **Locale(s):** EN / AR  **Version:** ________  **Reviewer:** ________  **Date:** ________

---

## 1. Identity — Critical unless noted

| # | Check | Pass | Fail | Severity |
|---|---|---|---|---|
| ID-1 | Name written `Yusuf Soft` in canonical title case; Arabic `يوسف سوفت`; no `YusufSoft`, `Yousef Soft`, `Yusuf soft`, or no-space Arabic | [ ] | [ ] | Critical |
| ID-2 | All-caps `YUSUF SOFT` appears **only** inside primary logotype artwork, never in running copy, headings, or UI | [ ] | [ ] | Critical |
| ID-3 | Primary tagline exact: `Build what lasts.` / `أبني ما يدوم.` (period included); secondary exact: `Software with a signature.` / `برمجيات ببصمة.` | [ ] | [ ] | Critical |
| ID-4 | Approved logo file from `05_ASSETS\logo` / `05_ASSETS\brand-marks`; variant matches **destination background**, not editor theme | [ ] | [ ] | Critical |
| ID-5 | Logo proportions, colors, and clear space from `02_IDENTITY_SYSTEM` intact; no stretch, rotation, shadow, outline, gradient, repaint, or decorative intrusion | [ ] | [ ] | Critical |
| ID-6 | "The Architect" from approved `05_ASSETS\illustration` asset; locked identity, black hoodie with thin yellow piping, black trousers, very short cropped black hair, elongated oval face, subtle mustache and short stubble unchanged | [ ] | [ ] | Critical |
| ID-7 | Only pose, expression, scene, and environment vary; no added glasses/hats/tattoos/patches; no photo composite, 3D, anime, glossy, or AI re-generation of a different identity | [ ] | [ ] | Critical |
| ID-8 | Illustration not flipped as a raw image in RTL; readable in-scene labels localized or removed | [ ] | [ ] | Major |
| ID-9 | Generous negative space preserved; headline never overlaps character's face, hands, or hoodie piping | [ ] | [ ] | Major |
| ID-10 | Branded House endorsement: masterbrand dominant and present; product descriptors subordinate; no standalone product identity | [ ] | [ ] | Major |
| ID-11 | Every unannounced example product name carries `(illustrative example)` / `(مثال توضيحي)` | [ ] | [ ] | Critical |

---

## 2. Tokens and Visual System

| # | Check | Pass | Fail | Severity |
|---|---|---|---|---|
| TK-1 | Colors drawn only from `#F5B900`, `#171717`, `#F7F5EF`, muted natural skin tones (illustration), restrained neutral gray, and approved semantic status tokens | [ ] | [ ] | Critical |
| TK-2 | No blue, purple, red, neon, or multicolor gradients anywhere in the asset | [ ] | [ ] | Critical |
| TK-3 | Implementation consumes tokens from `04_DESIGN_TOKENS` (DTCG 2025.10 single source of truth); no hard-coded hex values in components | [ ] | [ ] | Major |
| TK-4 | Charcoal text on ivory (`16.44:1`) or on golden yellow (`10.09:1`); **golden-yellow text on ivory (`1.63:1`) never used** | [ ] | [ ] | Critical |
| TK-5 | Approved typography from `04_DESIGN_TOKENS`; no unapproved decorative font; English UI labels sentence case | [ ] | [ ] | Major |
| TK-6 | Print only: CMYK converted via printer ICC profile, golden-yellow physical proof approved, 3 mm bleed, 5/10 mm safe margins, matte uncoated stock where specified | [ ] | [ ] | Major |

---

## 3. Accessibility — WCAG 2.2 AA baseline

| # | Check | Pass | Fail | Severity |
|---|---|---|---|---|
| AX-1 | Normal text contrast ≥ 4.5:1; large text and UI component boundaries ≥ 3:1 in both locales | [ ] | [ ] | Critical |
| AX-2 | No information conveyed by color alone; every error, required field, and status has a text label and icon | [ ] | [ ] | Critical |
| AX-3 | Full keyboard operability, visible focus indicator, logical focus order in LTR and RTL, no traps | [ ] | [ ] | Critical |
| AX-4 | Persistent visible form labels; errors programmatically associated with fields and announced via `aria-live` | [ ] | [ ] | Major |
| AX-5 | Semantic headings in order; descriptive link text (no "click here"); `aria-label` on icon-only controls | [ ] | [ ] | Major |
| AX-6 | Meaningful alt text on illustrations in both languages, describing scene meaning rather than repeating locked character traits | [ ] | [ ] | Major |
| AX-7 | `prefers-reduced-motion` honored; no essential content delivered only through animation | [ ] | [ ] | Major |
| AX-8 | 200% zoom and 400% reflow pass with no clipped headlines, overlapping content, or horizontal page scroll; intact at 320 px width | [ ] | [ ] | Critical |
| AX-9 | Web performance gates: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1; explicit image dimensions reserve layout space | [ ] | [ ] | Major |

---

## 4. Voice and Writing

| # | Check | Pass | Fail | Severity |
|---|---|---|---|---|
| VC-1 | Copy passes the 4 traits: Exact, Direct, Warm, Confident — no arrogance, slang, pedantry, or coldness | [ ] | [ ] | Major |
| VC-2 | Zero exclamation marks (exception: approved, labeled founder personal announcement only); no emoji by default | [ ] | [ ] | Major |
| VC-3 | No buzzwords ("seamless", "robust", "revolutionary"), no "simply / it's easy", no filler "please note / at this time", no culturally specific idioms | [ ] | [ ] | Major |
| VC-4 | Tone matches context: UI / error / marketing / docs / support / social / legal (`03_TONE_OF_VOICE\01-voice-and-tone.md` §3) | [ ] | [ ] | Major |
| VC-5 | Approved terminology table followed (`03_TONE_OF_VOICE\02-writing-rules.md` §7); microcopy taken from `03-copy-library.md` or reviewed equivalent | [ ] | [ ] | Major |
| VC-6 | Error and 404 states name the cause, confirm preserved data where applicable, and give one concrete next step | [ ] | [ ] | Major |
| VC-7 | Numbers, dates, currency, and units explicit and formatted per locale rules | [ ] | [ ] | Minor |

---

## 5. Arabic Parity and RTL — required on every bilingual surface

| # | Check | Pass | Fail | Severity |
|---|---|---|---|---|
| AR-1 | Arabic version present with equal prominence (not smaller, not a footnote, not shipped later); native transcreation and second native review complete | [ ] | [ ] | Critical |
| AR-2 | **95% Arabic point-size adjustment with unchanged line height** applied (IBM Type Scale rule) | [ ] | [ ] | Critical |
| AR-3 | `dir="rtl"` and `lang="ar"` on Arabic containers; `dir="ltr"` on code blocks, URLs, emails, and Latin identifiers | [ ] | [ ] | Critical |
| AR-4 | Layout mirrored where directional: header, navigation, breadcrumbs, sidebars, alignment, step indicators, back/forward chevrons | [ ] | [ ] | Major |
| AR-5 | Non-directional icons (check, search, chart axes, play/pause) **not** flipped | [ ] | [ ] | Major |
| AR-6 | Arabic punctuation used natively (، ؛ ؟ « » .) and Arabic-Indic digits in prose where specified | [ ] | [ ] | Major |
| AR-7 | Mixed-script strings tested in context; no broken bidirectional ordering or clipped expanded text at 200% zoom | [ ] | [ ] | Critical |
| AR-8 | Arabic PDF / print output checked for correct shaping, ligatures, and RTL alignment | [ ] | [ ] | Major |

---

## 6. Legal, Claims, and Approvals

| # | Check | Pass | Fail | Severity |
|---|---|---|---|---|
| LG-1 | No invented revenue, funding, customers, logos, testimonials, awards, metrics, certifications, SLAs, or product launch dates | [ ] | [ ] | Critical |
| LG-2 | No claim that a product is announced, live, or available; no fake waitlist, pricing, or signup flow | [ ] | [ ] | Critical |
| LG-3 | Domain/trademark status accurate: DNS lookup showed `yusufsoft.com` and `.io/.dev/.app/.ai/.co/.net/.eg` have no DNS records (appear unregistered); earlier `yousseflab.org`, `yusef-labs.com`, `facebook.com/alyousseflab.eg` exist and were rejected; formal trademark clearance and registrar confirmation still required before launch | [ ] | [ ] | Critical |
| LG-4 | No ® or ™ used as a registration claim; approved pending-status notice from `08_GOVERNANCE\01-usage-policy.md` §7 used verbatim where a notice appears | [ ] | [ ] | Critical |
| LG-5 | Third-party marks or partner references permitted and attributed; no implied affiliation, sponsorship, or endorsement | [ ] | [ ] | Critical |
| LG-6 | Partner / press / merchandise use covered by written permission where required; code license not treated as trademark permission | [ ] | [ ] | Critical |
| LG-7 | Applicable privacy, anti-spam, and accessibility obligations reviewed for email, web, or data collection surfaces | [ ] | [ ] | Major |
| LG-8 | Approval matrix in `08_GOVERNANCE\02-approval-workflow.md` §2 satisfied; all required reviewers signed off and entry recorded in `CHANGELOG.md` where applicable | [ ] | [ ] | Critical |

---

## 7. Gate Decision

| Outcome | Condition | Action |
|---|---|---|
| **Approved** | All Critical and Major items Pass; Minor failures documented with owner and due date | Publish; log approval |
| **Approved with conditions** | No Critical failures; 1–3 Minor failures with written remediation date | Publish; track remediation in audit |
| **Blocked** | Any Critical failure, or more than 3 Major failures | Do not publish; revise and re-run full checklist |

**Final decision:** [ ] Approved  [ ] Approved with conditions  [ ] Blocked
**Reviewer signature / log ID:** ____________________  **Brand system version:** ________
