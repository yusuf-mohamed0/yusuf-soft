# 01 — Product UI Principles

> **Status:** v1.0 · 2026-12-23
> **Source of truth:** `04_DESIGN_TOKENS/tokens.json` (W3C DTCG 2025.10) → `tokens.css` → product code.
> **Scope:** Applies to every Yusuf Soft web app, dashboard, documentation site, CLI companion, and marketing surface. Product names in examples are "(illustrative example)".

---

## 1. The five principles

### 1.1 Clarity before cleverness
Every screen must answer: *What is this? What can I do? What happened?* Replace ornament with hierarchy. Use plain language (`03_TONE_OF_VOICE/02-writing-rules.md`), never jargon or exclamation marks in product UI.

### 1.2 One accent, used with intent
`#F5B900` is reserved for primary actions, active state, and the single most important signal in a view. If everything is yellow, nothing is. `#171717` carries structure and ink; `#F7F5EF` gives air. Status colors are the only functional exception and must be paired with icon + text (never color alone).

### 1.3 Editorial rhythm
Borrow from the illustration system: generous negative space, balanced asymmetry, thin ink rules, restrained texture, and confident typographic contrast. Content density is adjustable (comfortable / compact) but whitespace is never deleted to "fit more".

### 1.4 Bilingual by construction (EN + AR / RTL)
Arabic is a first-class target, not a translation pass. Build with logical CSS properties (`margin-inline`, `inset-inline-start`, `border-inline-start`), `dir="auto"` on user content, and bidirectional isolation (`unicode-bidi: isolate`) for mixed strings. Per IBM Type Scale, Arabic point size is 95% of Latin with the **same line-height**; increase line-height only if a specific Arabic font requires it after visual review. Never mirror illustrations or icons with inherent direction (arrows, play, check marks, progress direction) except with an approved RTL variant.

### 1.5 Accessible by default
- WCAG 2.2 AA minimum (4.5:1 body text, 3:1 large text and UI components); AAA where practical.
- Visible focus ring on every interactive element: `2px solid #171717` with `2px` offset on light surfaces; `#F5B900` ring on dark surfaces.
- Minimum touch target `44×44px` (pointer: coarse) and `32×32px` (pointer: fine); 8px minimum spacing between adjacent targets.
- Respect `prefers-reduced-motion: reduce` (remove transforms/parallax; keep opacity ≤150ms).
- Every input has a persistent visible label (placeholder is never a label), programmatic description for errors, and `aria-live="polite"` for async status.

---

## 2. Layout foundations

| Token | Value | Use |
|---|---|---|
| Base unit | `8px` (4px half-step) | All spacing, sizing, and type rhythm |
| Content max-width | `1200px` (marketing) / `1440px` (app shell) | Prevents unreadable line lengths |
| Reading measure | `60–75ch` Latin / `45–60ch` Arabic | Body copy columns |
| Breakpoints | `640 / 768 / 1024 / 1280 / 1536px` | Mobile-first, `min-width` |
| Border width | `1px` structural, `2px` emphasis | Ink-rule aesthetic |
| Radii | `0` editorial surfaces, `4px` controls, `8px` cards, `999px` pills | Restrained; never glossy/soft-blob |
| Elevation | Prefer 1px ink borders over shadows; shadow only for floating layers | Keeps editorial flatness |

---

## 3. Motion

| Property | Value | Notes |
|---|---|---|
| Instant | `0ms` | Toggles, state without movement |
| Fast | `120ms cubic-bezier(0.2, 0, 0, 1)` | Hover, focus, pressed |
| Base | `200ms cubic-bezier(0.2, 0, 0, 1)` | Dropdowns, drawers, tab switches |
| Deliberate | `320ms cubic-bezier(0.2, 0, 0, 1)` | Page transitions, hero reveal |
| Reduced motion | `0ms` transform, `≤150ms` opacity | `prefers-reduced-motion` |

No bounce, spring overshoot, parallax of the mascot, or animated gradients. Motion communicates state, never decoration.

---

## 4. Content and data rules

- **Empty states:** explain what will appear, why it is empty, and offer one clear next action. Reuse `03_TONE_OF_VOICE/03-copy-library.md`.
- **Loading:** skeleton only when wait >300ms; otherwise keep prior content with a subtle progress indicator.
- **Errors:** state what happened, what was preserved, and the exact recovery step. Never blame the user; never expose stack traces.
- **Destroy actions:** name the object, require explicit confirmation, offer undo where possible.
- **Charts:** brand palette only, direct labels over legends, pattern/shape + text alongside color, no 3D or pie charts >5 slices (see `02_IDENTITY_SYSTEM/07-photography-and-data-viz.md`).

---

## 5. Governance

- Consume CSS variables from `04_DESIGN_TOKENS/tokens.css`; **no raw hex values in product components** except in the token file itself.
- Any new component pattern must be reviewed against `08_GOVERNANCE/03-brand-checklist.md` before release.
- Component library versioning follows SemVer in `08_GOVERNANCE/CHANGELOG.md`.
