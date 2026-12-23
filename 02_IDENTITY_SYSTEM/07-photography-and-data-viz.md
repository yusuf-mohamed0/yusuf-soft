# Yusuf Soft — Photography & Data Visualization

> Version 1.0 · Canonical brand: **Yusuf Soft** · Arabic: **يوسف سوفت**
> Palette LOCKED: `#F5B900`, `#171717`, `#F7F5EF`, muted natural skin tones, restrained neutral gray. No blue, purple, red, neon, or multicolor gradients.

Benchmarks: **IBM Design Language** — Photography (`https://www.ibm.com/design/language/photography/overview`, `https://www.ibm.com/design/language/photography/tips-and-techniques`), Data Visualization (`https://www.ibm.com/design/language/data-visualization/overview`, `https://www.ibm.com/design/language/data-visualization/charts`, `https://www.ibm.com/design/language/data-visualization/design/basics`), Infographics / Infograms (`https://www.ibm.com/design/language/infographics/infograms`), Illustration (`https://www.ibm.com/design/language/illustration/overview/`), and Accessibility (`https://www.ibm.com/able/`). Contrast values follow WCAG 2.2 (https://www.w3.org/TR/WCAG22/); color is never the sole encoding.

---

## 1. Photography direction — when allowed, when illustration wins

**Default: illustration wins.** Yusuf Soft's visual identity is built on contemporary premium editorial vector illustration mixed with sophisticated hand-drawn ink artwork — "The Architect" (`05_ASSETS/illustration/reference/Creative Tech Workspace Portrait.png`) is a locked branded asset. Use illustration for all brand-led storytelling: hero pages, launch announcements, careers, product narratives, social cards, and stationery.

**Photography is allowed only in these four cases:**
1. **Documentary / human proof:** event photography, team portraits, workshop documentation, or customer portraits where a real person's presence is the point. Never use stock "tech worker at laptop" scenes.
2. **Product-in-context screenshots:** real interface captures inside a device frame, with `#171717` bezel and `#D9D5CB` 1 px border, no glossy 3D tilt or neon reflection.
3. **Material texture studies:** close-ups of paper grain, ink on cotton stock, drafting pencils, or print proofs — strictly neutral/warm, desaturated, never blue- or neon-lit.
4. **Editorial reportage paired with the ink system:** a single photograph cropped to an asymmetric 7:5 frame, paired with a `3 px` `#F5B900` rule and charcoal display type.

**Photographic treatment (locked):**
- **Warm, low-saturation grade:** neutral highlights, warm midtones consistent with the muted natural skin tones of the illustration (`#CFA47F`, `#A87B58`, `#7D573C`), deep charcoal shadows approaching `#171717`. White balance 4800–5600 K; saturation −15% to −25%; no teal/orange "cinematic" split toning.
- **No blue, purple, red, or neon lighting, gels, or color casts.** Shoot or grade under neutral warm light.
- **Composition:** generous negative space, natural light, shallow-to-moderate depth of field, unstaged posture, balanced asymmetry. No dramatic rim glows, lens flares, or HDR punch.
- **Treatment:** optional subtle monochrome paper grain at ≤ 3% opacity and a 1 px `#171717` or `#D9D5CB` ink frame. No rounded-corner "social card" templates with drop shadows.
- **Photo + mascot:** never composite "The Architect" into a photograph, never place his image over a real person's face, and never recolor, redraw, or crop the source artwork. New scene poses, expressions, and environments are generated only through the locked prompt system in `05_ASSETS/illustration/prompts/` while identity, outfit, art direction, and palette stay absolute lock. Keep a `1x` (`64` symbol units) separation between the mascot and any lockup or photograph edge.
- **Accessibility:** provide descriptive `alt` text; ensure overlaid display text sits on a solid `#171717` or `#F7F5EF` plate (or a flat ≥ 85% opaque scrim in that same hue) so the text contrast meets `02-color-system.md`.

**Quick decision rule:** if the image is meant to *express an idea, product, or brand personality* → use the illustration system. If the image is meant to *prove a real event, real person, or real screen* → photography is permitted under the grade above.

---

## 2. Data visualization — palette restrictions

Charts use **only** tokens from `02-color-system.md`. No categorical rainbow palettes, no status red/green, no gradient fills, no 3D pie charts, no drop shadows, and no glow.

**Theme-aware accessible series palette** (all pairs ≥ 3:1 against their canvas for graphical objects):

| Series order | Light canvas `#F7F5EF` | Contrast | Dark canvas `#20201E` | Contrast | Pattern / shape cue (always required) |
| --- | --- | --- | --- | --- | --- |
| 1 (primary) | `#171717` Charcoal | 16.44:1 | `#F7F5EF` Ivory | 14.97:1 | Solid fill; circle marker |
| 2 (accent) | `#8A6700` Gold-800 line/ink or `#F5B900` fill with `#171717` 1 px outline + 45° ink hatch | 4.79:1 (ink) | `#F5B900` Gold | 9.19:1 | Diagonal hatch; triangle marker |
| 3 (neutral) | `#5E5B56` Gray-600 | 6.20:1 | `#9A968E` Gray-400 | 5.54:1 | Dotted stroke; square marker |
| 4 (warm tone) | `#7D573C` Skin deep | 5.84:1 | `#A87B58` Skin shade | 4.38:1 | Dashed stroke; diamond marker |
| 5 (light warm, dark only) | — (do not use on ivory; 3.42:1 fails graphical 3:1 for some contexts and reads too close to gold) | — | `#CFA47F` Skin base | 7.20:1 | Long-dash stroke; hollow marker |
| Grid / axis | `#D9D5CB` Gray-200 | 1.42:1 (decorative) | `#3D3C39` Gray-800 | 1.55:1 (decorative) | 1 px hairline; never carries data alone |

**Hard rules:**
1. **Never use `#F5B900` as a thin line or marker on ivory** (1.63:1). On light canvases, gold appears only as a flat bar/area fill with a charcoal 1 px edge or ink hatch, or draw the line in `#8A6700`. On dark canvases `#F5B900` may be used directly (9.19:1).
2. **Maximum 4 series per chart.** For 5+ categories, use small multiples or a ranked table — do not keep adding tones.
3. **Every series is encoded twice:** tone + one of solid / diagonal hatch / dotted / dashed, plus a distinct marker shape. Direct-label series on the chart where possible instead of relying on a distant legend.
4. **Color never carries status alone.** Pair any caution/error/success state with an icon and word (`Done`, `Attention`, `Blocked`) using the locked status rules in `02-color-system.md`.
5. **No invented data.** All examples in templates and brand collateral must be clearly labeled *(illustrative example)*; never present fabricated metrics as company facts.

---

## 3. Chart and graph rules

| Chart type | Specification |
| --- | --- |
| Bar / column | Flat fills, `0 px` corner radius (or `2 px` max), `8 px` minimum gap between bars, 1 px charcoal baseline, value labels in `body-sm` with `tabular-nums` |
| Line / area | `2.5 px` stroke, round joins, `8 px` markers with 2 px ivory/dark halo; area fill is `#F5B900` at 100% only on dark or `#FDF3D1` flat on light — **no translucent gradient wash** |
| Stacked bar | Ordered primary → accent → neutral → warm; 1 px `#F7F5EF`/`#20201E` divider between segments; each segment carries its hatch/pattern |
| Donut / ring | Avoid for > 3 slices; 24 px ring thickness, 2 px canvas-colored separators, direct percentage labels with `tabular-nums`; no 3D extrusion or exploded slices |
| Scatter / bubble | Solid charcoal and hatched gold only; marker sizes on an 8 px grid; bubble area (not radius) encodes value |
| Table / heatmap | Use ink density from the ivory → gold-100 → gold-200 → gold-300 ramp for magnitude on light (with charcoal text always), never a hue ramp; include numeric values in every cell |
| Gauge / progress | 8 px track in `#EDEAE2` (light) / `#2A2A28` (dark), 8 px fill in `#171717` (light) / `#F5B900` (dark) with 1 px charcoal edge on light; always show numeric percentage |

**Typography in charts:** axis and tick labels `caption` (12 px Latin / 11.4 px Arabic), `tabular-nums`, `{semantic.color.text-secondary}`; chart titles `heading-sm`; units and source notes in `caption` below the plot. Both axes start at zero for bar/column charts; never truncate a bar baseline.

---

## 4. Editorial infographic style

Infographics extend the illustration language rather than looking like dashboard widgets:

- **Paper ground:** `#F7F5EF` with subtle grain (≤ 3%), framed by a `1 px` `#D9D5CB` rule or intentionally unframed with wide `48–64 px` margins.
- **Ink linework:** `2.5–4.5 px` organic charcoal contours around figure blocks, flat `#F5B900` color blocking for the highlighted datum, and `2 px` motion strokes connecting steps.
- **Composition:** asymmetric `7:5` split — large display number or statement on one side, explanatory chart or diagram on the other, with one editorial motif (`motif-lightbulb.svg`, `motif-arrow.svg`, `motif-triangle.svg`) anchoring a corner at ≥ `64 px` clear space.
- **Annotation:** hand-inked leader lines with round terminals, `2 px` stroke, pointing to a single highlighted insight; annotations set in `body-sm` or `caption`, never over the data ink.
- **Numbers:** display figures in Space Grotesk 700 (`display-md` or `display-lg`), `#171717` on light / `#F7F5EF` on dark; the single hero figure may sit on a `#F5B900` plate with `#171717` ink (10.09:1).
- **Bilingual parity:** Arabic and English infographics share identical geometry; Arabic text uses `dir="rtl"`, the 95% type scale, unchanged line-heights, zero letter-spacing, and mirrored arrow direction. Numbers remain LTR and tabular.
- **Never:** multicolor icons, gradient bars, 3D charts, decorative clip-art, or more than one yellow highlight per infographic.

---

## 5. Validation checklist

- [ ] Every color used is a token from `04_DESIGN_TOKENS/tokens.json`; no blue/purple/red/neon/gradients.
- [ ] Every series meets ≥ 3:1 against its canvas and is paired with a pattern or marker shape.
- [ ] No `#F5B900` thin strokes or text on ivory; all text on yellow is `#171717`.
- [ ] Photography (if any) meets the warm, low-saturation grade and never includes blue/red/neon lighting.
- [ ] "The Architect" is unaltered, uncropped into a new pose, unrecolorable, and paired with the wordmark.
- [ ] Chart data is real or explicitly labeled *(illustrative example)*.
- [ ] Legend, labels, and alt text convey the same information as color.
