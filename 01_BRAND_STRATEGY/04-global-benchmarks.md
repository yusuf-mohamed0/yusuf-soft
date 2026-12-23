# Yusuf Soft — Global Brand Benchmarks (Research Report)

**Version:** 1.0.0 · **Date:** 2026-12-23 · **Owner:** Brand Governance
**Canonical name:** `Yusuf Soft` · Arabic: `يوسف سوفت`
**Primary tagline:** `Build what lasts.` · Arabic: `أبني ما يدوم.`

> Scope: Structured analysis of eight published, publicly verifiable brand and design-language sources. Each entry states what the source actually publishes, the transferable principle, exactly what Yusuf Soft adopted, and why. All URLs are real and were consulted for this report. This is a research basis, not a license to reproduce any third-party asset, wording, or mark.

---

## 1. Summary Matrix

| Source | Domain studied | Transferable principle | Yusuf Soft adoption |
|---|---|---|---|
| Linear Brand Guidelines | Naming, mark hierarchy, clear space, IP notice | One exact name spelling; hierarchy of wordmark / logomark / icon; breathing room; explicit IP protection | Canonical spelling rule, asset hierarchy, clear-space discipline, proprietary-asset notice |
| Vercel Geist Brands | Masterbrand + product family matrix, background-driven variants | Asset matrix by family and destination background; naming punctuation fidelity; trademark permission boundaries | Masterbrand-first asset matrix; background-driven variant selection; written licensing policy |
| Supabase Brand Guidelines | Which-file-to-use decision tree, token table, name rule, trademark notice | Choose the file for the destination background; do not repaint logos; fixed token table with no hard-coded repainting | Which-variant decision tree; no-repaint rule; single token source of truth; trademark notice |
| Mailchimp Brand Assets | Mascot Freddie paired with wordmark, hero + accent color, Do/Don't, legal | A recurring character can be a durable brand signature when consistently paired and protected by clear Do/Don't rules | "The Architect" as a locked recurring branded asset with explicit allowed/not-allowed rules |
| IBM Design Language | Design language taxonomy (foundations, implementation, practices) | A design system is a taxonomy of foundations, implementation, and practices — not a logo file | This documentation set's structure: strategy → identity → tokens → voice → applications → governance |
| IBM Type Scale | 95% Arabic point-size adjustment with unchanged line height | Multilingual type scale must account for taller ascenders / longer descenders; Arabic at 95% size, same line height | Arabic typography rule adopted for bilingual web, product, print, and deck layouts |
| Google Developer Style — Voice and tone | Conversational, friendly, respectful "knowledgeable friend"; global-audience rules | Plain, respectful, non-cutesy writing; avoid buzzwords, exclamation marks, culturally specific references | Foundation of Yusuf Soft's 4 voice traits, exclamation policy, and global-audience rules |
| W3C DTCG Format Module 2025.10 | Stable token file format as single source of truth | Platform-agnostic token format with `$value`, `$type`, aliases, and descriptions; stable as of 2025.10 | Governance rule: `04_DESIGN_TOKENS` is the single source of truth in DTCG 2025.10 format |
| Kapferer / Brand Architecture (Wikipedia) | Corporate brand / sub-brand relationship; Branded House vs. House of Brands | Brand architecture defines how the corporate brand and sub-brands relate and reinforce core purpose | Branded House decision and explicit rejection of House of Brands / default Endorsed |

---

## 2. Detailed Source Analysis

### 2.1 Linear Brand Guidelines

**URL:** https://linear.app/brand

**What the company does**
- Publishes a strict spelling rule: "Linear" is one word with a capital L; it names both company and application ("not 'Linear app'"); dedicated releases are capitalized as proper nouns (e.g., "Linear Reviews").
- Defines a three-tier asset hierarchy: **wordmark** (used in all references to Linear as space allows; monochrome preferred), **logomark** (for tight layouts or logo-only grids, noting the wordmark has stronger recognition), and **icon** (for company references such as social media or "chip" designs with appropriate corner radius).
- Requires generous space around assets: "Make them big or make them small, but give them room to breathe."
- Includes a direct IP/legal notice: graphics are proprietary and protected; no alteration, no implied affiliation or endorsement, no use in another party's name, no combination with other graphics without written consent.

**Transferable principle**
Name fidelity is a brand-asset rule, not a style preference. A small, explicit mark hierarchy plus a clear-space rule prevents ad-hoc distortion, and an IP notice protects the brand at the point of download.

**What Yusuf Soft adopted and why**
- **Canonical spelling rule** (`Yusuf Soft` title case, `يوسف سوفت`, all-caps only in the primary logotype; never `YusufSoft`, `Yousef Soft`, `Yusuf soft`): mirrors Linear's exactness and prevents the founder-name drift that personal brands commonly suffer. Documented in `01_BRAND_STRATEGY\01-brand-platform.md` and `08_GOVERNANCE\01-usage-policy.md`.
- **Three-tier asset hierarchy** (primary logotype / wordmark / symbol) governed by `02_IDENTITY_SYSTEM` and referenced in `01_BRAND_STRATEGY\02-brand-architecture.md`: keeps legal and formal uses distinct from constrained-space uses.
- **Clear-space and non-alteration discipline**: breathing room is mandatory; no decoration enters the clear space.
- **Proprietary-asset notice**: integrated into the usage policy with accurate pending-registration wording.

### 2.2 Vercel Geist Brands

**URL:** https://vercel.com/geist/brands

**What the company does**
- Publishes a masterbrand + product-family asset matrix (Vercel, Next.js, Turbo, Turborepo, Turbopack, v0, eve, AI SDK) with logotype and symbol files in light/dark variants, plus SVG and PNG dimensions.
- States the selection rule explicitly: "Choose the variant for the destination's background, independently of your browser theme. Preserve the artwork, proportions, and colors."
- Defines exact capitalization and punctuation rules ("Write Next.js with this capitalization and punctuation. Write v0 and eve in lowercase.") and a safety area around the primary logo defined by the height of the Vercel symbol.
- Separates trademark permission from software license: using marks to truthfully describe Vercel offerings or to state customer status is permitted; other uses require prior written permission; an open-source code license does not grant trademark rights. Includes a required attribution statement and a detailed misuse list (no use in your own business/product/domain name, no confusingly similar marks, no false endorsement, no modification, no commercial merchandise use).

**Transferable principle**
A product family can scale without fragmenting if asset choice is mechanical (matrix + background rule) and trademark permission is explicit, documented, and separate from code licenses.

**What Yusuf Soft adopted and why**
- **Background-driven variant selection** in `01_BRAND_STRATEGY\02-brand-architecture.md` and `07_APPLICATIONS\01-web-and-product.md`: eliminates the common error of picking a dark logo because the designer's editor is in dark mode.
- **Masterbrand-to-product asset matrix concept**, adapted to the Branded House model: unlike Vercel's distinct product logotypes, Yusuf Soft's product lines inherit the masterbrand lockup plus a subordinate descriptor (§2 of brand architecture).
- **Exact naming punctuation/case rules** for product tiers and features.
- **Separation of software license from trademark permission** and a written misuse list in `08_GOVERNANCE\01-usage-policy.md`: critical for a future open-source or partner ecosystem.

### 2.3 Supabase Brand Guidelines

**URL:** https://supabase.com/brand

**What the company does**
- Opens with a "Which file to use" decision tree: choose the file for the background where the logo appears; black lettering on light, white lettering on dark; green icon in small spaces or next to other brand icons; one-color black or white wordmark for single-color print; transparent backgrounds on all files; no lettering-only file (every wordmark includes the symbol).
- Publishes a compact color table with token names and HEX / RGB / HSL / OKLCH values, and explicitly warns: "The logo files already have the correct colors, so do not repaint the logo with these values."
- States the exact name rule ("Write Supabase as one word, with a capital S. Do not write SupaBase or Supa Base.") and the trademark notice ("Supabase and the Supabase logo are trademarks of Supabase Inc.").

**Transferable principle**
Make the correct choice obvious enough that a non-specialist cannot get it wrong, and treat token values as reference data rather than permission to recolor approved artwork.

**What Yusuf Soft adopted and why**
- **Which-variant decision tree** covering Ivory, Charcoal, Golden Yellow, one-color print, and constrained spaces.
- **No-repaint rule** for approved logo files, with a request path for missing variants.
- **Canonical hex constants** (`#F5B900`, `#171717`, `#F7F5EF`) as documented reference values while `04_DESIGN_TOKENS` remains the single source of truth for implementation — avoiding hard-coded colors in product code.
- **Trademark notice boilerplate**, written accurately for a pending-registration status rather than copying Supabase's registered-trademark phrasing.

### 2.4 Mailchimp Brand Assets

**URL:** https://mailchimp.com/about/brand-assets/

**What the company does**
- States that the company name is always paired with the Freddie icon, and that Freddie always winks ("because he has a great attitude").
- Identifies Cavendish Yellow as the hero color and Peppercorn as the accent.
- Publishes friendly Do / Don't rules (give plenty of space; do not alter files, imply endorsement, use in your own name, or combine with other graphics) and a "fine print" legal reminder.
- In its Brand Assets FAQ, recommends developing brand assets from purpose, vision, mission, and values; training people on correct use; reviewing assets regularly; and registering trademarks and copyrights with legal guidance.

**Transferable principle**
A recurring character becomes an ownable signature only when its defining traits are fixed, its pairing rule is consistent, and its use is bounded by plain Do/Don't rules and legal protection.

**What Yusuf Soft adopted and why**
- **"The Architect" as a locked recurring branded asset** with an explicit locked-identity list (black hoodie with thin yellow piping, black trousers, very short cropped black hair, elongated oval face, subtle mustache and short stubble), permitted variables (pose, expression, scene, environment), and a not-allowed list. The character carries the Creator archetype, not a wink-based gag personality — Yusuf Soft's voice is calm and exact.
- **Hero + accent color discipline**: Warm Golden Yellow `#F5B900` as the signature accent on Deep Charcoal Black `#171717` and Soft Ivory White `#F7F5EF`; no competing hero colors.
- **Do/Don't format** in `08_GOVERNANCE\01-usage-policy.md` and **regular asset review** in `08_GOVERNANCE\02-approval-workflow.md` (quarterly audit).
- **Legal guidance framing**: trademark and copyright protection are presented as required next steps with legal counsel, not as completed facts.

### 2.5 IBM Design Language

**URL:** https://www.ibm.com/design/language/

**What the company does**
- Organizes the design language as a taxonomy of **Foundations** (point of view, principles, typeface, type basics, type scale, color, 2x grid, logos, iconography, illustration, photography, data visualization, infographics, layout, animation), **Implementation** (Carbon Design System, Carbon for IBM Products, Carbon for IBM.com, Event, Workplace), and **Practices** (Enterprise Design Thinking, Accessibility, Design for AI, Design Research, Experience Standards, Community).
- Frames the system around a guiding ethos ("Build Bonds") that distinguishes every experience "Designed by IBM," with separate illustration styles (line, flat, isometric, hybrid UI, people).

**Transferable principle**
A corporate-grade design language is a taxonomy with clear ownership boundaries between foundations, implementation, and practices — plus a named illustration family so visual expression stays coherent across media.

**What Yusuf Soft adopted and why**
- **Documentation taxonomy**: Strategy (`01_BRAND_STRATEGY`) → Identity (`02_IDENTITY_SYSTEM`) → Voice (`03_TONE_OF_VOICE`) → Tokens (`04_DESIGN_TOKENS`) → Assets (`05_ASSETS`) → Product UI foundations (`06_PRODUCT_UI_FOUNDATIONS`) → Applications (`07_APPLICATIONS`) → Governance (`08_GOVERNANCE`). Each folder has one job.
- **Locked illustration family**: one editorial ink-illustration language across web, docs, decks, print, and social — no style switching per channel.

### 2.6 IBM Type Scale

**URL:** https://www.ibm.com/design/language/typography/type-scale/

**What the company does**
- Defines a single equation for a harmoniously spaced universal type scale across alphabets, starting at `y₀ = 12px`, with digital and large-format multiplication factors for viewing distance.
- Explicitly separates a **default scale** (Latin, Cyrillic, Hebrew, Greek) from an **adjusted scale** (Chinese, Japanese, Korean, Thai, Devanagari, **Arabic**).
- For Arabic and the other adjusted scripts: **decrease the type's point size to 95% while keeping the same line height as in the default scale**; warns that using default size and line height can cause letter overlaps or tight spacing.
- Uses curated type subsets per use case (e.g., Carbon type sets for product and web, collateral sets for handheld print).

**Transferable principle**
Full bilingual parity requires an alphabet-aware type scale, not a single scale with swapped strings.

**What Yusuf Soft adopted and why**
- **95% Arabic point-size adjustment with unchanged line height** as a hard rule for every Arabic surface: website, product UI, documentation, decks, print, and social. Documented in `03_TONE_OF_VOICE\02-writing-rules.md`, `07_APPLICATIONS\01-web-and-product.md`, and `08_GOVERNANCE\03-brand-checklist.md`.
- **Curated per-surface type sets** defined in `04_DESIGN_TOKENS` rather than ad-hoc sizing per page.
- **RTL layout verification** as a release gate, because line-height parity alone does not guarantee correct bidirectional layout.

### 2.7 Google Developer Style Guide — Voice and Tone

**URL:** https://developers.google.com/style/tone

**What the company does**
- Targets a voice that is "conversational, friendly, and respectful without using slang or being overly colloquial or frivolous" — "like a knowledgeable friend who understands what the developer wants to do."
- Balances casual/natural/approachable against pedantic or pushy, and human/memorable against too dry or super-entertaining.
- Explicitly asks writers to consider readers from many cultures and varying English proficiency, avoid culturally specific references, and write simply and consistently to ease translation.
- Lists things to avoid: buzzwords and technical jargon, being too cutesy, figurative language, placeholder phrases like *please note* and *at this time*, choppy or long-winded sentences, repetitive sentence openers, pop-culture references, exclamation marks, wackiness/zaniness/goofiness, phrasing that denigrates groups, *let's* constructions, "simply / it's easy / quickly" in procedures, and internet slang/abbreviations.
- Recommends omitting *please* in instructions ("To view the document, click **View**") and provides a too-informal / just-about-right / too-formal calibration table.

**Transferable principle**
For a global technical audience, the sustainable voice is a knowledgeable friend: plain, respectful, and consistently calibrated — not a brand performance.

**What Yusuf Soft adopted and why**
- **4 voice traits** (`03_TONE_OF_VOICE\01-voice-and-tone.md`) — Direct, Warm, Confident, Exact — implement this calibration with Yusuf Soft's craft emphasis.
- **Exclamation policy** (none in product UI, docs, errors, or standard marketing; narrow exception only with approval), **no buzzwords**, **no slang or pop-culture references**, and **no "simply / it's easy" condescension**.
- **Global-audience rules** and **accessibility / translation readiness** in `03_TONE_OF_VOICE\01-voice-and-tone.md` and `02-writing-rules.md`, directly supporting English-first + Arabic parity.
- **Instruction style without filler *please***, adapted with a warmth rule for error and support contexts where acknowledgment is appropriate.

### 2.8 W3C Design Tokens Community Group — Format Module 2025.10

**URL:** https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/

**What the specification publishes**
- A stable, implementation-oriented interchange format for design tokens (DTCG Candidate Recommendation, October 2025; a W3C Community Group report, **not** a W3C Standard).
- Token structure with `$value`, `$type`, optional `$description`, `$extensions`, `$deprecated`; groups, aliases/references (`{token.path}` and JSON Pointer support), composite types (stroke style, border, transition, shadow, gradient, typography), and primitive types (color, dimension, font family, font weight, duration, cubic Bézier, number).
- States the use case explicitly: maintaining a **single source of truth** for design tokens so design and development tools stay automatically in sync.

**Transferable principle**
Design decisions should be expressed in a stable, platform-agnostic format so that web, product UI, decks, and print consume the same values instead of drifting.

**What Yusuf Soft adopted and why**
- **Single-source-of-truth governance:** `04_DESIGN_TOKENS` owns all token definitions in DTCG 2025.10 format; `07_APPLICATIONS` and `06_PRODUCT_UI_FOUNDATIONS` consume tokens rather than declaring hex values or spacing ad hoc.
- **Alias discipline** (semantic tokens reference primitive tokens; components reference semantic tokens) so a palette or Arabic type-scale change propagates once.
- **Deprecation metadata** (`$deprecated`) as the mechanism for `08_GOVERNANCE\02-approval-workflow.md` asset and token retirement.

### 2.9 Kapferer / Brand Architecture (Wikipedia overview)

**URL:** https://en.wikipedia.org/wiki/Brand_architecture

**What the source documents**
- Attributes to Jean-Noël Kapferer the definition of brand architecture: how different "leagues of branding" within an organization relate, how the corporate brand and sub-brands support each other, and how sub-brands reflect or reinforce the core purpose or business strategy of the corporate brand.
- Distinguishes three levels: corporate / umbrella / family brand, endorsed brands and sub-brands, and individual product brands.
- Summarizes David Aaker's popularized terms **Branded House** (strong master brand with sub-brands carrying the master brand, e.g., FedEx / FedEx Freight, transferring masterbrand equity) and **House of Brands** (no visible link between parent and product brands, e.g., P&G / Pampers).

**Transferable principle**
Architecture is a strategic choice about where equity accumulates; for a founder-led brand becoming an independent company, a Branded House concentrates trust in one name.

**What Yusuf Soft adopted and why**
- **Branded House** as the operating model, with House of Brands and default Endorsed rejected on documented criteria (`01_BRAND_STRATEGY\02-brand-architecture.md`).
- **Time-boxed Endorsed exception policy** reserved for future acquisitions or joint ventures that require preserving a third-party name.
- **Tier definitions** (masterbrand → product line → edition/feature → program) that make the parent/sub-brand relationship explicit.

---

## 3. What We Deliberately Did Not Copy

| Source | Not copied | Reason |
|---|---|---|
| Linear | The specific wordmark/logomark/icon shapes, monochrome preference as an absolute rule, and exact "Linear Reviews"-style release naming | Those are Linear's proprietary expressions. Yusuf Soft has its own logotype and gold/charcoal palette; only the *discipline* (naming exactness, hierarchy, breathing room, IP notice) transfers. |
| Vercel | Distinct per-product logotypes and symbols; the Vercel safety area measured by symbol height; partner/customer attribution wording | Yusuf Soft is a Branded House, not a house of separately marked products. Geometric values come from `02_IDENTITY_SYSTEM`. Attribution language must reflect Yusuf Soft's own pending legal status. |
| Supabase | Green symbol, token values, the "every wordmark includes the symbol" construction, and registered-trademark notice text | Color, lockup construction, and legal phrasing are source-specific and would be false or derivative for Yusuf Soft. |
| Mailchimp | Freddie's winking personality, the "always paired" wink-based character rule, and the specific yellow/black hex pairing | "The Architect" is a distinct, locked character with a calm Creator temperament, not a winking mascot. `#F5B900` is Yusuf Soft's canonical yellow. |
| IBM | IBM Plex as a mandated typeface; the exact type-scale equation and 8x/32x print multipliers; "8-Bar" / "Rebus" logo systems | Yusuf Soft defines its own typeface and scale in `04_DESIGN_TOKENS`. Only the *multilingual principle* (95% Arabic size, unchanged line height) and the taxonomy concept transfer. |
| Google | Verbatim phrasing from the style guide and its developer-documentation-only scope | Yusuf Soft adapts the voice principles across marketing, UI, support, legal, and bilingual copy, and writes original examples. |
| W3C DTCG | Treating the Community Group report as a W3C Standard or copying another organization's token names | Status must be stated accurately (DTCG Candidate Recommendation / Community Group report, stable as of 2025.10). Token names are Yusuf Soft's own. |
| Kapferer / Aaker | Named competitor examples (FedEx, P&G, Heinz, GM) as analogies in public Yusuf Soft copy | Academic examples belong in internal research, not in customer-facing claims or comparisons. |

---

## 4. Synthesis: The Yusuf Soft System Derived from These Sources

| System element | Governing document | Primary research basis |
|---|---|---|
| Canonical name + spelling | `01_BRAND_STRATEGY\01-brand-platform.md` | Linear, Supabase, Vercel |
| Branded House architecture | `01_BRAND_STRATEGY\02-brand-architecture.md` | Kapferer / Aaker, Vercel, DTCG |
| "The Architect" locked character | `01_BRAND_STRATEGY\03-brand-personality.md` | Mailchimp, IBM illustration taxonomy |
| 4 voice traits + tone matrix | `03_TONE_OF_VOICE\01-voice-and-tone.md` | Google Developer Style |
| Writing rules + 95% Arabic type scale | `03_TONE_OF_VOICE\02-writing-rules.md` | IBM Type Scale, Google Developer Style |
| Single-source token governance | `04_DESIGN_TOKENS`, `08_GOVERNANCE\02-approval-workflow.md` | W3C DTCG 2025.10, Supabase |
| Variants, clear space, Do/Don't, legal notice | `08_GOVERNANCE\01-usage-policy.md` | Linear, Vercel, Supabase, Mailchimp |
| Documentation taxonomy + quarterly audit | All `01`–`08` folders, `08_GOVERNANCE\02-approval-workflow.md` | IBM Design Language, Mailchimp FAQ |

**Final note:** Benchmarks inform decisions; they do not grant permission. All third-party names, marks, and URLs are cited as research references only and must never be presented as partners, customers, or endorsers of Yusuf Soft.
