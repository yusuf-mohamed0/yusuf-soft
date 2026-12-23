# Yusuf Soft — Layout, Grid & Motion

> Version 1.0 · Canonical brand: **Yusuf Soft** · Arabic: **يوسف سوفت**
> Grid foundation: **8 pt** (4 pt half-step for icon optical alignment and caption baselines).

Benchmarks: **IBM Design Language** — Layout (`https://www.ibm.com/design/language/layout/overview`, `https://www.ibm.com/design/language/layout/tips-and-techniques`), 2x Grid (`https://www.ibm.com/design/language/2x-grid`), Animation (`https://www.ibm.com/design/language/animation/overview/`, `https://www.ibm.com/design/language/animation/classic-principles/`), Accessibility (`https://www.ibm.com/able/`), and foundation index (`https://www.ibm.com/design/language/`); Linear breathing-room guidance (`https://linear.app/brand`). Motion also respects WCAG 2.2 SC 2.3.3 Animation from Interactions (`https://www.w3.org/TR/WCAG22/`).

---

## 1. The 8 pt grid

| Unit | Value | Use |
| --- | --- | --- |
| Base unit | **8 px** (`0.5rem`) | All spacing, heights, padding, gaps, and line-height results |
| Half-step | **4 px** (`0.25rem`) | Optical icon nudges, hairline inset, caption-to-rule gap only |
| Space scale (tokens) | `0, 4, 8, 16, 24, 32, 40, 48, 64, 80, 96, 128 px` | `space.0` … `space.128` in `04_DESIGN_TOKENS/tokens.json` |
| Baseline | 8 px | Every text line-height (16/24/32/40/48/64/80) is a multiple of 8 in both Latin and Arabic |

**Rule:** never use arbitrary spacing values (5 px, 13 px, 22 px) in production layout. The only permitted non-multiple of 8 is the 4 px half-step and the 1 px hairline border. Component heights are multiples of 8 (`40`, `48`, `56`, `64` px); interactive touch targets are **48 px** minimum.

---

## 2. Column and breakpoint system

| Breakpoint token | Range (CSS px) | Columns | Outer margin | Gutter | Max content width |
| --- | --- | --- | --- | --- | --- |
| `breakpoint.xs` | `0–639` | **4** | `16 px` | `16 px` | full width |
| `breakpoint.sm` | `640–959` | **8** | `24 px` | `24 px` | full width |
| `breakpoint.md` | `960–1279` | **12** | `32 px` | `24 px` | `1152 px` |
| `breakpoint.lg` | `1280–1599` | **12** | `48 px` | `32 px` | `1440 px` |
| `breakpoint.xl` | `≥ 1600` | **16** | `64 px` | `32 px` | `1600 px` |

**Column math:** `column width = (container width − (columns − 1) × gutter) / columns`. Example at `lg` (`1440 px`, 12 columns, `32 px` gutter): `(1440 − 11 × 32) / 12 = 90.67 px` per column. Use CSS Grid (`grid-template-columns: repeat(12, minmax(0, 1fr))`) rather than fixed pixel columns so text zoom and RTL mirroring reflow cleanly.

**Common spans (`md` / `lg`, 12 columns):**
- Full-bleed statement: `span 12`
- Editorial asymmetric split: `span 7 / span 5` or `span 8 / span 4`
- Reading column: `span 6`, offset 2 columns (`grid-column: 3 / span 6`), max `68ch`
- Card grid: `span 4` × 3 (desktop), `span 6` × 2 (sm), `span 4` × 1 (xs)

**RTL parity:** in `[dir="rtl"]`, column order and horizontal margins mirror automatically with logical properties (`margin-inline`, `padding-inline`, `inset-inline`). **Never mirror the Y symbol, the wordmark, or "The Architect"** — only layout direction, arrows, and reading flow.

---

## 3. Composition and negative space

1. **Generous negative space is a brand signature.** Hero and editorial layouts reserve **≥ 40% empty canvas**; card and UI densities may rise to 25–30% whitespace but never below 20%.
2. **One dominant anchor per viewport.** Choose one of: oversized display line, "The Architect" illustration, or a single yellow accent plate. Never two competing focal points at equal weight.
3. **Asymmetric balance, not centered symmetry.** Default editorial splits are **7:5** and **2:3** with the heavier ink mass offset from center and counterbalanced by a small yellow motif or a thin rule in the opposite quadrant.
4. **Diagonal flow.** The illustration's motion strokes, tilted browser window, and scattered triangles create a rising left-to-right diagonal. Echo this with staggered vertical offsets of `24–48 px` between adjacent modules or a single angled motif — never rotate text or body copy. In RTL, diagonal flow rises right-to-left.
5. **Controlled overlap.** A motif or yellow disc may overlap a solid charcoal/ivory plate by **16–32 px**, provided it never crosses body text, the logo clear space (`0.5x`), or a focus ring. Overlap is limited to one instance per composition.
6. **Ink rules as structure.** Use `1 px` `#D9D5CB` (light) / `#3D3C39` (dark) hairlines to divide modules, and a `3 px` or `8 px` `#F5B900` accent rule to mark a section break. No boxed-everything grids; let some sections sit on bare canvas with only a rule above.
7. **Margins and outer frame.** Desktop outer margins are `48–64 px` so the composition reads as an editorial spread, not a dashboard. Full-bleed color fields are allowed for a single hero band or footer plate.

---

## 4. Motion principles

Motion should feel like **ink settling on paper**: decisive, brief, and grounded — never bouncy, floaty, or decorative for its own sake. One well-timed entrance per view beats scattered micro-interactions.

| Token | Duration | Easing token | Cubic Bézier | Use |
| --- | --- | --- | --- | --- |
| `motion.duration.instant` | `120 ms` | `motion.easing.standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Hover color, focus ring, toggle state |
| `motion.duration.fast` | `200 ms` | `motion.easing.standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Button press, menu open, tooltip |
| `motion.duration.base` | `320 ms` | `motion.easing.ink-settle` | `cubic-bezier(0.2, 0, 0, 1)` | Card reveal, drawer, theme switch, accordion |
| `motion.duration.slow` | `480 ms` | `motion.easing.ink-settle` | `cubic-bezier(0.2, 0, 0, 1)` | Editorial hero entrance, illustrated panel |
| `motion.duration.hero` | `640 ms` | `motion.easing.ink-settle` | `cubic-bezier(0.2, 0, 0, 1)` | Single page-load signature reveal only |

**Orchestration rules:**
- **Stagger:** `60 ms` between sequential elements, maximum 4 elements (0–240 ms total delay). Beyond that, reveal groups together.
- **Entrance:** `opacity 0 → 1` plus `translateY 16 px → 0` (or `translateX 16 px` in RTL), never scale > 1.03 and never blur.
- **Scroll triggers:** reveal once at `threshold: 0.15` with `rootMargin: '0px 0px -48px 0px'`; no parallax on text, no scroll-jacking, no infinite looping animations.
- **Signature moment:** on first load, the yellow signature dot or a single `3 px` yellow rule draws in at `640 ms` while the display line settles — the one high-impact animated beat per page.
- **Illustration motion:** "The Architect" is static by default. A subtle `8 px` horizontal drift of a detached motif (not the character) over `480 ms` on hover is the maximum permitted movement.
- **Reduced motion (required):** under `@media (prefers-reduced-motion: reduce)`, set all durations to `0.01 ms`, disable transforms/staggers and scroll-triggered reveals, and show final states immediately. Also honor `forced-colors: active` by suppressing decorative transitions.
- **Performance:** animate only `opacity` and `transform`; never animate `width`, `height`, `top`, `left`, or `box-shadow` in production UI.

---

## 5. Editorial asymmetry rules — checklist

Before shipping any landing page, slide, or collateral, verify:

- [ ] Does the layout have **one** dominant focal point and ≥ 40% negative space?
- [ ] Is the primary split asymmetric (7:5, 8:4, or 2:3) rather than a centered 50:50 stack?
- [ ] Are all spacings from the 8 pt scale, and all line-heights on the 8 px baseline?
- [ ] Is `#F5B900` used as a deliberate accent rule, dot, or plate — covering < 10% of the light canvas?
- [ ] Does the ink outline / yellow flat-block hierarchy match the art direction (no gradients, shadows, or 3D)?
- [ ] Does the Arabic version mirror flow while leaving the logo and mascot unmirrored, with 95% type sizing and unchanged line-heights?
- [ ] Is there at most one animated entrance with ≤ 4 staggered steps, and a `prefers-reduced-motion` path?
- [ ] Do all interactive targets meet 48 px and all text/UI contrast pairs meet `02-color-system.md`?
