# Yusuf Soft — Design Tokens

> Version **1.0.0** · Canonical brand: **Yusuf Soft** · Arabic: **يوسف سوفت**
> Specification: **W3C Design Tokens Community Group — Design Tokens Format Module 2025.10** (`https://www.w3.org/community/reports/design-tokens/CG-FINAL-format-20251028/`).

## 1. Source of truth

**`tokens.json` is the single source of truth.** `tokens.css` is generated from it and must never be hand-edited. Every brand document, SVG template, website, and product surface resolves its values from these tokens. If a value in a PDF, slide, or component disagrees with `tokens.json`, the token wins.

Every token uses `$value` and `$type` (or is a group with `$description` / `$extensions`), and every theme-aware value is a `{dot.path}` alias — no duplicated raw hex codes in semantic groups.

**Locked anchors:** `#F5B900` (Warm Golden Yellow), `#171717` (Deep Charcoal Black), `#F7F5EF` (Soft Ivory White). **Forbidden:** blue, purple, red, neon, multicolor gradients. No domain or trademark registration or clearance is asserted.

## 2. Architecture

| Group | `$type` values | Purpose |
| --- | --- | --- |
| `color` | `color` | Primitive locked palette: `brand` (gold ramp), `neutral` (grays + locked anchors), `skin` (illustration-only tones), `surface` (dark canvas/raised) |
| `semantic.color.light` / `.dark` | `color` | Theme-aware aliases to primitives: `canvas`, `surface-raised`, `surface-inverse`, `text-primary`, `text-secondary`, `text-accent`, `text-on-accent`, `text-on-inverse`, `accent`, `accent-subtle`, `border`, `border-strong`, `focus` |
| `typography` | `fontFamily`, `fontWeight`, `dimension`, `number`, `typography` | Latin scale + 95%-adjusted Arabic scale (`ar-*`), with composite `$type: typography` styles in `typography.style.*` |
| `space` | `dimension` | 8 pt base scale (`0, 4, 8, 16, 24, 32, 40, 48, 64, 80, 96, 128 px`); 4 px is the half-step |
| `radius` | `dimension` | `0, 2, 4, 8, 12, 999 px` |
| `border` | `dimension`, `strokeStyle`, `border` | Widths, solid style, and light/dark composite borders (default, strong, focus) |
| `shadow` | `shadow` | Flat print-inspired ink offsets only (`none`, `ink-offset-light`, `ink-offset-dark`); no glows or 3D shadows |
| `motion` | `duration`, `cubicBezier`, `transition` | `120/200/320/480/640 ms`, `standard` and `ink-settle` easings, `60 ms` stagger, and composite transitions |
| `breakpoint` | `dimension` | `xs 0`, `sm 640`, `md 960`, `lg 1280`, `xl 1600 px` |
| `layout` | `number`, `dimension` | Column counts, gutters, outer margins, max widths, 48 px touch target |

**Token count:** 209 tokens, 100% resolvable aliases.

**Naming convention:** `group.subgroup.item` in JSON → `--ys-group-subgroup-item` in CSS (camelCase case boundaries become kebab-case, e.g. `typography.fontSize.display-xl` → `--ys-typography-font-size-display-xl`). Prefix `--ys-` prevents collisions when embedded in larger products.

**Arabic typography rule:** Arabic sizes are exactly 95% of Latin sizes with the **same absolute line-height** and `0` letter-spacing (IBM Design Language Type Scale, `https://www.ibm.com/design/language/typography/type-scale/`). Em-relative Latin tracking is encoded as root-relative `rem` dimensions to remain DTCG `dimension`-compliant (root 16 px).

**Theme mapping:** dark mode maps `#171717` background / `#F7F5EF` foreground / `#F5B900` accent (`#20201E` serves as the deeper dark canvas, with `#171717` as the inverse plate). Select a theme by the **destination background**, not by the editor UI theme.

## 3. `tokens.css` usage

```css
@import 'tokens.css';

.card {
  background: var(--ys-color-surface-raised);
  color: var(--ys-color-text-primary);
  border: var(--ys-border-default);
  border-radius: var(--ys-radius-md);
  padding: var(--ys-space-24);
  font-size: var(--ys-typography-font-size-body-md);
  line-height: var(--ys-typography-line-height-body-md);
}
:focus-visible { outline: var(--ys-focus-ring); outline-offset: 2px; }
```

Switch themes on `<html data-theme="dark">` (or a container). Short semantic aliases (`--ys-color-canvas`, `--ys-color-text-primary`, `--ys-color-accent`, `--ys-border-default`, `--ys-shadow-plate`) are re-pointed in `[data-theme="dark"]`; primitive tokens never change. Composite utility classes `.ys-type-display-xl` … `.ys-type-caption` and `.ys-type-ar-*` are included for quick prototyping. A `@media (prefers-reduced-motion: reduce)` block collapses all durations to `0.01 ms`.

Self-host the OFL 1.1 font files (Space Grotesk, IBM Plex Sans, IBM Plex Sans Arabic, IBM Plex Mono) as described in `02_IDENTITY_SYSTEM/03-typography.md`; `tokens.css` intentionally contains no external CDN or `@import` font URLs.

## 4. Syncing to design and code

The DTCG 2025.10 stable spec is supported by translation and design tooling including **Style Dictionary**, **Tokens Studio**, **Terrazzo**, **Penpot**, **Figma**, and **Sketch** (`https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/`).

| Target | Recommended sync path | Rules |
| --- | --- | --- |
| **Figma** | Import `tokens.json` with Tokens Studio or a DTCG-compatible importer; bind Variables to `color`, `dimension`, and `fontFamily` collections; create `light` / `dark` modes from `semantic.color.light` and `semantic.color.dark` | Never re-type hex values in Figma; keep `$description` as variable descriptions; review Arabic text styles against `ar-*` sizes |
| **Web** | Ship `tokens.css` directly, or generate CSS/SCSS with Style Dictionary or Terrazzo from `tokens.json` | Consume semantic aliases (`--ys-color-*`) in components; reserve primitive tokens for new semantic definitions only |
| **iOS** | Generate Swift constants / `Color` & `Font` assets via Style Dictionary or Terrazzo; map `semantic.color.light` / `.dark` to `light` / `dark` asset catalog appearances; map `motion.duration` and `motion.easing` to `UIViewPropertyAnimator` | Convert `rem` to points at root 16 pt; `dimension` px values map 1:1 to pt for spacing; use `IBM Plex Sans Arabic` for `ar-*` text styles |
| **Android** | Generate Compose `Color`/`Dp`/`TextStyle` objects or XML resources from `tokens.json`; map light/dark semantic groups to `values/` and `values-night/` | Convert `rem` to `sp` for text and `dp` for spacing at root 16 dp; preserve 95% Arabic text sizes and identical line-heights in `TextStyle` |
| **Design docs / slides** | Reference `02-color-system.md`, `03-typography.md`, and `04_DESIGN_TOKENS/tokens.css` | Confirm background luminance before selecting a variant; never repaint locked SVG assets |

**Regenerating `tokens.css`:** run the repository's token build (Style Dictionary / Terrazzo, or the equivalent local generator) from `tokens.json` and commit both files together in one change. A diff that changes `tokens.json` without the matching `tokens.css` is a build error.

## 5. Versioning and governance

- **Semantic versioning:** `MAJOR.MINOR.PATCH` recorded in `$extensions["com.yusufsoft.meta"].version`.
  - **MAJOR:** breaking rename, removal, or semantic reassignment of a token, or any change to a locked anchor color.
  - **MINOR:** new token or new theme group, backwards-compatible.
  - **PATCH:** descriptions, typo fixes, or regenerated output formatting with unchanged values.
- **Change log entry required** for every change: token path, old → new value, rationale, WCAG contrast impact, and affected platforms.
- **Locked-value protection:** `#F5B900`, `#171717`, and `#F7F5EF` in `color.brand.gold`, `color.neutral.charcoal`, and `color.neutral.ivory` may not be changed without written brand-owner approval and a full asset regeneration.
- **Pre-commit validation:** parse `tokens.json` as strict JSON; verify every token has `$value` and a valid `$type` from the 2025.10 spec; verify every `{...}` alias resolves to an existing token with no cycles; regenerate `tokens.css` and verify every `var(--ys-...)` reference resolves; check key contrast pairs against `02-color-system.md`.
- **No trademark or domain claims:** this token package defines visual decisions only; it does not assert registered rights in any name, mark, or domain.
