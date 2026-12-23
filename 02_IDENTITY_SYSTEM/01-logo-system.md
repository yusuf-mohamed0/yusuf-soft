# Yusuf Soft — Logo System

> Version 1.0 · Canonical brand: **Yusuf Soft** · Arabic: **يوسف سوفت**
> Tagline: **Build what lasts.** · Arabic: **أبني ما يدوم.** · Secondary: **Software with a signature.**

This document governs the Yusuf Soft logotype, symbol, and icon/chip. It applies to the Branded House (umbrella) architecture: **Yusuf Soft** is the single parent brand; any product names shown in examples are labeled *(illustrative example)* and do not alter the parent lockup. No domain or trademark registration or clearance is asserted anywhere in this system.

---

## 1. Benchmarks consulted

| Source | What this system adopts | URL |
| --- | --- | --- |
| Linear Brand Guidelines | Name spelling discipline; explicit distinction between **wordmark**, **logomark**, and **icon** (chip); generous breathing room; monochrome preference where appropriate | https://linear.app/brand |
| Vercel Geist Brands | Asset matrix by artwork × destination background × file format, with exact PNG dimensions; choose the variant for the **destination background**, not the editor/UI theme; preserve proportions and colors | https://vercel.com/geist/brands |
| Supabase Brand | "Which file to use" decision tree; HEX/RGB/HSL/OKLCH specification; explicit name-spelling rule ("write Supabase as one word with a capital S"); one-color option for single-ink reproduction | https://supabase.com/brand |
| Mailchimp Brand Assets | Hero color + accent hierarchy; mascot always paired with the wordmark; explicit Do / Don't list; keep clear space generous | https://mailchimp.com/about/brand-assets/ |
| IBM Design Language | Foundations, iconography taxonomy, illustration styles, layout, motion, accessibility | https://www.ibm.com/design/language/ |

---

## 2. Name spelling rule (canonical)

- Write **Yusuf Soft** in title case with a single space between the two words in all running copy, UI, documentation, and captions.
- **YUSUF SOFT** in all caps is permitted **only inside the primary logotype lockup** (`05_ASSETS/logo/yusuf-soft-lockup-*.svg`, `yusuf-soft-monochrome-*.svg`).
- Arabic: **يوسف سوفت** (right-to-left, always its own line or its own text block; never inline-mixed inside the Latin wordmark).
- Never write `YusufSoft`, `Yousef Soft`, `Yusuf soft`, `YUSUF SOFT` in body copy, or add a product suffix to the parent wordmark.
- The mascot "The Architect" (`05_ASSETS/illustration/reference/Creative Tech Workspace Portrait.png`) is a locked branded asset and is **always paired with the wordmark** when shown as a brand signature, following the Mailchimp wordmark-pairing principle. He is never redrawn, recolored, or used as a logo replacement.

---

## 3. The three lockups

### 3.1 Primary full lockup — wordmark + symbol
**Files:** `yusuf-soft-lockup-light.svg`, `yusuf-soft-lockup-dark.svg`
**Master viewBox:** `440 × 96` (transparent background, aspect ratio 4.583:1)
**Construction:** Symbol placed at `(8, 16)` in a `64 × 64` box; wordmark baseline at `y = 60`, `x = 96`, uppercase `YUSUF SOFT`, Space Grotesk Bold (fallback: IBM Plex Sans, Segoe UI, Arial, sans-serif), `font-size = 46`, `letter-spacing = 3.2` (0.07em), cap-height ≈ 34 units, optically centered to the symbol's Y-body.
**Use:** Default choice whenever space allows — website header, letterhead, slide title corners, decks, press, packaging, business cards.

### 3.2 Symbol only — logomark
**Files:** `yusuf-soft-symbol-light.svg`, `yusuf-soft-symbol-dark.svg`
**Master viewBox:** `64 × 64` (square, transparent background)
**Construction:** A hand-inked, single-path **Y** formed from two slightly organic upper arms meeting a firm vertical stem (`#171717` on light / `#F7F5EF` on dark), balanced by a flat **Warm Golden Yellow `#F5B900`** circular accent at the lower right (`cx = 51, cy = 49, r = 7.5`). The Y echoes the architect's drafting angle; the golden dot is borrowed from the yellow focal dot on the laptop lid in "The Architect" illustration. Flat color blocking, no gradient, no outline on the dot.
**Use:** Tight layouts, app avatars, social avatars, favicon-adjacent uses, grids of brand symbols, watermark stamps, and small print. Where recognition matters, prefer 3.1 over 3.2 (Linear principle).

### 3.3 Icon / chip
**File:** `yusuf-soft-favicon.svg`
**Master viewBox:** `64 × 64`
**Construction:** Deep Charcoal Black `#171717` rounded square (`rx = 12`, 18.75% of side) containing the Y scaled to 78% and rendered in Soft Ivory White `#F7F5EF`, with the `#F5B900` dot retained. Self-contained on a dark tile so it reads on both light and dark browser chrome and OS surfaces.
**Use:** Browser tabs, iOS/Android home-screen icons, bookmark tiles, chat/avatar chips, and any destination where a rounded square container is required. Do not place the chip on a `#171717` background.

### 3.4 One-color variants (single-ink reproduction)
**Files:** `yusuf-soft-monochrome-black.svg`, `yusuf-soft-monochrome-white.svg`
**Master viewBox:** `440 × 96`. Both the symbol and the golden dot flatten to the single ink (`#171717` or `#F7F5EF`). No yellow is present. Use exclusively for one-color print (embossing, foil stamp, screen print, newspaper, fax, monochrome documents) and for monochrome UI states such as disabled or loading marks. Linear's monochrome-preference guidance applies here: use the black one-color lockup when brand color cannot be guaranteed.

---

## 4. Clear space formula

Let **x = 64 units**, the full height of the symbol in the `64 × 64` master.

| Lockup | Minimum clear space on all four sides | Rationale |
| --- | --- | --- |
| Full lockup (3.1) | `0.5x` = **32 master units** (one-third of the wordmark's cap-to-symbol band) | Linear/Vercel "symbol-height" safety-area principle, tightened to half-symbol for the wide lockup |
| Symbol only (3.2) | `0.5x` = **32 master units** (half the symbol's own height) | Prevents the golden dot from colliding with adjacent content |
| Icon / chip (3.3) | `0.25x` = **16 master units** outside the rounded tile; internal padding already built into the master | Standard app-icon breathing room |
| Mascot + lockup pairing | `1x` = **64 master units** between the illustration and the lockup, plus `0.5x` outer margin | Mailchimp "give Freddie room to breathe" |

Clear space is measured from the **outermost ink of the symbol or wordmark**, not from the SVG viewBox edge. No text, borders, rule lines, other logos, or decorative motifs may enter the clear-space zone. A solid brand-colored field behind the mark does not count as an intrusion.

---

## 5. Minimum sizes

| Lockup | Digital minimum | Print minimum | Notes |
| --- | --- | --- | --- |
| Full lockup | **184 × 40 px** (CSS px, 1×); 368 × 80 px @2× | **40 mm wide** (≈ 8.7 mm high) | Below this, the `3.2` letter-spacing closes and the golden dot merges with the stem |
| Symbol only | **24 × 24 px**; 48 × 48 px @2× | **8 × 8 mm** | 16 × 16 px is allowed only for the chip (3.3), never the bare symbol |
| Icon / chip | **16 × 16 px** display; **32 × 32 px** interactive touch target minimum | **6 × 6 mm** | At 16 px the tile radius remains 3 px and dot remains ~2 px |
| One-color lockup | **184 × 40 px** | **40 mm wide** | Single-ink reproduction only |

---

## 6. Which file to use — decision tree

Follow Vercel Geist and Supabase selection logic. **Choose by the destination's actual background, never by the browser or design-editor theme.**

1. **Is this a browser tab, OS app tile, avatar chip, or rounded-square slot?** → `yusuf-soft-favicon.svg`. Stop.
2. **Is only one ink available (print, emboss, stamp, monochrome UI, low-fidelity document)?** → Light surface: `yusuf-soft-monochrome-black.svg`. Dark surface: `yusuf-soft-monochrome-white.svg`. Stop.
3. **Is there enough width for the wordmark (≥ 184 px digital / ≥ 40 mm print)?** → Yes: **light destination background** (`#F7F5EF`, ivory, warm neutral, light skin tone, white paper) → `yusuf-soft-lockup-light.svg`; **dark destination background** (`#171717`, charcoal, dark neutral, dark photograph) → `yusuf-soft-lockup-dark.svg`. Stop.
4. **Otherwise (constrained space, avatar, symbol grid)** → Light background: `yusuf-soft-symbol-light.svg`; dark background: `yusuf-soft-symbol-dark.svg`. Stop.
5. **Is "The Architect" illustration present as a brand signature?** → Pair it with the appropriate full lockup (3.1) at `1x` separation. Never substitute the illustration for the lockup.

**Background test:** sample the average luminance directly beneath the mark. If the destination is a complex photograph or illustration, place the mark on a solid `#F7F5EF` or `#171717` plate first, then apply step 3. Do not add drop shadows, outlines, or translucent scrims behind the mark to force contrast.

---

## 7. Color and proportion integrity

- All SVG files have transparent backgrounds except `yusuf-soft-favicon.svg`, which has the locked charcoal tile.
- `#F5B900` appears only on the circular accent in color lockups. Never recolor the accent to another hue; never tint the Y to yellow while leaving the wordmark black.
- Never stretch, skew, rotate, condense, or change the wordmark-to-symbol gap. Scale proportionally from the master viewBox only.
- SVG `<text>` uses a defined safe fallback list (`'Space Grotesk', 'IBM Plex Sans', 'Segoe UI', Arial, sans-serif`). For print and legal deliverables, convert the wordmark to outlines from the licensed Space Grotesk font so that rendering is identical on every device. No external font or image URLs are embedded.

---

## 8. Do / Don't

| Do | Don't |
| --- | --- |
| Give the mark its full `0.5x` clear space | Crowd the mark with text, icons, borders, or other logos |
| Pick the variant by destination background luminance | Pick the variant by your editor theme or dark-mode setting |
| Use the full lockup whenever space allows | Default to the symbol where the wordmark fits |
| Use the one-color black/white lockup for single-ink print | Substitute a gray or yellow-tinted monochrome mark |
| Pair "The Architect" with the wordmark | Use "The Architect" as a standalone logo or recolor his hoodie piping |
| Scale proportionally from the master SVG | Stretch, rotate, outline, shadow, or add a gradient to the mark |
| Write `Yusuf Soft` in title case in copy | Write `YusufSoft`, `Yousef Soft`, `Yusuf soft`, or all-caps outside the logotype |
| Place the chip on ivory, white, or mid-light surfaces | Place the charcoal chip on a charcoal / near-black surface |

---

## 9. Export specification

| Artwork | Format | ViewBox / dimensions | Background | Intended use |
| --- | --- | --- | --- | --- |
| Full lockup, light | SVG (master) | `440 × 96` | Transparent | Web, docs, light print |
| Full lockup, dark | SVG (master) | `440 × 96` | Transparent | Web, dark slides, dark print |
| Symbol, light | SVG (master) | `64 × 64` | Transparent | Avatars, small print |
| Symbol, dark | SVG (master) | `64 × 64` | Transparent | Dark avatars, dark watermarks |
| Monochrome black | SVG (master) | `440 × 96` | Transparent | 1-color print on light stock |
| Monochrome white | SVG (master) | `440 × 96` | Transparent | 1-color reverse print |
| Favicon / chip | SVG (master) | `64 × 64` | `#171717` tile | Browser tab, app tile, chip |

**Derived raster exports (generate from the SVG masters at integer scale factors only):**
- Lockup PNG: `1840 × 400` (@4×), `920 × 200` (@2×), `368 × 80` (@0.8× @2× display); 24-bit RGBA, sRGB IEC61966-2.1, transparent.
- Symbol PNG: `1024 × 1024`, `512 × 512`, `256 × 256`, `128 × 128`, `64 × 64`, `32 × 32`, `24 × 24`; 24-bit RGBA, sRGB.
- Chip PNG: `1024 × 1024`, `512 × 512`, `180 × 180`, `96 × 96`, `32 × 32`; for iOS app icons supply a square full-bleed `1024 × 1024` with no alpha and let the OS apply its corner mask.
- Print: SVG or PDF/X-4 with wordmark outlined, CMYK conversion proofed against the locked sRGB values; do not auto-convert `#F5B900` to a muddy ochre — spot-check the golden yellow on press.

**Quality checks before publishing any export:** valid XML, `<title>` and `<desc>` present, no external URLs, no embedded raster images, correct `#F5B900` / `#171717` / `#F7F5EF` values, visible at 16 px, and legible at the minimum sizes in §5.
