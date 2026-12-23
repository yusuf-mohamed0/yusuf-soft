# Yusuf Soft — Web and Product Application Rules

**Version:** 1.0.0 · **Date:** 2026-12-23 · **Owner:** Brand Governance
**Canonical name:** `Yusuf Soft` · Arabic: `يوسف سوفت`
**Primary tagline:** `Build what lasts.` · Arabic: `أبني ما يدوم.`
**Secondary tagline:** `Software with a signature.` / AR: `برمجيات ببصمة.`

> Scope: corporate website and future product UI surfaces. **Yusuf Soft has no announced real products yet.** Layout patterns here define standards for future surfaces; they do not describe a shipping product. Exact token names, type scale, radii, and spacing values are owned by `04_DESIGN_TOKENS` (W3C DTCG 2025.10 single source of truth); component primitives are owned by `06_PRODUCT_UI_FOUNDATIONS`; logo geometry and clear space by `02_IDENTITY_SYSTEM`.

---

## 1. Website Information Architecture

English-first with full Arabic parity. The same IA serves both locales; navigation order mirrors in RTL.

```
Yusuf Soft (masterbrand lockup)
├── Home                     / الرئيسية
│   ├── Hero: tagline + "The Architect" scene + one primary action
│   ├── Principles (values as proof points, no metrics)
│   ├── Architecture (Branded House explanation; illustrative examples only)
│   └── Latest notes (editorial / release-note pattern once published)
├── About                    / عن يوسف سوفت
│   ├── Story (founder-led origin → independent brand)
│   ├── Values and behavioral proof points
│   └── Brand system overview ("The Architect", palette, bilingual parity)
├── Products                 / العروض
│   └── Until a product is announced: state plainly that no products are announced
│       and present the Branded House approach; no fake product cards or waitlists
├── Documentation            / التوثيق
│   └── English / Arabic language switch with equal completeness
├── Release notes            / ملاحظات الإصدار
├── Brand assets             / أصول العلامة
│   └── Usage policy + approved downloads (post-clearance)
└── Contact                  / تواصل معنا
    └── Support / Press / Partnerships routes
```

### 1.1 IA rules

1. **Language switch is a peer control**, placed in the header in both locales, labeled in the target language ("العربية" on English pages, "English" on Arabic pages), never as a flag icon alone.
2. **No phantom navigation.** Do not link to pages, products, pricing, login, or signup that do not yet exist. If a section is future, omit it rather than showing "Coming soon" cards.
3. **Footer always carries** the canonical name, primary tagline, bilingual language switch, and the accurate legal-status notice (`08_GOVERNANCE\01-usage-policy.md`).
4. **One primary action above the fold**, matched to reality (e.g., "Read the documentation" or "About Yusuf Soft"), never a fabricated "Start free trial".
5. **Breadcrumbs and page titles** mirror direction; `lang` and `dir` are set correctly on `<html>` per locale.

---

## 2. Hero Rules

The hero is the brand's clearest expression of balanced asymmetry, generous negative space, and editorial ink illustration.

### 2.1 Composition

| Element | Rule |
|---|---|
| Background | Soft Ivory White `#F7F5EF` (default) or Deep Charcoal Black `#171717` (dark variant); never a gradient, never a photograph, never a decorative multicolor field |
| Headline | Canonical primary tagline `Build what lasts.` / `أبني ما يدوم.` set in the display style from `04_DESIGN_TOKENS`, Deep Charcoal Black `#171717` on ivory, Soft Ivory White `#F7F5EF` on charcoal |
| Secondary line | `Software with a signature.` / `برمجيات ببصمة.` set one hierarchy step below the primary, restrained neutral gray or charcoal as appropriate |
| Illustration | "The Architect" from approved `05_ASSETS\illustration` assets only; locked identity, outfit, palette, and art direction; only pose, expression, scene, environment vary |
| Negative space | **Reserve a clean, uninterrupted zone for the headline equal to at least the headline block plus surrounding breathing room; no illustration strokes, props, accent shapes, or paper grain density may enter that zone.** Exact margins follow `02_IDENTITY_SYSTEM` clear-space and grid rules |
| Balance | Balanced asymmetry: illustration occupies one visual mass, headline another; intentional empty space separates them. Never center-stack headline over a full-bleed portrait |
| Accent | Warm Golden Yellow `#F5B900` appears as a controlled accent (e.g., illustration element, thin rule, or small label backing), not as a full-page background behind body text |
| CTA | One primary button + at most one text link; sentence case; no exclamation mark, no emoji |

### 2.2 Hero do / don't

| Do | Don't |
|---|---|
| Give the headline more visual weight than the illustration | Let "The Architect" dominate and crowd the type |
| Use charcoal text on ivory or gold (`16.44:1` and `10.09:1` contrast respectively) | Set golden-yellow `#F5B900` text on ivory `#F7F5EF` (`1.63:1` — fails WCAG text contrast) |
| Show warm, natural skin tones and flat color blocking | Add blue/purple/red/neon, multicolor gradients, 3D, gloss, or photorealistic effects |
| Mirror the hero composition in RTL so the headline anchors the reading start (right) | Literally flip readable text or any script inside the illustration |
| Keep the hero readable at 200% zoom and on a 320 px viewport | Hide or crop the headline to preserve a decorative composition |

### 2.3 RTL hero mirroring

- LTR: headline block starts left, "The Architect" visual mass sits right (or balanced lower-right).
- RTL: headline block anchors right, illustration visual mass sits left, preserving the same negative-space ratio and the same hierarchy.
- The character himself is **not** mirrored as an image flip; recompose using an RTL-approved asset or reposition the same locked asset so his face, hands, and any readable props remain natural.

---

## 3. Product UI Application of Tokens

### 3.1 Token consumption rules

1. **Consume tokens, never raw hex values.** Web and product code import semantic and primitive tokens from `04_DESIGN_TOKENS` (DTCG 2025.10 format). Hard-coded `#F5B900` / `#171717` / `#F7F5EF` in components is a review failure.
2. **Alias chain:** primitive color → semantic role (surface, text, border, focus, status) → component token. Changing a primitive updates every surface once.
3. **Canonical color roles** (exact values are reference constants; token names come from `04_DESIGN_TOKENS`):
   - Warm Golden Yellow `#F5B900` — brand accent, active marker, primary accent on dark surfaces; **not** body text on ivory.
   - Deep Charcoal Black `#171717` — primary text on light surfaces, dark surface base, ink outlines.
   - Soft Ivory White `#F7F5EF` — primary light canvas, primary text on dark surfaces.
   - Muted natural skin tones — illustration only, never UI surface colors.
   - Restrained neutral gray — secondary text, dividers, disabled states, subtle surfaces.
   - **No blue/purple/red/neon/multicolor gradients.** Semantic status colors needed for error/warning/success must be defined as restrained, accessible semantic tokens in `04_DESIGN_TOKENS` and always paired with text and icon labels (never color alone).
4. **Contrast gates (computed from canonical hexes):**
   - Charcoal `#171717` on Ivory `#F7F5EF`: **16.44:1** — passes AAA for normal text.
   - Charcoal `#171717` on Golden Yellow `#F5B900`: **10.09:1** — passes AAA for normal text.
   - Golden Yellow `#F5B900` on Ivory `#F7F5EF`: **1.63:1** — **fails** AA for text and non-text UI; use only as a decorative fill or accent bar with adjacent charcoal text, never for text, icons, focus rings, or control borders on ivory.
5. **Illustration in product UI:** used sparingly in onboarding, empty states, and occasional milestone surfaces — never in dense workflows, data tables, or error dialogs. "The Architect" never sits inside a button, input, or navigation item.
6. **Motion:** subtle, functional transitions only; respect `prefers-reduced-motion`; no decorative parallax, bouncing mascot, or glossy animation.

### 3.2 Surface patterns

| Surface | Visual treatment | Copy source |
|---|---|---|
| Empty state | Ivory canvas, restrained ink illustration (where appropriate), one heading + one body sentence + one action | `03_TONE_OF_VOICE\03-copy-library.md` §3 |
| Error state | Clear text label, cause, preserved-state statement, one remedy; icon + text, never color alone | §4.2 |
| 404 | Plain heading + explanation + two routes | §4.3 |
| Confirmation dialog | Neutral overlay, specific consequence, named confirm action | §5 |
| Onboarding | Sequential steps, step counter, progress without gamification | §2 |
| Billing | Plain table and explicit currency/date labels; no promotional color bursts | §6 |

---

## 4. Responsive and RTL Rules

### 4.1 Responsive breakpoints and behavior

Breakpoint values are owned by `04_DESIGN_TOKENS` / `06_PRODUCT_UI_FOUNDATIONS`; the following are behavioral requirements at every defined breakpoint:

- **320 px minimum width:** no horizontal scroll, no clipped headline, no overlapping illustration and text.
- **200% zoom (equivalent to 640 px CSS viewport at 1280 px width):** all content and controls remain reachable; no loss of state or information.
- **400% zoom / reflow:** single-column stacking with preserved reading order; complex tables may scroll within their own container with a clear label.
- **Touch targets:** meet platform accessibility minimums, with adequate spacing between adjacent controls.
- **Illustration scaling:** scale "The Architect" as a cohesive composition; never crop through the face, hoodie piping, or hands, and never stretch non-uniformly. Below the smallest approved breakpoint, hide the illustration entirely rather than shrinking it to unreadable detail.
- **Navigation collapse:** expose the language switch and primary action in the collapsed menu; never bury language selection more than one interaction deep.

### 4.2 RTL implementation gate

| Check | Requirement |
|---|---|
| Document direction | `dir="rtl"` and `lang="ar"` on Arabic root; `dir="ltr"` on code blocks, URLs, and Latin identifiers |
| Mirrored layout | Header, breadcrumbs, sidebars, step indicators, alignment, chevrons, and back/forward controls flip |
| Non-directional icons | Check, search, chart axes, play/pause do **not** flip |
| Typography | **95% Arabic point-size adjustment with unchanged line height** (IBM Type Scale rule, `03_TONE_OF_VOICE\02-writing-rules.md`) via `04_DESIGN_TOKENS` |
| Text expansion | Arabic and English both tested at worst-case string lengths (user-generated names, localized labels) |
| Mixed script | `<span dir="ltr">` around product descriptors in English, URLs, emails, API paths |
| Punctuation | Arabic `،` `؛` `؟` `« »` `.` used natively |
| Illustration | Locked identity never mirrored as a raw image flip; readable in-scene labels localized or removed |

---

## 5. Performance and Accessibility Gates

All gates are **release blockers** for the corporate site and any future product surface.

### 5.1 Performance

| Gate | Target | Measurement |
|---|---|---|
| Largest Contentful Paint (LCP) | ≤ 2.5 s on a standard mobile connection | Field / lab (Lighthouse or equivalent) |
| Interaction to Next Paint (INP) | ≤ 200 ms | Field data / lab interaction trace |
| Cumulative Layout Shift (CLS) | ≤ 0.1 | Lab load trace; reserve illustration dimensions to prevent shift |
| Illustration delivery | SVG or next-generation raster with explicit width/height, responsive `srcset`, lazy loading below the fold | Asset audit |
| Token delivery | Compiled CSS custom properties / platform token artifacts generated from `04_DESIGN_TOKENS`; no duplicate hex definitions | Static check |
| Font loading | Subset for required English + Arabic glyphs; `font-display: swap`; no invisible-text timeout | Network audit |

### 5.2 Accessibility (WCAG 2.2 AA baseline)

- [ ] Contrast: normal text ≥ 4.5:1, large text and UI components ≥ 3:1; verify `#F5B900` never used as text on ivory.
- [ ] Keyboard: all interactive elements reachable, visible focus indicator with sufficient contrast, logical focus order in both LTR and RTL, no keyboard traps.
- [ ] Screen readers: semantic landmarks, headings in order, `aria-label` for icon-only controls, `aria-live` for errors and status updates, `lang` attributes correct for mixed-language spans.
- [ ] Forms: persistent visible labels, programmatic error association, errors stated in text and not by color alone.
- [ ] Motion: `prefers-reduced-motion` honored; no essential information conveyed by animation.
- [ ] Zoom and reflow: 200% zoom and 400% reflow pass in both English and Arabic.
- [ ] Alternative text: meaningful and consistent across locales; describes scene meaning rather than repeating the locked character description on every asset.
- [ ] Touch: adequate target size and spacing on mobile.
- [ ] Legal and voice: accurate status notice in footer; no exclamation marks, emoji, or unapproved strings.

---

## 6. Pre-Publish Sequence

1. Confirm copy from `03_TONE_OF_VOICE\03-copy-library.md` or approved equivalent (EN + AR).
2. Confirm "The Architect" asset from `05_ASSETS\illustration` with locked identity intact.
3. Confirm token-only styling from `04_DESIGN_TOKENS` and component patterns from `06_PRODUCT_UI_FOUNDATIONS`.
4. Run responsive, RTL, performance, and accessibility gates in both locales.
5. Run `08_GOVERNANCE\03-brand-checklist.md` and record sign-off per `08_GOVERNANCE\02-approval-workflow.md`.
