# Yusuf Soft — Color System

> Version 1.0 · Canonical brand: **Yusuf Soft** · Arabic: **يوسف سوفت**
> Palette is **LOCKED**: Warm Golden Yellow `#F5B900`, Deep Charcoal Black `#171717`, Soft Ivory White `#F7F5EF`, muted natural skin tones, restrained neutral gray.

Values are specified in HEX, sRGB, HSL, and OKLCH (D65, CSS Color 4). OKLCH and contrast ratios are computed from the sRGB values, not approximated. Tokens follow the W3C Design Tokens Community Group **Format Module 2025.10** (`https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/`); the authoritative machine-readable source is `04_DESIGN_TOKENS/tokens.json`, with CSS custom properties in `04_DESIGN_TOKENS/tokens.css`.

Benchmark reference for four-space color tables and "do not repaint the logo with these values": Supabase Brand (https://supabase.com/brand). Accessibility thresholds follow WCAG 2.2 (https://www.w3.org/TR/WCAG22/): 4.5:1 normal text, 3:1 large text (≥ 24 px regular or ≥ 18.66 px bold) and non-text UI components/graphical objects, 7:1 for AAA normal text.

---

## 1. The three locked anchors

| Role | Name | HEX | RGB | HSL | OKLCH | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Primary accent | Warm Golden Yellow | `#F5B900` | `rgb(245 185 0)` | `hsl(45.3 100% 48.0%)` | `oklch(81.8% 0.168 84.9)` | Accent, highlight, ink-piping echo, primary CTA fill, focal dot |
| Dominant | Deep Charcoal Black | `#171717` | `rgb(23 23 23)` | `hsl(0 0% 9.0%)` | `oklch(20.5% 0 0)` | Primary ink, dark canvas, outlines, body text on light |
| Background | Soft Ivory White | `#F7F5EF` | `rgb(247 245 239)` | `hsl(45.0 33.3% 95.3%)` | `oklch(97.0% 0.008 91.5)` | Light canvas, reversed ink on dark, paper ground |

**Hierarchy rule:** Charcoal dominates (structure, type, outlines), ivory provides breathing room, and golden yellow appears sparingly — as a deliberate signature, never as a background for entire pages or large text blocks. On light mode the yellow accent area should stay under ~10% of the viewport; on dark mode under ~12%.

---

## 2. Full tokenized palette

### 2.1 Golden yellow ramp — tonal steps of the locked accent (no new hues)

| Token path | HEX | RGB | HSL | OKLCH | Role |
| --- | --- | --- | --- | --- | --- |
| `color.brand.gold-100` | `#FDF3D1` | `rgb(253 243 209)` | `hsl(46.4 91.7% 90.6%)` | `oklch(96.3% 0.046 93.5)` | Soft highlight wash, selected row tint |
| `color.brand.gold-200` | `#FBE4A0` | `rgb(251 228 160)` | `hsl(44.8 91.9% 80.6%)` | `oklch(92.2% 0.089 91.6)` | Subtle callout surface, editorial band |
| `color.brand.gold-300` | `#F8CF55` | `rgb(248 207 85)` | `hsl(44.9 92.1% 65.3%)` | `oklch(86.8% 0.145 90.3)` | Hover/active accent tint, large display fill on dark |
| `color.brand.gold` | `#F5B900` | `rgb(245 185 0)` | `hsl(45.3 100% 48.0%)` | `oklch(81.8% 0.168 84.9)` | **Locked primary accent** |
| `color.brand.gold-600` | `#C99400` | `rgb(201 148 0)` | `hsl(44.2 100% 39.4%)` | `oklch(69.9% 0.144 82.9)` | Accent border / icon on dark surface (6.00:1 on `#20201E`) |
| `color.brand.gold-700` | `#9C7400` | `rgb(156 116 0)` | `hsl(44.6 100% 30.6%)` | `oklch(58.3% 0.120 84.4)` | Large-text gold on light (3.92:1, large/UI only) |
| `color.brand.gold-800` | `#8A6700` | `rgb(138 103 0)` | `hsl(44.8 100% 27.1%)` | `oklch(53.5% 0.110 85.1)` | **Accessible gold text on ivory** (4.79:1) and gold-100 (4.70:1) |

### 2.2 Neutral gray ramp — restrained, warm, near-achromatic

| Token path | HEX | RGB | HSL | OKLCH | Role |
| --- | --- | --- | --- | --- | --- |
| `color.neutral.gray-100` | `#EDEAE2` | `rgb(237 234 226)` | `hsl(43.6 23.4% 90.8%)` | `oklch(93.7% 0.011 89.7)` | Elevated light surface, subtle fill |
| `color.neutral.gray-200` | `#D9D5CB` | `rgb(217 213 203)` | `hsl(42.9 15.6% 82.4%)` | `oklch(87.3% 0.014 88.7)` | Hairlines, dividers, print rules |
| `color.neutral.gray-300` | `#B9B4AA` | `rgb(185 180 170)` | `hsl(40.0 9.7% 69.6%)` | `oklch(77.1% 0.015 84.6)` | Disabled borders, illustration linework |
| `color.neutral.gray-400` | `#9A968E` | `rgb(154 150 142)` | `hsl(40.0 5.6% 58.0%)` | `oklch(67.4% 0.012 84.6)` | Secondary ink on dark (6.08:1 on `#171717`) |
| `color.neutral.gray-500` | `#6E6B66` | `rgb(110 107 102)` | `hsl(37.5 3.8% 41.6%)` | `oklch(52.9% 0.009 80.7)` | Non-text UI on any light surface; text only on base ivory (4.87:1) |
| `color.neutral.gray-600` | `#5E5B56` | `rgb(94 91 86)` | `hsl(37.5 4.4% 35.3%)` | `oklch(47.2% 0.009 80.7)` | **Secondary body text on light** (6.20:1 on ivory, 5.62:1 on gray-100) |
| `color.neutral.gray-800` | `#3D3C39` | `rgb(61 60 57)` | `hsl(45.0 3.4% 23.1%)` | `oklch(35.6% 0.005 91.5)` | Dark hairline, elevated dark border |
| `color.neutral.gray-900` | `#262624` | `rgb(38 38 36)` | `hsl(60.0 2.7% 14.5%)` | `oklch(26.8% 0.004 106.6)` | Raised dark surface |
| `color.neutral.charcoal` | `#171717` | `rgb(23 23 23)` | `hsl(0 0% 9.0%)` | `oklch(20.5% 0 0)` | **Locked dominant** |
| `color.neutral.ivory` | `#F7F5EF` | `rgb(247 245 239)` | `hsl(45.0 33.3% 95.3%)` | `oklch(97.0% 0.008 91.5)` | **Locked background** |
| `color.surface.dark-canvas` | `#20201E` | `rgb(32 32 30)` | `hsl(60.0 3.2% 12.2%)` | `oklch(24.3% 0.004 106.7)` | Dark-mode canvas |
| `color.surface.dark-raised` | `#2A2A28` | `rgb(42 42 40)` | `hsl(60.0 2.4% 16.1%)` | `oklch(28.4% 0.004 106.6)` | Dark-mode card / panel |

### 2.3 Illustration skin tones — sampled from "The Architect"

These are **illustration-only** flat color blocks and shading steps. They are never UI text colors, chart series, or logo colors.

| Token path | HEX | RGB | HSL | OKLCH | Role |
| --- | --- | --- | --- | --- | --- |
| `color.skin.highlight` | `#E0BD9E` | `rgb(224 189 158)` | `hsl(28.2 51.6% 74.9%)` | `oklch(82.1% 0.058 63.4)` | Lit plane of face / hands |
| `color.skin.base` | `#CFA47F` | `rgb(207 164 127)` | `hsl(27.8 45.5% 65.5%)` | `oklch(74.9% 0.071 62.1)` | Base skin fill |
| `color.skin.shade` | `#A87B58` | `rgb(168 123 88)` | `hsl(26.2 31.5% 50.2%)` | `oklch(61.9% 0.075 58.7)` | Form shadow / stubble |
| `color.skin.deep` | `#7D573C` | `rgb(125 87 60)` | `hsl(24.9 35.1% 36.3%)` | `oklch(49.1% 0.064 56.0)` | Deep contour shadow (5.84:1 on ivory) |

---

## 3. Semantic roles and surface hierarchy

Semantic tokens are aliases to the primitives above (DTCG `{...}` curly-brace references) and switch by theme.

| Semantic alias | Light (`:root`) | Dark (`[data-theme="dark"]`) | Purpose |
| --- | --- | --- | --- |
| `semantic.color.canvas` | `{color.neutral.ivory}` `#F7F5EF` | `{color.surface.dark-canvas}` `#20201E` | Page background |
| `semantic.color.surface-raised` | `{color.neutral.gray-100}` `#EDEAE2` | `{color.surface.dark-raised}` `#2A2A28` | Cards, panels, dropdowns |
| `semantic.color.surface-inverse` | `{color.neutral.charcoal}` `#171717` | `{color.neutral.ivory}` `#F7F5EF` | Inverted callout blocks |
| `semantic.color.text-primary` | `{color.neutral.charcoal}` `#171717` | `{color.neutral.ivory}` `#F7F5EF` | Headings, body, labels |
| `semantic.color.text-secondary` | `{color.neutral.gray-600}` `#5E5B56` | `{color.neutral.gray-400}` `#9A968E` | Captions, metadata, helper copy |
| `semantic.color.text-accent` | `{color.brand.gold-800}` `#8A6700` | `{color.brand.gold}` `#F5B900` | Accent-colored text (AA-compliant in both themes) |
| `semantic.color.text-on-accent` | `{color.neutral.charcoal}` `#171717` | `{color.neutral.charcoal}` `#171717` | Text on `#F5B900` buttons/tags |
| `semantic.color.text-on-inverse` | `{color.neutral.ivory}` `#F7F5EF` | `{color.neutral.charcoal}` `#171717` | Text on surface-inverse |
| `semantic.color.accent` | `{color.brand.gold}` `#F5B900` | `{color.brand.gold}` `#F5B900` | Icons, strokes, focus rings, CTA fill, logo dot |
| `semantic.color.accent-subtle` | `{color.brand.gold-100}` `#FDF3D1` | `{color.neutral.gray-900}` `#262624` | Selected state tint |
| `semantic.color.border` | `{color.neutral.gray-200}` `#D9D5CB` | `{color.neutral.gray-800}` `#3D3C39` | Default hairline (1 px) |
| `semantic.color.border-strong` | `{color.neutral.gray-500}` `#6E6B66` | `{color.neutral.gray-400}` `#9A968E` | Input border, emphasis rule |
| `semantic.color.focus` | `{color.brand.gold-800}` `#8A6700` | `{color.brand.gold}` `#F5B900` | 2 px focus outline + 2 px offset |

**Surface hierarchy (4 elevation levels, no glow, no 3D):**
1. **Canvas** — flat `#F7F5EF` (light) / `#20201E` (dark); optional subtle paper grain at ≤ 3% opacity.
2. **Raised** — `#EDEAE2` / `#2A2A28` with a 1 px `#D9D5CB` / `#3D3C39` border.
3. **Inverse / emphasis** — `#171717` / `#F7F5EF`, used once per composition for a deliberate anchor.
4. **Accent plate** — `#F5B900` reserved for a single CTA, price highlight, or signature band; text on it is always `#171717`.

Do not stack translucent black or white overlays to create depth; use flat steps and 1 px ink rules instead, consistent with flat color blocking in the art direction.

---

## 4. WCAG 2.2 contrast ratios — computed key pairs

Ratios use the WCAG 2.2 relative-luminance formula on sRGB values. Grades: **AAA** ≥ 7.00 (normal text), **AA** ≥ 4.50 (normal text), **AA Large/UI** ≥ 3.00 (large text, icons, focus indicators, chart boundaries).

| Foreground | Background | Ratio | Grade | Approved use |
| --- | --- | --- | --- | --- |
| `#171717` Charcoal | `#F7F5EF` Ivory | **16.44:1** | AAA | Default light-mode text |
| `#F7F5EF` Ivory | `#171717` Charcoal | **16.44:1** | AAA | Default dark-mode text, reversed type |
| `#F7F5EF` Ivory | `#20201E` Dark canvas | **14.97:1** | AAA | Dark-mode body text |
| `#171717` Charcoal | `#F5B900` Gold | **10.09:1** | AAA | Text on yellow CTA / yellow highlight |
| `#F5B900` Gold | `#171717` Charcoal | **10.09:1** | AAA | Accent text, icons, focus on charcoal |
| `#F5B900` Gold | `#20201E` Dark canvas | **9.19:1** | AAA | Accent text/icons on dark canvas |
| `#F5B900` Gold | `#2A2A28` Dark raised | **8.10:1** | AAA | Accent icons on dark cards |
| `#D9D5CB` Gray-200 | `#20201E` Dark canvas | **11.14:1** | AAA | Borders / secondary decorative on dark |
| `#D9D5CB` Gray-200 | `#171717` Charcoal | **12.23:1** | AAA | Rules on charcoal |
| `#FDF3D1` Gold-100 | `#171717` Charcoal | **16.15:1** | AAA | Tinted light text on dark |
| `#171717` Charcoal | `#EDEAE2` Gray-100 | **14.91:1** | AAA | Text on raised light card |
| `#171717` Charcoal | `#F8CF55` Gold-300 | **11.99:1** | AAA | Text on yellow hover state |
| `#F7F5EF` Ivory | `#3D3C39` Gray-800 | **10.12:1** | AAA | Reversed text on dark border tone |
| `#171717` Charcoal | `#CFA47F` Skin base | **7.91:1** | AAA | Ink outline over flat skin fill |
| `#5E5B56` Gray-600 | `#F7F5EF` Ivory | **6.20:1** | AA | Secondary text on light canvas |
| `#5E5B56` Gray-600 | `#EDEAE2` Gray-100 | **5.62:1** | AA | Secondary text on raised card |
| `#171717` Charcoal | `#F8CF55` Gold-300 | **11.99:1** | AAA | CTA text on yellow tint |
| `#9A968E` Gray-400 | `#20201E` Dark canvas | **5.54:1** | AA | Secondary text on dark canvas |
| `#9A968E` Gray-400 | `#171717` Charcoal | **6.08:1** | AA | Secondary text on charcoal |
| `#8A6700` Gold-800 | `#F7F5EF` Ivory | **4.79:1** | AA | Gold text on light canvas |
| `#8A6700` Gold-800 | `#FDF3D1` Gold-100 | **4.70:1** | AA | Gold text on yellow wash |
| `#6E6B66` Gray-500 | `#F7F5EF` Ivory | **4.87:1** | AA | Secondary text / UI border on base ivory only |
| `#7D573C` Skin deep | `#F7F5EF` Ivory | **5.84:1** | AA | Deep illustration contour on ivory |
| `#C99400` Gold-600 | `#20201E` Dark canvas | **6.00:1** | AA | Gold icon/border on dark |
| `#F5B900` Gold | `#F7F5EF` Ivory | **1.63:1** | **Fail** | **Never use as text, icon, or UI boundary on ivory** |
| `#F7F5EF` Ivory | `#F5B900` Gold | **1.63:1** | **Fail** | **Never use white/ivory text or icons on gold** |
| `#6E6B66` Gray-500 | `#F5B900` Gold | **2.99:1** | **Fail** | Never use gray secondary text on gold |
| `#9C7400` Gold-700 | `#F7F5EF` Ivory | **3.92:1** | AA Large/UI | Large display text (≥ 24 px) or icons only |
| `#A87B58` Skin shade | `#F7F5EF` Ivory | **3.42:1** | Fail text / AA UI | Illustration fill only, not copy |

---

## 5. Accessibility rules

1. **Text on yellow is always `#171717`.** `#F5B900` against `#F7F5EF` is only 1.63:1; never set gold text on ivory or ivory text on gold. For gold-colored text on light, use `{semantic.color.text-accent}` = `#8A6700` (4.79:1).
2. **Color is never the sole carrier of meaning.** In forms, charts, status, and onboarding, pair every color cue with a text label, icon shape, or pattern. See `07-photography-and-data-viz.md`.
3. **Focus indicators:** 2 px solid `{semantic.color.focus}` with 2 px offset on all interactive elements; on `#F5B900` buttons use a 2 px `#171717` ring with 2 px offset. Both exceed 3:1 against adjacent colors.
4. **Non-text UI:** icons, input borders, and chart strokes must reach ≥ 3:1 against their background. `#F5B900` on ivory fails (1.63:1), so light-mode UI icons/strokes use `#171717` or `#8A6700` with yellow reserved as a **fill block** behind charcoal ink.
5. **Dark mode mapping is exact:** background `#171717` (or `#20201E` for canvas with `#171717` for inverse plates), foreground `#F7F5EF`, accent `#F5B900`. Never invert yellow to a different hue or dim it below 8:1 against the dark canvas.
6. **Paper grain and print texture** must stay ≤ 3% opacity so they do not reduce effective contrast; grain is decorative and never sits over small body text.
7. **Forced-colors / high-contrast mode:** let OS colors override decorative tints, keep borders ≥ 1 px, and never communicate state solely through a background fill.

---

## 6. Forbidden colors

**Never introduce:** blue (any hue, including "tech blue"), purple/violet, red/crimson/coral, green (including status green), orange outside the warm-gold ramp, teal/cyan, neon tones, or multicolor gradients. There are **no success/warning/error hue tokens**: status is expressed with `#171717` / `#F7F5EF` ink, `#F5B900` accent, neutral gray, and an explicit word or icon.

Also forbidden:
- Linear/rainbow gradients, duotone color ramps crossing hue families, and glow/neon shadows.
- Pure `#000000` or pure `#FFFFFF` in place of `#171717` / `#F7F5EF`.
- Any recoloring of the locked mascot "The Architect" or of the logo files.
- Using illustration skin tones as interface text, button fills, or chart series.

**Status encoding within the locked palette:**

| Status | Light mode | Dark mode | Required non-color cue |
| --- | --- | --- | --- |
| Success / complete | `#171717` ink + checkmark + `Done` | `#F7F5EF` ink + checkmark + `Done` | Icon + label |
| Caution / attention | `#F5B900` plate + `#171717` text + `!` | `#F5B900` plate + `#171717` text + `!` | Icon + label |
| Error / blocked | `#171717` 2 px border + `#8A6700` text + `×` | `#F7F5EF` 2 px border + `#F5B900` text + `×` | Icon + label, no red |
| Neutral / info | `#5E5B56` text + `i` | `#9A968E` text + `i` | Icon + label |
