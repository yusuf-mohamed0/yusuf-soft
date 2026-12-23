# Illustration Assets — "The Architect"

> **Locked branded asset** of Yusuf Soft. Full specification: `../../02_IDENTITY_SYSTEM/04-illustration-system.md`.
> **Status:** Master lock + 6 approved scene prompts ready for generation. Approved generated assets will be listed below as they pass review.

## Directory structure

```text
illustration/
├── reference/
│   └── Creative Tech Workspace Portrait.png   # MASTER REFERENCE — never replace, never feed derivatives
├── prompts/
│   ├── 00-master-lock.md                      # Verbatim lock + reference details + production checklist
│   ├── scene-01-the-architect.md              # YS-ART-001 · Portfolio / Process
│   ├── scene-02-the-node-solver.md            # YS-ART-002 · Systems / Problem-Solving
│   ├── scene-03-the-print-reviewer.md         # YS-ART-003 · Editorial / Craft
│   ├── scene-04-the-window-pause.md           # YS-ART-004 · Personal Brand / Calm Confidence
│   ├── scene-05-the-builder.md                # YS-ART-005 · Launch / Product
│   └── scene-06-the-signal-operator.md        # YS-ART-006 · Hero / Launch Control
├── approved/                                  # Promoted, signed-off PNG/SVG assets (empty until review)
└── drafts/                                    # Rejected or unreviewed experiments — never used as reference
```

## How to generate (3 steps)

1. Attach `reference/Creative Tech Workspace Portrait.png` as the Master Reference image (Character/Reference Strength or Image Guidance maximized).
2. Copy the entire fenced prompt block from one `prompts/scene-0X-*.md` file — it already contains the verbatim master lock, image-verified reference details, and that scene. Do not edit or paraphrase.
3. Check facial geometry, hair, mustache/stubble, hoodie shape and `#F5B900` piping against the reference. Promote the best candidate to `approved/` with an asset ID (`YS-ART-001` …), recording generator, seed/model, date, and reviewer in the governance log.

**Never** use a generated output as the reference input for another generation — that causes cumulative drift.

## Scene index

| ID | File | Narrative role | Best surfaces |
|---|---|---|---|
| YS-ART-001 | `scene-01-the-architect.md` | Calm precision, planning | Docs headers, engineering culture, portfolio |
| YS-ART-002 | `scene-02-the-node-solver.md` | Untangling complexity | Systems content, technical articles |
| YS-ART-003 | `scene-03-the-print-reviewer.md` | Editorial craft, review | Case studies, print, brand book spreads |
| YS-ART-004 | `scene-04-the-window-pause.md` | Quiet confidence, reflection | About, thought leadership, wide heroes |
| YS-ART-005 | `scene-05-the-builder.md` | Shipping, momentum | Launches, release notes, product pages |
| YS-ART-006 | `scene-06-the-signal-operator.md` | Authority, command | Homepage hero, flagship launches |

## Approved asset ledger

| Asset ID | File | Scene prompt | Generator / model | Date | Reviewer |
|---|---|---|---|---|---|
| — | — | Master reference only (`reference/Creative Tech Workspace Portrait.png`) | — | 2026-12-23 | Brand Owner |

*(No generated assets have been approved yet. Do not claim generated illustrations exist until they are produced and signed off.)*

## Hard restrictions

- No face, hair, skin tone, age, hoodie, trousers, or piping changes.
- No extra colors (only `#F5B900`, `#171717`, `#F7F5EF`, muted natural skin tones, restrained neutral gray).
- No logos, readable text, extra characters, photorealism, 3D, anime, or glossy effects.
- No compositing the character into photographs; no mirroring for RTL layouts without a dedicated approved asset.
