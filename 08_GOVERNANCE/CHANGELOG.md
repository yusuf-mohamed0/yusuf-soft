# Yusuf Soft — Brand System Changelog

All notable changes to the Yusuf Soft brand system are documented here. Versioning follows Semantic Versioning (`vMAJOR.MINOR.PATCH`); change control is defined in `08_GOVERNANCE\02-approval-workflow.md`.

Canonical constants as of this version: `Yusuf Soft` / `يوسف سوفت`; `Build what lasts.` / `أبني ما يدوم.`; `Software with a signature.` / `برمجيات ببصمة.`; Warm Golden Yellow `#F5B900`, Deep Charcoal Black `#171717`, Soft Ivory White `#F7F5EF`.

---

## [1.2.0] — 2026-12-23

### Added
- **`docs/superpowers/specs/2026-12-23-immersive-website-design.md`** — reviewed architectural spec for the chapter-based immersive website, including the sound-choice gate, numbered full-screen menu, chapter rail, persistent HUD, original Web Audio design, bilingual RTL parity, accessibility and reduced-motion rules, and verification plan.
- **`index.html` v1.2.0 immersive experience** — behavioral inspiration only (no copied code, imagery, fonts, or audio): staggered `Y U S U F` gate with `Enter with sound` / `Enter without sound`, numbered full-screen menu (`•••`), chapter rail, persistent bottom HUD with equalizer sound toggle, chapter progress, EN/AR switch, dark theme, and `©2026`. Original Web Audio ambient drone (gain 0.035) and ink-tick (gain 0.025); `ys.sound`/`ys.theme`/`ys.lang` in `localStorage`, `ys.entered` in `sessionStorage`; `prefers-reduced-motion`, focus trap, and Escape handling. All v1.1.0 content preserved (master-reference plate, 5 ink motifs, swatches, lock banner, 6 scene cards with `.md` copy buttons, 8 brand-system cards, honest status footer). Zero external dependencies, relative links only, same shared paper grain and locked palette.

### Changed
- **`00_README.md`** — version 1.2.0, website experience section, spec path, and updated folder map.

### Added (governance)
- **`08_GOVERNANCE/BRAND_OPERATIONS_LOG.md`** — append-only dated chronicle of every decision, rationale, file, verification, error/correction, craft standard, risk requiring owner approval, and ordered next steps; designated resume point for all future sessions.

### Verification
- Static: extracted JS passes `node --check`; 45 relative references with 0 broken; locked palette only; balanced tags.
- Browser over local HTTP: gate with sound, dark toggle, EN→AR/RTL, menu open/Escape, prompt copy confirmation, 17 images with 0 broken, 0 console errors.
- Live GitHub Pages (`8e74330`, build `built`, 54.7s): `index.html` v1.2.0 with sound gate, spec, Brand Book, UI Starter, reference PNG, symbol SVG, `00-master-lock.md`, `tokens.json`, and `00_README.md` all 200.

### Notes
- No generated character artwork is published; per the brand owner's instruction, only the locked master lock and 6 ready-to-paste scene prompts are delivered.
- Trademark clearance and formal registrar confirmation remain pending.

---

## [1.1.0] — 2026-12-23

### Added
- **`index.html`** — published GitHub Pages landing site in the locked editorial ink language: real SVG wordmark/favicon, 5 ink motifs, paper grain, master-reference paper plate with ink arc and LOCK stamp, EN/AR (RTL) and dark-surface toggles, 6 scene prompt cards with copy-to-clipboard, and links into the full brand operating system. Zero external dependencies; relative links only.
- **`04_DESIGN_TOKENS/tokens.json` (`texture` group)** and matching `tokens.css` custom properties — shared paper grain (`opacity 0.03`, `baseFrequency 0.85`, `octaves 3`), ink weights (`rule 1px`, `detail 2.5px`, `contour` alias), and motif metrics, explicitly tied to `02_IDENTITY_SYSTEM/04-illustration-system.md` as the single drawing-language source.
- **GitHub repository and GitHub Pages hosting** — entire brand operating system published at `https://github.com/yusuf-mohamed0/yusuf-soft` and served from `main` at `https://yusuf-mohamed0.github.io/yusuf-soft/`.

### Changed
- **`06_PRODUCT_UI_FOUNDATIONS/03-starter-page.html`** — adopted the shared drawing language: real logo symbol, paper-grain overlay using the new grain token, motif-led section headers, and a dedicated Illustration / master-lock section.
- **`00_README.md`** — documented `index.html`, the live Pages URL, and the shared drawing-language constant.

### Notes
- No generated character artwork is published; per the brand owner's instruction, only the locked master lock and 6 ready-to-paste scene prompts are delivered.
- Trademark clearance and formal registrar confirmation remain pending.

---

## [1.0.0] — 2026-12-23

### Added

- **`01_BRAND_STRATEGY\01-brand-platform.md`** — purpose, vision, mission, values with behavioral proof points, positioning statement, brand promise, audience segments (founders, product/engineering teams, enterprise), competitive frame, rationale for the `Yusuf Soft` name, canonical spelling rules, and accurate domain/trademark status.
- **`01_BRAND_STRATEGY\02-brand-architecture.md`** — Branded House decision, House of Brands and Endorsed alternatives considered, masterbrand-to-product relationship, product naming grammar with bilingual illustrative examples labeled `(illustrative example)`, sub-brand tier rules, visual endorsement rules, and future acquisition/licensing/exception policy.
- **`01_BRAND_STRATEGY\03-brand-personality.md`** — Creator archetype with Sage secondary, six personality traits with spectrums, "The Architect" locked identity and allowed/not-allowed variations, relationship to the founder, emotional job to be done, and personality QA test.
- **`01_BRAND_STRATEGY\04-global-benchmarks.md`** — structured research report citing Linear, Vercel Geist, Supabase, Mailchimp, IBM Design Language, IBM Type Scale, Google Developer Style Voice and tone, W3C DTCG Format Module 2025.10, and Kapferer / brand architecture, with real URLs, adopted principles, and a "deliberately did not copy" section.
- **`03_TONE_OF_VOICE\01-voice-and-tone.md`** — 4 voice traits (Exact, Direct, Warm, Confident) with spectrums, tone matrix across seven contexts, before/after rewrite examples in English and Arabic, accessibility and global-audience rules, and voice QA checklist.
- **`03_TONE_OF_VOICE\02-writing-rules.md`** — grammar, casing, sentence length, punctuation and exclamation policy, numbers/dates/currency, UI label rules, bilingual EN/AR and RTL rules including the 95% Arabic point-size adjustment with unchanged line height, approved/avoid terminology table, and localization workflow.
- **`03_TONE_OF_VOICE\03-copy-library.md`** — bilingual EN/AR ready-to-use microcopy for CTAs, onboarding, empty states, success/error/404 states, confirmation dialogs, billing notices, email subject lines, and social captions.
- **`03_TONE_OF_VOICE\04-naming-and-taglines.md`** — tagline hierarchy and usage rules, feature/product/program naming rules, 50/100/200-word boilerplate descriptions (exact English word counts) with Arabic equivalents, press/media fact sheet, and short and full "About" copy in EN and AR.
- **`07_APPLICATIONS\01-web-and-product.md`** — website information architecture, hero composition with "The Architect" and reserved negative space for headlines, token-based product UI application, verified color-contrast data, responsive and RTL rules, and performance/accessibility release gates.
- **`07_APPLICATIONS\02-marketing-and-social.md`** — LinkedIn/X/Instagram system, campaign rules, mascot usage in posts, Open Graph image rules, paid ad do/don't, email marketing layout, and pre-publish check.
- **`07_APPLICATIONS\03-deck-and-docs.md`** — presentation template rules, investor and enterprise deck structures, documentation and API-reference voice/layout, release notes and changelog format, and pre-publish checklist.
- **`07_APPLICATIONS\04-merch-and-print.md`** — CMYK conversion notes for `#F5B900`, prepress mechanics, paper stock and finish, business cards, letterhead, event booth, merchandise standards, and prohibited print/merch items.
- **`08_GOVERNANCE\01-usage-policy.md`** — Do/Don't rules for name, logo, mascot, colors, and typography; partner/press/developer usage policy; trademark and copyright notice boilerplate for pending status; accurate domain and trademark status statement.
- **`08_GOVERNANCE\02-approval-workflow.md`** — role responsibilities, approval matrix by asset type, SemVer brand versioning, change request process, emergency corrections, quarterly audit, and asset/token retirement.
- **`08_GOVERNANCE\03-brand-checklist.md`** — actionable pre-launch/pre-publish QA checklist with Pass/Fail boxes across identity, tokens, accessibility, voice, Arabic/RTL parity, and legal, plus gate decision rules.
- **`08_GOVERNANCE\CHANGELOG.md`** — this initial system entry.

### Scope and Status Notes

- **Ownership boundary:** This v1.0.0 entry covers the 16 documents listed above. The folders and files `02_IDENTITY_SYSTEM`, `04_DESIGN_TOKENS`, `05_ASSETS`, `06_PRODUCT_UI_FOUNDATIONS`, `09_BRAND_BOOK.html`, and `00_README.md` are owned by other writers and are **not** claimed as finalized by this entry. Documents here reference those systems by role without overriding their exact geometric, typographic, or token specifications.
- **Existing locked reference asset:** `05_ASSETS\illustration\reference\Creative Tech Workspace Portrait.png` exists and defines "The Architect's" locked identity, outfit, art direction, and palette.
- **Portfolio:** Yusuf Soft has **no announced real products yet**. Every product name appearing in this documentation is labeled `(illustrative example)` / `(مثال توضيحي)`.
- **Domain and legal status:** A DNS lookup showed `yusufsoft.com` plus `.io`, `.dev`, `.app`, `.ai`, `.co`, `.net`, and `.eg` have no DNS records (they appear unregistered). Earlier candidates `yousseflab.org`, `yusef-labs.com`, and `facebook.com/alyousseflab.eg` exist and were rejected. **Formal trademark clearance and registrar confirmation are still required before launch.** No registration, ®/™ claim, or freedom-to-operate assertion is made.

### Changed

- None — initial release.

### Fixed

- None — initial release.

### Deprecated

- None — initial release.

### Removed

- None — initial release.

### Known Limitations

- Exact logo geometry, minimum sizes, clear-space measurements, typeface names, type scale values, and component token identifiers are pending publication in `02_IDENTITY_SYSTEM`, `04_DESIGN_TOKENS`, and `06_PRODUCT_UI_FOUNDATIONS`; until then, apply the principles here using those documents as the operative source once published.
- CMYK values in `07_APPLICATIONS\04-merch-and-print.md` are starting references only and require ICC-profile conversion and physical proofing for each stock and press.
- The legal notice boilerplate in `08_GOVERNANCE\01-usage-policy.md` must be updated to a registered-mark notice only after written Legal confirmation of registration in a specific jurisdiction.
