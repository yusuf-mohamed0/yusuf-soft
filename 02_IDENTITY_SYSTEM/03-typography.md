# Yusuf Soft — Typography

> Version 1.0 · Canonical brand: **Yusuf Soft** · Arabic: **يوسف سوفت**
> English-first global system with **full Arabic parity**. Base grid: **8 pt** (with a 4 pt half-step for icon optical alignment and captions).

Benchmarks: IBM Design Language — Typeface and Type scale, including the **95% Arabic adjustment rule** (`https://www.ibm.com/design/language/typography/type-scale/`; foundation index `https://www.ibm.com/design/language/`); Google Developer Style Guide — voice, plain language, and writing for a global audience (`https://developers.google.com/style`, `https://developers.google.com/style/tone`, `https://developers.google.com/style/translation.md.txt`). Name spelling follows the canonical rule in `01-logo-system.md`.

---

## 1. Font stacks and licenses

| Role | Primary family | Fallback stack | Weights used | License |
| --- | --- | --- | --- | --- |
| Latin display + UI | **Space Grotesk** | `'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif` | 500, 600, 700 | **SIL Open Font License 1.1** — https://github.com/floriankarsten/space-grotesk/blob/master/OFL.txt (designed by Florian Karsten; proportional variant of Colophon Foundry's Space Mono) |
| Latin body + long-form + product UI | **IBM Plex Sans** | `'Space Grotesk', 'Segoe UI', system-ui, sans-serif` | 400, 500, 600 | **SIL Open Font License 1.1** — https://github.com/IBM/plex (IBM Plex® is a trademark of IBM Corporation; the font software is distributed under OFL 1.1 — no paid license is required or claimed) |
| Arabic (all weights, all contexts) | **IBM Plex Sans Arabic** | `'Noto Sans Arabic', 'Segoe UI', Tahoma, sans-serif` | 400, 500, 600, 700 | **SIL Open Font License 1.1** — https://github.com/IBM/plex and https://www.npmjs.com/package/@ibm/plex-sans-arabic |
| Code, tokens, identifiers | **IBM Plex Mono** | `ui-monospace, 'Cascadia Mono', Consolas, monospace` | 400, 500 | **SIL Open Font License 1.1** — https://github.com/IBM/plex |

All four families are free and open source under **SIL OFL 1.1** (https://openfontlicense.org/). No paid, commercial, or proprietary font license is claimed. Redistribution of the font files with products is permitted under OFL 1.1 provided the OFL text and reserved font name terms are respected; font names may not be used to promote modified versions without permission.

**CSS stacks**
```css
--ys-font-display: 'Space Grotesk', 'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif;
--ys-font-body: 'IBM Plex Sans', 'Space Grotesk', 'Segoe UI', system-ui, sans-serif;
--ys-font-arabic: 'IBM Plex Sans Arabic', 'Noto Sans Arabic', 'Segoe UI', Tahoma, sans-serif;
--ys-font-mono: 'IBM Plex Mono', ui-monospace, 'Cascadia Mono', Consolas, monospace;
```
Use the Arabic stack via `:lang(ar)` or `[dir="rtl"]` — never apply Space Grotesk to Arabic glyphs (it has no Arabic coverage and would silently fall back to an inconsistent system face).

---

## 2. Modular type scale — Latin (default scale)

Base = **16 px (1 rem)**. All line-heights land on the **8 px grid** (16 / 24 / 32 / 40 / 48 / 64 / 80 px). Tracking tightens as size increases; uppercase labels open slightly.

| Step | Token (`typography.style.*`) | rem | px | Line-height (×) | Line-height (px) | Letter-spacing | Weight | Primary use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Display XL | `display-xl` | 4.5 | 72 | 1.111 | 80 | −0.030em | 700 | Hero statement, brand book opening |
| Display LG | `display-lg` | 3.5 | 56 | 1.143 | 64 | −0.025em | 700 | Campaign headline, OG image |
| Display MD | `display-md` | 2.5 | 40 | 1.200 | 48 | −0.020em | 700 | Section opener, slide headline |
| Heading XL | `heading-xl` | 2.0 | 32 | 1.250 | 40 | −0.015em | 700 | Page title, feature title |
| Heading LG | `heading-lg` | 1.5 | 24 | 1.333 | 32 | −0.010em | 600 | Card title, subsection |
| Heading MD | `heading-md` | 1.25 | 20 | 1.600 | 32 | −0.005em | 600 | Lead paragraph, dialog title |
| Heading SM | `heading-sm` | 1.125 | 18 | 1.333 | 24 | 0 | 600 | Tight subheading, table header |
| Body LG | `body-lg` | 1.125 | 18 | 1.778 | 32 | 0 | 400 | Editorial intro, long-form lead |
| Body MD | `body-md` | 1.0 | 16 | 1.500 | 24 | 0 | 400 | Default UI and documentation body |
| Body SM | `body-sm` | 0.875 | 14 | 1.714 | 24 | +0.005em | 400 | Dense UI, metadata, helper text |
| Label LG | `label-lg` | 0.875 | 14 | 1.714 | 24 | +0.060em | 600 | Uppercase eyebrow, button label, nav |
| Caption | `caption` | 0.75 | 12 | 1.333 | 16 | +0.020em | 500 | Footnotes, timestamps, legal lines |

**Hard floor:** 12 px for Latin and 11.4 px for Arabic on screen; never set body copy below `body-md` for extended reading. Print scales multiply the entire table by a single factor (2× for A4 collateral, 4× for posters) so proportions and line-height grid hold.

---

## 3. Adjusted Arabic scale — 95% rule (IBM Design Language)

Per IBM's Type Scale: for Arabic (and CJK, Thai, Devanagari), **decrease the point size to 95% of the Latin default while keeping the same absolute line-height**. This prevents ascender/descender and diacritic glyph collisions without breaking the 8 px vertical rhythm. **Never apply Latin letter-spacing to Arabic** — tracking breaks Arabic joining and is set to `0` throughout.

| Step | Token (`typography.arabic.*`) | rem | px (95%) | Line-height (× of Arabic px) | Line-height (px, unchanged) | Letter-spacing | Weight |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Display XL | `display-xl` | 4.275 | 68.4 | 1.170 | 80 | 0 | 700 |
| Display LG | `display-lg` | 3.325 | 53.2 | 1.203 | 64 | 0 | 700 |
| Display MD | `display-md` | 2.375 | 38.0 | 1.263 | 48 | 0 | 700 |
| Heading XL | `heading-xl` | 1.900 | 30.4 | 1.316 | 40 | 0 | 700 |
| Heading LG | `heading-lg` | 1.425 | 22.8 | 1.404 | 32 | 0 | 600 |
| Heading MD | `heading-md` | 1.1875 | 19.0 | 1.684 | 32 | 0 | 600 |
| Heading SM | `heading-sm` | 1.06875 | 17.1 | 1.404 | 24 | 0 | 600 |
| Body LG | `body-lg` | 1.06875 | 17.1 | 1.871 | 32 | 0 | 400 |
| Body MD | `body-md` | 0.950 | 15.2 | 1.579 | 24 | 0 | 400 |
| Body SM | `body-sm` | 0.83125 | 13.3 | 1.805 | 24 | 0 | 400 |
| Label LG | `label-lg` | 0.83125 | 13.3 | 1.805 | 24 | 0 | 600 |
| Caption | `caption` | 0.7125 | 11.4 | 1.404 | 16 | 0 | 500 |

*Arabic glosses used in this system:* Yusuf Soft = **يوسف سوفت** · "Build what lasts." = **أبني ما يدوم.**

---

## 4. Hierarchy rules

1. **One display moment per view.** Use `display-xl` or `display-lg` once per page/canvas; all other headlines step down to `display-md` or `heading-xl`.
2. **Never skip more than one step** between adjacent levels (e.g., no `display-xl` directly above `body-sm` without an intervening heading or label).
3. **Display is Space Grotesk Bold; body is IBM Plex Sans Regular.** Use weight 600 for short UI labels and subheads; reserve 700 for display and key numbers.
4. **Eyebrow labels** use `label-lg` uppercase Latin (`BUILD WHAT LASTS.`) in `{semantic.color.text-accent}` with a 24 px yellow rule to the left; the Arabic equivalent uses `label-lg` Arabic, never uppercase, right-aligned in RTL.
5. **Line length:** 60–75 characters for Latin body; 45–60 characters for Arabic body. Max measure `68ch` / `52ch` respectively.
6. **Tabular numerals** (`font-variant-numeric: tabular-nums`) on all metrics, tables, dates, prices, and code-adjacent numbers; Space Grotesk and IBM Plex Sans both include tabular figures.
7. **Do not center multi-line body copy.** Editorial asymmetry favors left-aligned Latin and right-aligned Arabic blocks; centered text is reserved for single-line display statements and captions.

---

## 5. Bilingual mixed-text rules

| Situation | Rule |
| --- | --- |
| Primary language + translated companion | Stack them as **separate blocks**, never interleave word-by-word. Latin above (or left), Arabic below (or right) with a 16 px gap and a 1 px yellow divider or clear space. |
| Direction | Set `dir="ltr" lang="en"` on Latin blocks and `dir="rtl" lang="ar"` on Arabic blocks. Never rely on automatic bidi inference for mixed paragraphs. |
| Bidi punctuation | Isolate inline foreign phrases with `<span dir="ltr">Yusuf Soft</span>` inside RTL text and `<bdi>` for user-generated content. Keep the period outside the Arabic phrase when quoting the tagline in English. |
| Numbers and code inside Arabic | Keep Latin digits and code identifiers LTR (e.g., `أبني ما يدوم.` with `v2.4` isolated as `dir="ltr"`). Do not translate product code names or API identifiers. |
| Font switching | Apply `--ys-font-arabic` with the 95% size table to every Arabic run; never let Arabic inherit Space Grotesk. |
| Alignment | In RTL layouts mirror margins, columns, arrows, and navigation order; **do not mirror the logo symbol or the mascot**. The Y lockup and "The Architect" always face the same way in both scripts. |
| Labels and buttons | Arabic buttons are wider by ~20–30%; buttons must size to content with `min-height: 48 px` and horizontal padding `24 px`, never fixed narrow widths. |
| Marketing claim parity | Both languages carry the same meaning: **Build what lasts.** / **أبني ما يدوم.** No English-only claims or Arabic-only offers. |

---

## 6. Webfont loading guidance

1. **Self-host WOFF2** for Space Grotesk, IBM Plex Sans, IBM Plex Sans Arabic, and IBM Plex Mono. All are OFL 1.1, so no CDN license concerns and no third-party runtime dependency; the offline Brand Book uses the fallback stack with zero network requests.
2. **Subset by script with `unicode-range`:**
   - Latin subsets: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+2000-206F, U+20AC, U+2122`
   - Arabic subset: `U+0600-06FF, U+0750-077F, U+08A0-08FF, U+FB50-FDFF, U+FE70-FEFF`
   This keeps Arabic fonts from downloading for English-only readers and vice versa.
3. **`@font-face` declaration pattern:**
   ```css
   @font-face {
     font-family: 'Space Grotesk';
     src: url('/fonts/space-grotesk-bold.woff2') format('woff2');
     font-weight: 700;
     font-style: normal;
     font-display: swap;
     unicode-range: U+0000-00FF, U+2000-206F;
   }
   @font-face {
     font-family: 'IBM Plex Sans Arabic';
     src: url('/fonts/ibm-plex-sans-arabic-regular.woff2') format('woff2');
     font-weight: 400;
     font-display: swap;
     unicode-range: U+0600-06FF, U+0750-077F, U+FB50-FDFF, U+FE70-FEFF;
   }
   ```
4. **Preload only the critical face** (Space Grotesk 700 for display or IBM Plex Sans 400 for body), never all four families. Target total webfont payload ≤ 180 KB compressed on first load.
5. **Metric-compatible fallback:** specify `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override` on the local fallback `@font-face` to reduce cumulative layout shift when `font-display: swap` swaps in.
6. **Fluid display sizing (optional):** `clamp(2.5rem, 5vw, 4.5rem)` for `display-xl` and `clamp(2rem, 3.5vw, 3.5rem)` for `display-lg`; body, labels, and captions remain fixed to the table. Apply the Arabic 95% factor after clamping (`calc(clamp(...) * 0.95)`) with an unchanged absolute line-height.
7. **Accessibility:** never suppress text below 12 px Latin / 11.4 px Arabic, never use `font-weight: 100`, and ensure user font-size preferences (200% zoom) reflow without horizontal scrolling.
