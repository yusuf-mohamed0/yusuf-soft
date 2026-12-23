# Yusuf Soft — Iconography

> Version 1.0 · Canonical brand: **Yusuf Soft** · Arabic: **يوسف سوفت**
> Art direction: refined black ink outlines with varying line weight, organic imperfect contours, flat color blocking, subtle paper grain, generous negative space. No 3D, no gloss, no gradients, no photorealism.

Benchmark: **IBM Design Language — Iconography** three-tier taxonomy of **UI icons**, **app icons**, and **pictograms**, with principles of precision, clarity, ease, and purpose-fit (`https://www.ibm.com/design/language/iconography/overview/`, UI icons `https://www.ibm.com/design/language/iconography/overview/ui-icons/design`, app icons `https://www.ibm.com/design/language/iconography/overview/app-icons/design`, pictograms `https://www.ibm.com/design/language/iconography/overview/pictograms/design`; foundation index `https://www.ibm.com/design/language/`). Small-space and chip conventions follow Linear (`https://linear.app/brand`) and Supabase (`https://supabase.com/brand`).

---

## 1. Three-tier taxonomy

| Tier | Master artboard | Live area | Stroke | Corner radius | Where used | Accent allowed? |
| --- | --- | --- | --- | --- | --- | --- |
| **Tier 1 — UI icons** | `24 × 24 px` (export @1×/@2×/@3×) | `20 × 20 px` (2 px keyline padding) | **1.75 px** uniform, round caps and joins; `1.5 px` only at 16 px optical size | `2 px` on outer corners; `1 px` on internal details | Navigation, buttons, form controls, toolbars, status, tables | Rarely: `#F5B900` as a flat filled backing plate behind `#171717` ink, or as a single fill accent ≤ 20% of area |
| **Tier 2 — App icons** | `64 × 64 px` master (export `1024, 512, 180, 120, 96, 64, 32` px) | `48 × 48 px` inside tile (8 px inset) | **3 px** at 64 px master, round caps; proportional when scaled | `12 px` outer tile radius (18.75% of side), `3 px` internal corner radius | Product tiles *(illustrative example)*, OS dock, desktop shortcuts, favicon/chip | Yes: `#F5B900` circular signature dot on `#171717` tile with `#F7F5EF` ink, exactly as `yusuf-soft-favicon.svg` |
| **Tier 3 — Editorial pictograms & motifs** | `128 × 128 px` (scales to posters, slides, web heroes) | `112 × 112 px` (8 px margin) | **Variable 2.5–4.5 px** hand-ink contour: 4.5 px primary silhouette, 3 px secondary detail, 2 px motion stroke; slightly imperfect Bézier contours | Organic (hand-drawn, not mechanically filleted) | Hero illustrations, section dividers, slide decoration, stationery, social cards | Yes: `#F5B900` flat color blocking on lightbulb glass, rocket nose/fins, triangles, and halo; never a gradient |

**Never mix tiers in one row.** A 24 px UI icon must not be enlarged to 128 px as a hero graphic (its fine 1.75 px stroke looks mechanical and thin); a 128 px editorial motif must not be shrunk to 24 px (its variable contour and grain collapse). Use the appropriate tier for the size.

---

## 2. 24 px grid specification (Tier 1)

- **Canvas:** `24 × 24 px`, transparent. All geometry aligns to a **2 px sub-grid**; 1 px half-steps permitted only for diagonal endpoints and optical centering.
- **Keyline:** 2 px on every side → `20 × 20 px` live area. No ink may touch the `0` or `24` edge except intentional full-bleed container backgrounds.
- **Stroke:** `1.75 px`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"` for line icons. Filled variants use `#171717` (light) / `#F7F5EF` (dark) with 1 px negative-space gaps.
- **Corner radius:** `2 px` outer; `1 px` inner elbows.
- **Optical balancing:** circular elements 18–20 px, square elements 18 × 18 px, tall elements 20 px high; diagonals 19–20 px tip-to-tip. Align visual mass, not just bounding boxes.
- **Contrast:** stroke color is `{semantic.color.text-primary}` (16.44:1 on light canvas, 14.97:1 on dark canvas). Yellow `#F5B900` **never** serves as a 1.75 px stroke on ivory (1.63:1, fails 3:1 non-text). When yellow is needed on light, fill a rounded plate `20 × 20 px` with `#F5B900` and draw the ink glyph inside in `#171717` (10.09:1).
- **Stroke weight tokens:** `stroke.ui = 1.75px`, `stroke.ui-small = 1.5px` (16 px optical), `stroke.app = 3px` at 64 master, `stroke.ink-primary = 4px`, `stroke.ink-detail = 3px`, `stroke.ink-motion = 2px` at 128 master.

---

## 3. Yellow accent rules

1. **Yellow is the signature, not the default ink.** In Tier 1, at most one accent element per icon and only when the icon is selected, active, or an emphasis callout.
2. **On light surfaces:** `#F5B900` is a **flat fill** paired with `#171717` ink or bordered by `#8A6700` (4.79:1 on ivory) when it must define an edge. Never a thin yellow outline on ivory.
3. **On dark surfaces:** `#F5B900` may be used as a stroke or fill directly (9.19:1 on `#20201E`), paired with `#F7F5EF` ink.
4. **No yellow text inside icons** and no yellow-on-ivory transparent states.
5. **No gradients, opacities below 100%, drop shadows, or outer glows** on any icon or motif. Flat ink and flat yellow only.
6. **Paper grain** (≤ 3% monochrome noise) may be applied only to Tier 3 motifs on large print/hero placements; never to Tier 1 UI icons.

---

## 4. Motif library — derived from "The Architect"

The locked illustration `05_ASSETS/illustration/reference/Creative Tech Workspace Portrait.png` contains the source vocabulary. Motifs are **original, simplified editorial ink derivatives** — they do not crop, trace, or recolor the mascot, and they never replace the wordmark. All files live in `05_ASSETS/brand-marks/` with `viewBox="0 0 128 128"`, `<title>`, and `<desc>`.

| File | Source in illustration | Construction | Accent | Typical use |
| --- | --- | --- | --- | --- |
| `motif-lightbulb.svg` | Yellow lightbulb above the character's left shoulder | Organic bulb silhouette, 4.5 px charcoal ink contour, 3 px curved filament, three radiating 2 px ticks | `#F5B900` flat bulb fill | Ideas, strategy, insight callouts |
| `motif-code.svg` | Tilted browser window with `</>` and two gray lines | Slightly rotated rounded window, charcoal header bar with three dots, 4.5 px `</>` ink glyph, two `#D9D5CB` rule lines | `#F5B900` first header dot | Engineering, documentation, API sections |
| `motif-rocket.svg` | Rocket lifting off at upper right, yellow nose and fins | Ivory body, charcoal 4.5 px contour, black porthole, yellow nose cone and fins, two yellow motion streaks | `#F5B900` nose, fins, streaks | Launch, release notes, momentum |
| `motif-triangle.svg` | Scattered yellow and black triangles | Two asymmetric flat triangles, one `#F5B900`, one `#171717`, with a subtle 2 px motion tick | `#F5B900` | Editorial rhythm, section transitions, slide corners |
| `motif-arrow.svg` | Expressive ink motion strokes and scribble loops | Hand-drawn forward arrow with tapered ink shaft, 2 px trailing motion strokes, small yellow triangular head accent | `#F5B900` arrowhead accent | Direction, progression, next-step cues, RTL mirroring |

**Composition rule for motifs:** place one motif per editorial region with ≥ `64 px` clear space (1× the symbol height from `01-logo-system.md`). Motifs never touch body copy, never cluster more than two in a single module, and are always used at their locked colors — do not recolor, outline, or animate them with spin/bounce effects.

---

## 5. Do / Don't

| Do | Don't |
| --- | --- |
| Pick the tier by placement size: UI 24 / app 64 / pictogram 128 | Enlarge a 24 px UI icon into a hero graphic or shrink a motif into a toolbar |
| Keep a 2 px keyline on 24 px icons and an 8 px inset on 64 px app icons | Let strokes touch the artboard edge or crowd adjacent labels |
| Use `#171717` ink on light and `#F7F5EF` ink on dark | Use `#F5B900` as a thin stroke on ivory (1.63:1 — fails) |
| Pair yellow as a flat fill with charcoal ink on light surfaces | Apply gradients, neon glow, shadows, or opacity fades to icons |
| Align icons optically to the 8 px baseline grid | Mix rounded and square corner treatments inside one icon set |
| Mirror directional arrows in RTL layouts; keep the Y symbol and mascot unmirrored | Mirror the Yusuf Soft symbol or "The Architect" for Arabic |
| Provide a text label or `aria-label` for every functional icon | Rely on an icon alone to carry meaning without a label or accessible name |
| Keep motifs in their locked charcoal / ivory / yellow palette | Recolor motifs to blue, red, green, or skin tones, or add extra hues |
| Use one accent element per UI icon at most | Fill an entire UI icon set with yellow |

---

## 6. Accessibility and export

- Functional icons include `aria-hidden="true"` when accompanied by visible text, and an accessible name (`aria-label`, `<title>`) when standalone.
- Touch targets for icon-only controls are **48 × 48 px** minimum (32 × 32 px absolute floor for dense desktop toolbars), with the 24 px glyph centered.
- Tier 1 exports: SVG (master, `<title>` + `<desc>`, no external references) and PNG at `24, 48, 72 px` (RGBA, sRGB).
- Tier 2 exports: SVG master plus PNG at `1024, 512, 180, 120, 96, 64, 32 px`; iOS icons full-bleed square with no pre-applied rounding.
- Tier 3 exports: SVG (master) and PNG at `128, 256, 512, 1024 px` for slides, web, and print.
- Validate all SVGs as well-formed XML, with no embedded raster `<image>` tags and no external font or URL dependencies.
