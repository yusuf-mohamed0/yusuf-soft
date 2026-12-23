# Design Spec — Yusuf Soft Immersive Website (v1.2.0)

- **Date:** 2026-12-23
- **Scope:** Re-architect root `index.html` (GitHub Pages entry) into a chapter-based immersive experience while preserving 100% of existing content, links, copy buttons, EN/AR toggle, and dark mode.
- **Status:** Approved direction — "تجربة غامرة كاملة" (user, 2026-12-23); implementation proceeds under explicit user instruction not to pause.

## 1. Intent and constraints

The user asked to take `https://unseen.co/` as a *reference* for the Yusuf Soft site: music, navigation, and every interaction detail, even using its source code if possible.

**Decision:** Do not copy Unseen Studio's source code, imagery, 3D renders, music files, or commercial font. Doing so would (a) reuse third-party copyrighted material without a license and (b) violate Yusuf Soft's own locked design system, which forbids 3D, photorealism, glossy effects, gradients, and any palette outside `#F5B900 / #171717 / #F7F5EF` + muted skin tones + restrained gray.

**Approach (deanchored):** Extract the *behavioral principles* — a cinematic entry gate with an explicit sound choice, a persistent sound control, a numbered full-screen navigation overlay, a quiet persistent HUD, and chapter pacing — and build an original implementation entirely in Yusuf Soft's ink/paper/yellow design language.

**Non-negotiables (inherited from `00_README.md`, `02_IDENTITY_SYSTEM/04-illustration-system.md`, `04_DESIGN_TOKENS/tokens.json`):**
- Same `feTurbulence` paper grain overlay (`opacity .03`, `baseFrequency .85`, `octaves 3`) and ink-rule aesthetic.
- Only `#F5B900`, `#171717`, `#F7F5EF`, muted natural skin tones, restrained neutral gray; no other accent.
- Reference PNG `05_ASSETS/illustration/reference/Creative Tech Workspace Portrait.png` is the master hero plate — never altered, cropped into new poses, or mirrored for RTL.
- Offline-capable single-file HTML, relative links only, zero external CDN/asset dependencies.
- No generated character artwork is introduced (user generates scenes himself from the prompts).

## 2. Architecture

`index.html` remains the single-file GitHub Pages entry point (no build step, no bundler). It organizes existing content into five named chapters plus persistent chrome:

| Chapter | Anchor | Content |
|---|---|---|
| `00` Gate | `#gate` | Full-viewport entry overlay: letter-by-letter `Y U S U F`, wordmark, tagline, `Enter with sound` / `Enter without sound` |
| `01` Index | `#top` | Hero + master-reference paper plate + 5 motif strip |
| `02` Language | `#language` | One drawing language, 3 locked swatches |
| `03` Character | `#character` | Absolute-lock banner + master lock copy button + motif grid |
| `04` Prompts | `#prompts` | Six scene prompt cards with `.md` links and copy buttons |
| `05` System | `#system` | Brand operating system card index + status footer |

**Persistent chrome:**
- **Header:** symbol SVG + `YUSUF SOFT` wordmark (left), chapter links + `•••` menu trigger + EN/AR + Dark controls (right).
- **Menu overlay:** numbered chapters `01…05`, external brand docs (`Brand Book`, `UI Starter`, `README`), contact/status line; `Escape` and backdrop close, focus trapped while open, focus returned to trigger.
- **Bottom HUD:** sound wave toggle (3 animated bars), current chapter label + ink progress line, EN/AR toggle, `© 2026`.
- **Chapter rail (desktop):** thin fixed inline-start rail with `00…05` dots; clicking moves to chapter; active state marked with `#F5B900`.

## 3. Audio engine (original, zero third-party assets)

- Implemented with **Web Audio API** only; no `<audio src>` pointing to another site, no downloaded track.
- Starts **only** on explicit `Enter with sound` or the HUD sound button (browser autoplay policy + user consent).
- Sound design: a low-volume warm ambient drone (two detuned sine/triangle oscillators around 110 Hz and 165 Hz through a lowpass filter at ~420 Hz, gain ≤0.035) plus a short damped ink-tick (sine 660→440 Hz, ~90 ms, gain ≤0.025) on chapter change. Volume is intentionally quiet and non-intrusive.
- Toggle state persisted in `localStorage` under `ys.sound` (`"on"` / `"off"`); default `"off"`. Gate remembers `ys.entered` only for the current session (`sessionStorage`) so returning visitors are not forced through the gate repeatedly while first-time visitors see it.
- If `AudioContext` is unavailable or creation fails: the site functions normally, the sound control is disabled with `aria-label` and a visible tooltip/notice, and no uncaught error is thrown.
- Audio suspends on `visibilitychange` (tab hidden) and on page unload.

## 4. Motion and interaction

- Gate letters animate in with staggered opacity/translate (`≤320ms`, `cubic-bezier(.2,0,0,1)`), matching `tokens.css` motion tokens.
- Ink arc on the reference paper plate draws once on entry (SVG `stroke-dashoffset`, 320ms).
- Chapter changes use opacity + small translate (`≤200ms`) and update HUD/rail state via `IntersectionObserver`; scrolling remains native (no scroll hijacking, no disabled scrolling).
- All motion collapses under `@media (prefers-reduced-motion: reduce)`; gate still shows immediately without animation; sound remains user-controlled.
- Keyboard: `Enter` on gate primary button enters with sound; `Escape` closes menu; all controls reachable via `Tab` with visible `#F5B900` focus ring (`2px`, `3px` offset).

## 5. Accessibility, bilingual & SEO

- Gate is a visual overlay (`role="dialog"`, `aria-modal="true"` while visible) over fully present DOM content; search engines and no-JS visitors still see all chapters (gate hidden by default until JS marks `document.documentElement.classList.add('ys-js')`).
- `dir="rtl"` / `lang="ar"` toggle translates all UI strings and uses logical CSS properties throughout. Arabic type size = 95% of Latin with unchanged line-height (IBM Type Scale rule). The Architect illustration is never mirrored.
- All interactive controls have accessible names in both languages.
- WCAG 2.2 AA contrast maintained for text and UI components in light and dark themes (exact computed ratios recorded in `06_PRODUCT_UI_FOUNDATIONS/02-component-tokens-and-specs.md`).

## 6. Data flow

No network writes. `fetch()` is used only for local `.md` prompt files when the user clicks a Copy button (existing behavior preserved). `localStorage` stores `ys.sound` and `ys.theme`; `sessionStorage` stores `ys.entered`. No analytics, trackers, cookies, or third-party scripts.

## 7. Error handling

- Failed `.md` fetch on Copy → opens the `.md` file in a new tab (existing fallback preserved).
- Audio unavailable / blocked → silent degradation, control disabled with clear label.
- `localStorage` / `sessionStorage` blocked (private mode) → wrapped in `try/catch`, in-memory fallback.
- Unknown IntersectionObserver → chapter rail falls back to static first-chapter state; no error.

## 8. Verification plan

1. Static: HTML structural check, 0 broken relative links, 0 external URLs, 0 forbidden palette colors outside swatches, `tokens.json` still parses, 16 SVGs still valid XML, 0 placeholders.
2. Browser QA over local HTTP (`python -m http.server`, stopped afterwards): gate entry with/without sound, menu overlay open/close/Escape, sound toggle, chapter navigation, dark mode, EN/AR RTL, copy buttons, `prefers-reduced-motion`, console errors = 0.
3. Git: one Conventional Commit (`feat(web): ...`), push `main`, confirm GitHub Pages rebuild (`built`) and live `https://yusuf-mohamed0.github.io/yusuf-soft/` returns 200 with all assets.
4. Update `00_README.md` and `08_GOVERNANCE/CHANGELOG.md` for v1.2.0.
