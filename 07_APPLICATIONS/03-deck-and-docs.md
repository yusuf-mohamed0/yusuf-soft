# Yusuf Soft — Decks, Documentation, and Release Notes

**Version:** 1.0.0 · **Date:** 2026-12-23 · **Owner:** Brand Governance
**Canonical name:** `Yusuf Soft` · Arabic: `يوسف سوفت`
**Primary tagline:** `Build what lasts.` · Arabic: `أبني ما يدوم.`
**Secondary tagline:** `Software with a signature.` / AR: `برمجيات ببصمة.`

> Scope: presentation templates, investor and enterprise decks, product documentation, API reference, release notes, and changelogs. **Yusuf Soft has no announced real products yet.** Structures below define the format for future materials; any example product name must be labeled `(illustrative example)` / `(مثال توضيحي)`. Slides must be populated only with verified facts — no invented revenue, customers, funding, or certifications.

---

## 1. Presentation Template Rules

### 1.1 Canvas and layout

| Element | Rule |
|---|---|
| Canvas | 16:9 widescreen for screen and video; primary template assets in `05_ASSETS\templates` |
| Background | Soft Ivory White `#F7F5EF` (default) or Deep Charcoal Black `#171717` for section dividers; no gradient |
| Accent | Warm Golden Yellow `#F5B900` as restrained accent (rule, small label backing, illustration element); charcoal text on gold (`10.09:1`), charcoal on ivory (`16.44:1`); never gold text on ivory (`1.63:1`) |
| Header | Canonical `Yusuf Soft` lockup in the consistent corner, clear space respected; Arabic decks mirror to the right with `يوسف سوفت` |
| Footer | Slide number, confidential label if applicable, canonical name; legal-status line on the final slide and on any slide making brand or IP claims |
| Margins | Generous outer margins and clear separation between columns; balanced asymmetry, never edge-to-edge density |
| Illustration | "The Architect" used on cover, section dividers, and occasional concept slides; locked identity, outfit, palette, art direction; only pose/expression/scene/environment vary; never behind body text |
| Type | Approved type scale from `04_DESIGN_TOKENS`; Arabic decks apply **95% point size with unchanged line height**; body text ≥ 18 pt on screen for readability |
| Density | One idea per slide; maximum ~40 words of body copy per slide; no dense tables at presentation size |

### 1.2 Slide types

1. **Cover** — canonical name + primary tagline + "The Architect" scene with negative space for the title; no fabricated event date or subtitle.
2. **Section divider** — charcoal background, ivory section number and title, small golden accent rule; optional locked character crop at edge.
3. **Statement slide** — one craft principle in plain language, generous empty space, no illustration required.
4. **Two-column comparison** — EN/AR paired only in explicitly bilingual decks; otherwise single language with clear headings and restrained dividers.
5. **Evidence slide** — chart, diagram, or process drawing in flat ink-illustration style; no 3D charts, glossy effects, or blue/purple/red palettes.
6. **Closing** — canonical name, primary + secondary taglines, accurate contact route and legal-status line.

### 1.3 RTL deck rules

- Duplicate and adapt the deck in Arabic; do not simply flip slides as images.
- Mirror column order, alignment, process arrows, and slide numbering direction.
- Set `dir="rtl"` on text containers where applicable; keep URLs, code identifiers, and Latin product descriptors LTR-isolated.
- Apply the 95% Arabic point-size adjustment with unchanged line height and re-check for text overflow in every slide.
- "The Architect" is repositioned or recomposed, never horizontally mirrored as a raw image flip; any readable text inside a scene is localized or removed.

---

## 2. Investor and Enterprise Deck Structures

These are **structural outlines**, not permission to populate with untruths. Every figure must come from a verified, approved source; if a fact does not yet exist, omit the slide rather than fill it with an estimate.

### 2.1 Investor / founder-led narrative structure

| # | Slide | Content requirement |
|---|---|---|
| 1 | Cover | `Yusuf Soft`, `Build what lasts.`, "The Architect" scene |
| 2 | The problem in plain terms | Describe the durability and clarity problem in the software market without naming or disparaging competitors |
| 3 | Why now | Evidence-backed market context; no invented growth percentages |
| 4 | Brand thesis | Founder-led reputation → independent Branded House; values and behavioral proof points |
| 5 | Product / architecture approach | Branded House model and design/voice discipline; any names labeled `(illustrative example)` until announced |
| 6 | Differentiation | Craft, bilingual parity, token governance, honest communication — no comparative superiority claims |
| 7 | Go-to-market logic | Channels and audience segments from `01_BRAND_STRATEGY\01-brand-platform.md` §7; no invented pipeline |
| 8 | Business model | Include only approved, documented commercial terms; no invented pricing or ARR |
| 9 | Team | Verified names, roles, and factual bios only; no exaggerated credentials |
| 10 | Milestones and use of resources | Verified milestones only; distinguish completed from planned clearly |
| 11 | Risk and legal status | Accurate statement: no announced products; DNS lookup showed `yusufsoft.com` plus `.io/.dev/.app/.ai/.co/.net/.eg` have no DNS records (appear unregistered); earlier `yousseflab.org`, `yusef-labs.com`, `facebook.com/alyousseflab.eg` exist and were rejected; formal trademark clearance and registrar confirmation still required before launch |
| 12 | Closing | Canonical name, taglines, approved contact route |

### 2.2 Enterprise / procurement evaluation structure

| # | Slide | Content requirement |
|---|---|---|
| 1 | Cover | `Yusuf Soft`, tagline, appropriate "The Architect" scene |
| 2 | Company overview | 50-word boilerplate from `03_TONE_OF_VOICE\04-naming-and-taglines.md` |
| 3 | Architecture and governance | Branded House, single token source of truth (W3C DTCG 2025.10), approval workflow, quarterly audit |
| 4 | Bilingual parity and accessibility | EN + AR equal completeness, 95% Arabic type scale with unchanged line height, RTL layout gates, WCAG 2.2 AA target |
| 5 | Security and data handling | Include **only** documented, reviewed policies; never assert certifications or controls that are not implemented |
| 6 | Support and lifecycle | Support channels, changelog and end-of-life communication commitments; no invented SLA numbers |
| 7 | Legal and vendor status | Accurate pending domain / trademark statement; Legal-approved entity details |
| 8 | Next steps | Concrete evaluation step that can actually be performed; no fake pilot or contract terms |

**Hard rule for both decks:** if a slide requires a figure, certification, customer, or launch date that does not exist, remove the slide from the deck. Do not use gray boxes or bracketed placeholders in a delivered deck; write complete, accurate sentences only.

---

## 3. Documentation and API Reference

### 3.1 Voice and layout standard

Documentation follows Google Developer Style — Voice and tone (https://developers.google.com/style/tone): "knowledgeable friend," conversational, friendly, respectful, no buzzwords, no exclamation marks, no culturally specific references, no *simply / it's easy*, no filler *please* in procedures. Full rules in `03_TONE_OF_VOICE\01-voice-and-tone.md` and `02-writing-rules.md`.

| Element | Rule |
|---|---|
| Page hierarchy | One H1 per page; descriptive H2/H3 in sentence case (EN) and clear MSA (AR); no skipping heading levels |
| First paragraph | Say what the page covers and who it is for in 1–2 sentences |
| Procedures | Numbered steps, one action per step, verb-first; expected result stated after the final step |
| Code blocks | `dir="ltr"` always, Western digits, exact casing and syntax; language label on the block |
| Parameters / fields | Name, type, required/optional, default, description; consistent order across every endpoint |
| Examples | Runnable, minimal, self-contained; use clearly fictional example identifiers, never real customer data |
| Errors | Document each error with cause, HTTP/status code where applicable, and the exact next step; pair with `03_TONE_OF_VOICE\03-copy-library.md` |
| Terminology | Use only the approved terms in `03_TONE_OF_VOICE\02-writing-rules.md` §7; never rename a concept per page |
| Versioning | Show the API or documentation version and release date; link to the changelog |
| Arabic docs | Full parity: same structure, native MSA, `dir="rtl"` prose, LTR code, 95% point size with unchanged line height, natively reviewed |

### 3.2 API reference entry pattern

```
GET /v1/resource                (dir="ltr")
Summary: one sentence describing the result.
Authentication: [approved method]
Parameters: name | type | required | default | description
Response: status code + concise explanation + example payload (dir="ltr")
Errors: status code | cause | next step
See also: related endpoint / guide
```

*The path above is a format illustration, not an announcement of a live API.*

---

## 4. Release Notes and Changelog Format

Yusuf Soft publishes what changed and what is known — including limitations. Silence about breaking changes or deprecations is a brand violation.

### 4.1 Changelog structure

```markdown
# Changelog

All notable changes to this project are documented here.
Format: [Keep a Changelog-style sections] + Semantic Versioning (SemVer).

## [1.0.0] — 2026-12-23

### Added
- Plain statement of what was added and what it enables.

### Changed
- Plain statement of what changed, including migration impact.

### Fixed
- Plain statement of the defect resolved.

### Deprecated
- What is deprecated, when support ends, and the replacement.

### Removed
- What was removed and why.

### Known limitations
- What does not work yet or has documented constraints.
```

**Rules**
- Semantic Versioning (`vMAJOR.MINOR.PATCH`) with lowercase `v` in short references; dates in `DD Month YYYY` (EN) / `DD شهر YYYY` (AR) or ISO `YYYY-MM-DD` in machine-readable contexts.
- Group entries under **Added / Changed / Fixed / Deprecated / Removed / Known limitations**; omit empty sections.
- Every entry is one plain sentence in Direct + Exact voice; no exclamation marks, no "improved performance" without a measurable, verified basis, no marketing adjectives.
- Breaking changes are explicitly marked and given a migration note.
- EN and AR changelogs are published together with equivalent content.
- Brand-system version changes appear in `08_GOVERNANCE\CHANGELOG.md`, not in product release notes.

### 4.2 Release notes (reader-facing summary)

| Section | Rule |
|---|---|
| Title | `Release notes — <version>` / «ملاحظات الإصدار — <version>» |
| Lead | 1–2 sentences: what this release is for and who should care |
| Highlights | 3–5 plain bullets, each stating what changed for the reader |
| Before you update | Any required action, breaking change, or data migration, stated first when present |
| Known limitations | Honest list of constraints; no euphemisms |
| Documentation links | Live links to updated guides in both languages |
| Feedback / support | Approved support route only |
| Tone | Exact, Direct, Warm, Confident; zero hype, zero exclamation marks |

---

## 5. Pre-Publish Checklist

- [ ] Canonical name and taglines exact in both languages
- [ ] All claims verified; no invented revenue, customers, funding, metrics, certifications, or product availability
- [ ] `(illustrative example)` on every example product name
- [ ] "The Architect" locked identity intact; no recolor, no mirror flip, no 3D/photo/anime
- [ ] Palette and contrast verified; charcoal on ivory or gold, never gold text on ivory
- [ ] Arabic version present with native review, RTL layout, and 95% point-size / unchanged line-height rule
- [ ] Docs voice follows Google Developer Style guidance (no buzzwords, no exclamation marks, no "simply")
- [ ] Release notes and changelog include known limitations and accurate legal-status wording where relevant
