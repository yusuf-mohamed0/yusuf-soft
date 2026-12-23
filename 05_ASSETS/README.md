# Yusuf Soft — Asset Manifest

> Version 1.0 · Canonical brand: **Yusuf Soft** · Arabic: **يوسف سوفت**
> Palette LOCKED: Warm Golden Yellow `#F5B900`, Deep Charcoal Black `#171717`, Soft Ivory White `#F7F5EF`, muted natural skin tones, restrained neutral gray.

## Do not recolor or alter

**All files in `05_ASSETS/` are locked brand artwork.** Do not recolor, redraw, trace, outline, skew, rotate, crop, add gradients or shadows to, or combine them with other graphics without written brand-owner approval. Choose the correct variant for the **destination's background**, not for your browser or design-editor theme; preserve exact proportions and colors. This follows Vercel Geist Brands (`https://vercel.com/geist/brands`), Supabase Brand (`https://supabase.com/brand`), Linear Brand Guidelines (`https://linear.app/brand`), and Mailchimp Brand Assets (`https://mailchimp.com/about/brand-assets/`).

The character in `illustration/reference/Creative Tech Workspace Portrait.png` is a **locked branded asset named "The Architect"** (black hoodie with thin yellow piping, black trousers, very short cropped black hair, elongated oval face, subtle mustache/stubble). The reference PNG itself is never edited, recolored, redesigned, or cropped, and the character is never used as a logo replacement. **For new scene generations**, pose, body position, facial expression, scene composition, and surrounding objects may change while identity, outfit, art direction, and palette remain ABSOLUTE LOCK — see `02_IDENTITY_SYSTEM/04-illustration-system.md` and the ready-to-paste prompts in `illustration/prompts/`. When shown as a brand signature, **always pair him with the Yusuf Soft wordmark** with `1x` (64 symbol units) separation. No domain or trademark registration or clearance is asserted.

---

## Which file to use — decision rules

1. **Browser tab, OS app tile, avatar chip, rounded-square slot** → `logo/yusuf-soft-favicon.svg`. Do not place on `#171717`.
2. **One ink available (single-color print, emboss, foil, monochrome UI)** → light background: `logo/yusuf-soft-monochrome-black.svg`; dark background: `logo/yusuf-soft-monochrome-white.svg`.
3. **Width ≥ 184 px digital / ≥ 40 mm print** → full lockup: light background (`#F7F5EF`, white, light neutral, light skin tone) `logo/yusuf-soft-lockup-light.svg`; dark background (`#171717`, charcoal, dark photograph) `logo/yusuf-soft-lockup-dark.svg`.
4. **Constrained space (24–183 px)** → symbol: light background `logo/yusuf-soft-symbol-light.svg`; dark background `logo/yusuf-soft-symbol-dark.svg`. Prefer the full lockup whenever it fits.
5. **Editorial motif / visual accent** → `brand-marks/motif-*.svg` at Tier 3 scale (128 px master), locked colors, ≥ 64 px clear space, max two motifs per module.
6. **Brand signature illustration** → `illustration/reference/Creative Tech Workspace Portrait.png` paired with the appropriate full lockup (rule 3).
7. **Collateral / social / email** → use the templates in `templates/`, replacing nothing in the locked brand elements; no contact details or product claims are invented in the masters.

**Background test:** sample average luminance directly under the artwork. On photographs or complex illustrations, place the mark on a solid `#F7F5EF` or `#171717` plate first, then apply rule 3. Never add a drop shadow or translucent scrim behind a mark to force contrast.

---

## Logo asset manifest

| File | Artwork | Use on | Format | Exact dimensions (master) | Decision rule |
| --- | --- | --- | --- | --- | --- |
| `logo/yusuf-soft-lockup-light.svg` | Charcoal Y + `#F5B900` dot + charcoal `YUSUF SOFT` wordmark, transparent | Light backgrounds | SVG | `440 × 96` viewBox (aspect 4.583:1); min digital `184 × 40 px`, print `40 mm` wide | Default choice on ivory/white/light; clear space `0.5x = 32` master units |
| `logo/yusuf-soft-lockup-dark.svg` | Ivory Y + `#F5B900` dot + ivory `YUSUF SOFT` wordmark, transparent | Dark backgrounds | SVG | `440 × 96` viewBox; min `184 × 40 px` / `40 mm` | Dark destination background only; clear space `0.5x` |
| `logo/yusuf-soft-symbol-light.svg` | Charcoal Y + `#F5B900` dot, transparent | Light backgrounds, tight spaces, symbol grids | SVG | `64 × 64` square viewBox; min `24 × 24 px`, print `8 × 8 mm` | Use when lockup width < 184 px; clear space `0.5x = 32` units |
| `logo/yusuf-soft-symbol-dark.svg` | Ivory Y + `#F5B900` dot, transparent | Dark backgrounds, tight spaces, dark watermarks | SVG | `64 × 64` square viewBox; min `24 × 24 px` / `8 × 8 mm` | Dark destination background only |
| `logo/yusuf-soft-monochrome-black.svg` | All `#171717`, no yellow, transparent | 1-color print on light stock, monochrome UI | SVG | `440 × 96` viewBox; min `184 × 40 px` / `40 mm` | Single-ink reproduction only; do not tint |
| `logo/yusuf-soft-monochrome-white.svg` | All `#F7F5EF`, no yellow, transparent | 1-color reverse print, monochrome dark UI | SVG | `440 × 96` viewBox; min `184 × 40 px` / `40 mm` | Single-ink reverse reproduction only |
| `logo/yusuf-soft-favicon.svg` | Ivory Y + `#F5B900` dot on `#171717` rounded tile (`rx=12`) | Browser tabs, app tiles, avatar chips | SVG | `64 × 64` square viewBox; display min `16 × 16 px`, interactive target `48 × 48 px` | Rounded-square slot required; never on charcoal background |

**Derived PNG exports (generate from SVG masters, do not hand-render):**
- Lockup PNG: `1840 × 400`, `920 × 200`, `368 × 80` px — 24-bit RGBA, sRGB IEC61966-2.1, transparent.
- Symbol PNG: `1024, 512, 256, 128, 64, 32, 24` px square — RGBA, sRGB.
- Chip/app PNG: `1024, 512, 180, 120, 96, 64, 32` px square; iOS `1024 × 1024` full-bleed with no alpha and OS-applied corner mask.

---

## Editorial motif manifest

| File | Artwork | Use on | Format | Exact dimensions (master) | Decision rule |
| --- | --- | --- | --- | --- | --- |
| `brand-marks/motif-lightbulb.svg` | Flat `#F5B900` bulb, variable `#171717` ink contour (4.5 / 3 / 2.5 px), ivory glint, radiating ticks | Ideas, insight, strategy callouts | SVG | `128 × 128` viewBox | Tier 3 only; ≥ 64 px clear space; never shrink below 48 px |
| `brand-marks/motif-code.svg` | Rotated browser window, `#F5B900` first dot, `</>` ink glyph, `#9A968E` rules | Engineering, docs, API sections | SVG | `128 × 128` viewBox | Tier 3 only; locked colors |
| `brand-marks/motif-rocket.svg` | Ivory body, `#F5B900` nose/fins/streaks, charcoal contour and porthole | Launches, releases, momentum | SVG | `128 × 128` viewBox | Tier 3 only; no spin/bounce animation |
| `brand-marks/motif-triangle.svg` | Asymmetric `#F5B900` and `#171717` flat triangles + 2.5 px ink motion stroke | Section transitions, slide corners, editorial rhythm | SVG | `128 × 128` viewBox | Max two motifs per module |
| `brand-marks/motif-arrow.svg` | Hand-inked forward arrow, `#F5B900` triangular head accent and dot, trailing ink strokes | Direction, next-step cues, progress | SVG | `128 × 128` viewBox | **Mirror horizontally in RTL**; never mirror the logo or mascot |

Derived motif PNGs: `128, 256, 512, 1024` px square, RGBA, sRGB. Paper grain, where used, stays ≤ 3% opacity.

---

## Branded illustration asset

| File | Artwork | Use on | Format | Exact dimensions | Decision rule |
| --- | --- | --- | --- | --- | --- |
| `illustration/reference/Creative Tech Workspace Portrait.png` | "The Architect" — black hoodie with thin `#F5B900` piping, black trousers, very short cropped black hair, elongated oval face, subtle mustache/stubble; editorial ink + flat color blocking with lightbulb, code window, rocket, triangles, motion strokes | Master reference for all scene generations; hero pages, launch stories, careers, brand book, stationery | PNG (locked source) | **`1312 × 1199 px`** source; preserve aspect ratio (1.094:1); never edit or crop the source file | **Locked master reference.** New scenes are generated from this file with `illustration/prompts/` (pose, expression, scene, and objects may vary; identity, outfit, art direction, and palette are absolute lock). When displayed, always pair with the wordmark; `1x` separation; no recoloring, redesign, or 3D/photorealistic extension. Never use as a logo. |

---

## Template manifest

| File | Artwork | Use on / destination | Format | Exact dimensions | Decision rule |
| --- | --- | --- | --- | --- | --- |
| `templates/business-card.svg` | Charcoal stock, ivory lockup + display, `#F5B900` rule and dot, bilingual tagline | Print business card | SVG (print-ready master) | `85 × 55 mm` (`viewBox 0 0 340 220`, 4 units/mm) | Do not invent contact details in the master; add approved details only in the designated lower band, keeping `0.5x` logo clear space |
| `templates/letterhead.svg` | Ivory A4, lockup, `#F5B900` 3 px rule, triangle corner motif, 104 px writing rhythm, bilingual footer | Print correspondence | SVG (print-ready master) | `210 × 297 mm` A4 (`viewBox 0 0 840 1188`, 4 units/mm) | Keep outer margin ≥ 48 master units (12 mm); convert wordmark to outlines before press |
| `templates/slide-16x9.svg` | Asymmetric 7:5 charcoal/ivory split, `YUSUF SOFT` lockup, `Build what lasts.` / `أبني ما يدوم.`, `#FDF3D1` halo + lightbulb motif | Presentations, decks, keynotes | SVG (master) | `1920 × 1080 px` (16:9) | One display statement per slide; keep ≥ 40% negative space |
| `templates/og-image.svg` | Charcoal field, lockup, bilingual tagline, cropped `#F5B900` disc, triangle motif | Link previews, social share cards | SVG (master; export PNG for OG tags) | `1200 × 630 px` (1.905:1) | Export `1200 × 630` PNG for `og:image`; never place the dark lockup on a light preview card |
| `templates/email-signature.html` | Self-contained charcoal plate with inline SVG chip, `Yusuf Soft`, tagline, secondary line, Arabic parity | Email clients (light or dark) | HTML (inline CSS + inline SVG) | Fluid, `max-width: 600 px` | Table layout for client compatibility; charcoal plate guarantees contrast in both light and dark mail views; no external URLs or fonts |

---

## Validation before release

- Well-formed XML / HTML; `<title>` and `<desc>` present on every SVG; no external `<image>`, `@import`, CDN URL, or non-fallback font dependency.
- Only locked colors from `04_DESIGN_TOKENS/tokens.json` appear in file values (plus `#FDF3D1` / `#F7F5EF` / `#171717` tonal steps defined there).
- Minimum sizes and clear space from `02_IDENTITY_SYSTEM/01-logo-system.md` are respected at the point of use.
- Product names in any derivative example are labeled *(illustrative example)*; no company facts, domains, or trademark clearances are asserted.
