# 02 — Component Tokens & Specifications

> **Status:** v1.0 · 2026-12-23
> **Implementation contract:** all values below map to `04_DESIGN_TOKENS/tokens.css` custom properties. Component markup in `03-starter-page.html` demonstrates the canonical patterns.

---

## 1. Color mapping (semantic)

| Semantic role | Light | Dark | Rule |
|---|---|---|---|
| `--ys-bg-canvas` | `#F7F5EF` | `#171717` | Page surface |
| `--ys-bg-surface` | `#FFFFFF` | `#212121` | Card / panel |
| `--ys-bg-subtle` | `#EFECE3` | `#2A2A2A` | Table header, code block, hover |
| `--ys-ink-primary` | `#171717` | `#F7F5EF` | Headings, body, ink outlines |
| `--ys-ink-secondary` | `#52524E` | `#B8B5AC` | Metadata, helper text |
| `--ys-ink-inverse` | `#F7F5EF` | `#171717` | Text on yellow / dark buttons |
| `--ys-accent` | `#F5B900` | `#F5B900` | Primary action, active indicator, single highlight |
| `--ys-accent-hover` | `#DDA400` | `#FFC72E` | Hover only — never a second brand color |
| `--ys-border` | `#171717` | `#454542` | Structural 1px ink rule |
| `--ys-border-subtle` | `#D6D2C6` | `#353533` | Low-emphasis dividers |

**Status colors** are functional, not brand palette; always pair with an icon and text label, and never use them as decorative accents: success `#2E7D4F`, warning `#B26A00`, danger `#B42318`, info `#3A5A78` (adjust for ≥4.5:1 on the chosen surface).

**Contrast check (computed):** `#171717` on `#F7F5EF` = 16.44:1 (AAA); `#171717` on `#F5B900` = 10.09:1 (AAA); `#52524E` on `#F7F5EF` = 7.20:1 (AAA); `#F7F5EF` on `#171717` = 16.44:1 (AAA); `#B8B5AC` on `#212121` = 7.85:1 (AAA). Note `#F5B900` on `#F7F5EF` = 1.63:1 — never use yellow text on ivory. Always re-verify any new pair before release.

---

## 2. Typography scale (8pt base)

| Role | Latin (px / line-height) | Arabic (95% px / same line-height) | Weight | Tracking |
|---|---|---|---|---|
| Display | 56 / 64 | 53 / 64 | 600 | `-0.03em` |
| H1 | 40 / 48 | 38 / 48 | 600 | `-0.02em` |
| H2 | 32 / 40 | 30 / 40 | 600 | `-0.015em` |
| H3 | 24 / 32 | 23 / 32 | 600 | `-0.01em` |
| H4 | 20 / 28 | 19 / 28 | 600 | `0` |
| Body L | 18 / 28 | 17 / 28 | 400 | `0` |
| Body | 16 / 24 | 15.2 / 24 | 400 | `0` |
| Body S | 14 / 20 | 13.3 / 20 | 400 | `0` |
| Label | 14 / 20 | 13.3 / 20 | 600 | `0.01em` |
| Caption | 12 / 16 | 11.4 / 16 | 500 | `0.02em` |
| Mono / Code | 14 / 22 | 14 / 22 | 400 | `0` |

Fonts: Latin `Space Grotesk` / `IBM Plex Sans` / `Inter` fallback stack; Arabic `IBM Plex Sans Arabic` / `Noto Sans Arabic` fallback stack; code `IBM Plex Mono` / `ui-monospace`. No paid font dependency.

---

## 3. Component specs

### 3.1 Buttons

| Variant | Background | Text | Border | Use |
|---|---|---|---|---|
| Primary | `--ys-accent` | `#171717` | `1px solid #171717` | Exactly one primary action per view/section |
| Secondary | transparent | `--ys-ink-primary` | `1px solid --ys-border` | Alternative actions |
| Ghost | transparent | `--ys-ink-primary` | none | Inline / toolbar actions |
| Destructive | transparent | `#B42318` | `1px solid #B42318` | Irreversible actions only |

- Sizes: `sm` 32px, `md` 40px, `lg` 48px height; horizontal padding `16 / 20 / 24px`; radius `4px`.
- Hover: primary → `--ys-accent-hover`; secondary/ghost → `--ys-bg-subtle`.
- Active: `translateY(1px)` (disabled under reduced motion).
- Focus: `outline: 2px solid var(--ys-ink-primary); outline-offset: 2px;`
- Disabled: `opacity: 0.48`, `cursor: not-allowed`, no hover; never rely on disabled alone — explain why in helper text.
- Loading: label stays visible, replace leading icon with spinner; `aria-busy="true"`, prevent double submit.

### 3.2 Text fields

- Height `40px` (`sm` 32, `lg` 48); `1px solid --ys-border`; radius `4px`; padding `0 12px`.
- Label always visible above field (`--ys-label`, 14px/20, 600); `for`/`id` paired; required marked with text `(required)` not only `*`.
- Focus: border `2px solid --ys-ink-primary` + `2px` outline offset; no glow.
- Error: `2px solid #B42318` + icon + text below (`--ys-caption`), `aria-invalid="true"`, `aria-describedby`.
- Success: 1px ink border + check icon + text; never green-filled background.
- Prefix/suffix icons sit inside with `inset-inline-start/end` logical properties.

### 3.3 Cards & panels

- Background `--ys-bg-surface`, `1px solid --ys-border`, radius `8px`, padding `24px` (mobile `16px`).
- No drop shadow in resting state; shadow only for overlays (`0 12px 32px rgb(23 23 23 / 0.12)`).
- Header / body / footer separated by `1px solid --ys-border-subtle`.
- Interactive cards: hover border → `--ys-ink-primary`, `120ms`; whole card is one link/button (no nested interactive controls).

### 3.4 Navigation

- Top bar `64px` height, `1px solid --ys-border-bottom`, sticky optional.
- Brand lockup respects clear space from `02_IDENTITY_SYSTEM/01-logo-system.md`; never stretch or recolor.
- Active item: `2px solid --ys-accent` underline on light surfaces (`inset-block-end`), plus `aria-current="page"`.
- Mobile: `≤768px` collapses to a single menu trigger; focus trapped in open drawer; `Escape` closes.

### 3.5 Alerts / toasts

- `1px solid --ys-border`, left/start accent bar `3px` (`inset-inline-start`), icon + headline + body + optional action.
- `role="status"` for informational/success; `role="alert"` for errors; toasts auto-dismiss only non-critical messages (≥6s), errors persist until dismissed.

### 3.6 Badges, tables, dialogs

- Badge: `12px/16`, 600, `1px solid --ys-border`, radius `999px`, padding `2px 10px`; yellow fill only for the single highest-priority state.
- Table: row height `48px` comfortable / `40px` compact; `1px solid --ys-border-subtle` row dividers; numeric columns align end (`text-align: end`), use logical properties for RTL; header sticky on scroll.
- Dialog: max-width `560px`, `1px solid --ys-border`, radius `8px`, scrim `rgb(23 23 23 / 0.56)`, focus trapped, `Escape` closes, focus returns to trigger.

---

## 4. RTL / Arabic implementation checklist

- [ ] `dir="rtl"` on `<html>` for Arabic; logical CSS everywhere (`margin-inline-*`, `padding-inline-*`, `border-inline-*`, `inset-inline-*`).
- [ ] Arabic type size = 95% of Latin, line-height unchanged (IBM rule).
- [ ] Icons with inherent direction (arrows, chevrons, play, progress) get approved RTL variants; non-directional icons are not mirrored.
- [ ] Illustrations are **not** mirrored; layout columns and negative space are rearranged instead.
- [ ] Bidi strings (code, emails, URLs, IDs) wrapped with `<bdi>` / `dir="ltr"` and `unicode-bidi: isolate`.
- [ ] Numerals policy documented per locale (Western digits default; Arabic-Indic digits only when locale explicitly requests).
- [ ] Visual QA at 360px, 768px, 1280px in both LTR and RTL.
