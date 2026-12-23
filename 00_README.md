# YUSUF SOFT — Brand Operating System

> **Version:** 1.2.0 · **Date:** 2026-12-23
> **Live site (GitHub Pages):** `https://yusuf-mohamed0.github.io/yusuf-soft/` · **Source:** `https://github.com/yusuf-mohamed0/yusuf-soft`
> **Canonical name:** `Yusuf Soft` (title case) · Logotype lockup may use `YUSUF SOFT` · Arabic `يوسف سوفت`
> **Primary tagline:** `Build what lasts.` · Arabic `أبني ما يدوم.` · Secondary `Software with a signature.`
> **Market:** English-first global software company, full Arabic / RTL parity, Branded House for multiple product lines.

This folder is the single source of truth for the Yusuf Soft brand: strategy, visual identity, locked character illustration system, design tokens, production assets, product UI foundations, voice, applications, and governance. It is structured after the public systems of Linear, Vercel/Geist, Supabase, Mailchimp, IBM Design Language, and W3C Design Tokens CG (sources documented in `01_BRAND_STRATEGY/04-global-benchmarks.md`).

---

## Quick orientation

| Start here if you are… | Read |
|---|---|
| Visiting the live experience | `https://yusuf-mohamed0.github.io/yusuf-soft/` · design spec `docs/superpowers/specs/2026-12-23-immersive-website-design.md` |
| A founder / executive | `01_BRAND_STRATEGY/01-brand-platform.md`, `02-brand-architecture.md` |
| A designer | `02_IDENTITY_SYSTEM/*`, `04_DESIGN_TOKENS/tokens.json`, `09_BRAND_BOOK.html` |
| Generating character art | `02_IDENTITY_SYSTEM/04-illustration-system.md`, `05_ASSETS/illustration/prompts/00-master-lock.md` |
| A product engineer | `06_PRODUCT_UI_FOUNDATIONS/*`, `04_DESIGN_TOKENS/tokens.css`, `03-starter-page.html` |
| A writer / content lead | `03_TONE_OF_VOICE/*` |
| A partner / agency | `08_GOVERNANCE/01-usage-policy.md`, `05_ASSETS/README.md` |
| Launching anything | `08_GOVERNANCE/03-brand-checklist.md` |
| Resuming work / full decision history | **`08_GOVERNANCE/BRAND_OPERATIONS_LOG.md`** (dated, append-only chronicle of every decision, error, verification, and next step) |

Open `index.html` for the published immersive landing site (same as GitHub Pages), or `09_BRAND_BOOK.html` for the visual Brand Book. Both work offline with no external dependencies.

### Website experience (v1.2.0)

The landing site is a chapter-based, cinematic experience built **100% originally** in Yusuf Soft's locked ink/paper/yellow language — no third-party code, imagery, fonts, or audio. It opens with an explicit sound-choice gate (`Enter with sound` / `Enter without sound`), then offers a numbered full-screen menu, a chapter rail, and a persistent bottom HUD with an equalizer sound toggle, EN/AR switch, and dark mode. Sound is synthesized in-browser with Web Audio (a quiet ambient drone and ink tick, no audio files). Full behavioral spec: `docs/superpowers/specs/2026-12-23-immersive-website-design.md`.

---

## Folder map

```text
Yusuf Soft/
├── index.html                         # GitHub Pages immersive chapter site (sound gate, menu, HUD, prompts, brand)
├── 00_README.md                       # This index
├── 01_BRAND_STRATEGY/                 # Platform, architecture, personality, global benchmarks
├── 02_IDENTITY_SYSTEM/                # Logo, color, typography, illustration lock, icons, grid/motion, photography & data viz
├── 03_TONE_OF_VOICE/                  # Voice/tone, writing rules, copy library, naming/taglines
├── 04_DESIGN_TOKENS/                  # tokens.json (W3C DTCG 2025.10), tokens.css, README
├── 05_ASSETS/                         # Production files
│   ├── logo/                          # SVG lockups, symbols, monochrome, favicon
│   ├── brand-marks/                   # Editorial ink motifs
│   ├── templates/                     # Business card, letterhead, slide, OG image, email signature
│   └── illustration/
│       ├── reference/                 # Creative Tech Workspace Portrait.png — MASTER REFERENCE
│       ├── prompts/                   # 00-master-lock.md + 6 ready-to-paste scene prompts
│       ├── approved/                  # Signed-off generated character assets (populated after review)
│       └── drafts/                    # Unapproved generations — never used as reference
├── 06_PRODUCT_UI_FOUNDATIONS/         # UI principles, component specs, offline starter page
├── 07_APPLICATIONS/                   # Web/product, marketing/social, deck/docs, merch/print
├── 08_GOVERNANCE/                     # Usage policy, approval workflow, QA checklist, changelog
├── 09_BRAND_BOOK.html                 # Single-file visual brand book
└── docs/superpowers/specs/            # 2026-12-23-immersive-website-design.md (v1.2.0 website spec)
```

---

## Locked constants (never change without a major version and owner sign-off)

| Constant | Value |
|---|---|
| Brand name | `Yusuf Soft` — never `YusufSoft`, `Yousef Soft`, `Yusuf soft` |
| Arabic name | `يوسف سوفت` |
| Yellow | `#F5B900` Warm Golden Yellow — primary accent |
| Black | `#171717` Deep Charcoal Black — dominant ink |
| Ivory | `#F7F5EF` Soft Ivory White — primary canvas |
| Neutral | Muted natural skin tones + restrained neutral gray only |
| Forbidden | Blue, purple, red, neon, multicolor gradients, glossy effects, 3D rendering |
| Character | "The Architect" from `05_ASSETS/illustration/reference/Creative Tech Workspace Portrait.png` — face, hair, hoodie with yellow piping, trousers, ink weight, and palette are ABSOLUTE LOCK |
| Token format | W3C Design Tokens CG Format Module 2025.10 (`$value`, `$type`, aliases) |
| Arabic type scale | 95% of Latin point size, identical line-height (IBM Design Language) |
| Motion | Fast 120ms / Base 200ms / Deliberate 320ms, `prefers-reduced-motion` honored |
| Drawing language | Shared across every surface: varying-weight charcoal ink outlines, organic imperfect contours, ≤3% printed paper grain (`feTurbulence` 0.85 / octaves 3), flat color blocking, 1px ink rules, motif-based ornaments — tokenized in `04_DESIGN_TOKENS/tokens.json` under `texture` |

---

## Status and honest caveats

- **Approved character scenes:** 6 scene prompts are written and ready; **no generated illustrations have been produced or approved yet**. `05_ASSETS/illustration/approved/` remains empty until outputs are generated and signed off.
- **Domain availability:** DNS lookup on 2026-12-23 showed `yusufsoft.com`, `.io`, `.dev`, `.app`, `.ai`, `.co`, `.net`, `.eg`, `yusuf-soft.com`, `yusuf_soft.com`, `yusufsoftware.com`, `yusufsoftlabs.com`, `.tech`, `.studio` have no DNS records (appear unregistered). `yussoft.com` resolves to an existing site. Earlier candidate names (`Youssef Labs`, `yousseflab.org`, `yusef-labs.com`, `alyousseflab.eg`) were rejected due to existing usage.
- **Legal:** Formal registrar confirmation and trademark clearance have **not** been performed. Automated brand-collision search was blocked by a bot challenge. Nothing in this folder constitutes legal clearance or a registration claim; see `08_GOVERNANCE/01-usage-policy.md`.
- **Product names:** Any product names in examples are labeled "(illustrative example)"; the company has no announced shipping products yet.

---

## Maintenance

0. **Start every session here:** read `08_GOVERNANCE/BRAND_OPERATIONS_LOG.md` (Sections 2, 5, 7, 8, 9) and append a dated entry for every decision or action taken.
1. Design tokens in `04_DESIGN_TOKENS/tokens.json` are the source of truth; regenerate `tokens.css` and sync Figma/code from it.
2. Every new character generation uses the ORIGINAL reference image and verbatim master lock from `05_ASSETS/illustration/prompts/00-master-lock.md`.
3. Record every asset approval, brand rule change, and version bump in `08_GOVERNANCE/CHANGELOG.md`.
4. Run `08_GOVERNANCE/03-brand-checklist.md` before any public launch or partner handoff.
