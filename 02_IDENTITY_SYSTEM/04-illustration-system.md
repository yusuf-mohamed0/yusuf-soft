# 04 — Illustration System: "The Architect"

> **Status:** LOCKED v1.0 · 2026-12-23
> **Branded asset:** The recurring character derived from `05_ASSETS/illustration/reference/Creative Tech Workspace Portrait.png`
> **Role:** Signature visual asset of Yusuf Soft — used across website, product launches, decks, editorial, social, and print.
> **Non-negotiable:** This is a fixed visual identity, not a character design brief. Only pose, expression, scene composition, and relevant surrounding objects may change.

---

## 1. Why an illustration, not a photo

Yusuf Soft is a founder-reputation software company with a global English-first ambition. A locked editorial illustration does three jobs a photograph cannot:

1. **Ownable and repeatable** — identical ink weight, paper grain, and palette across every market, language, and format, without shoots or retouching drift.
2. **Human without exposing the founder** — carries personal warmth and authorship while remaining an independent corporate asset that can outlive any single campaign.
3. **Distinctive in a category of gradients** — most software brands use abstract 3D and neon; Yusuf Soft uses ink, ivory, and one disciplined yellow accent (benchmark: Mailchimp's Freddie paired with the wordmark, https://mailchimp.com/about/brand-assets/).

**Rule:** Illustration wins over photography for brand-level storytelling, product education, and editorial. Photography is permitted only in documented, real-world contexts (team, customers, events) under `07-photography-and-data-viz.md`; never composite the character into a photograph.

---

## 2. MASTER LOCK — paste verbatim into every generation

```text
MASTER VISUAL IDENTITY SYSTEM — LOCKED
CHARACTER IDENTITY

Create the exact same recurring male character from the supplied reference illustration.

Preserve his identity precisely:
Very short, closely cropped black hair with tapered sides.
Elongated oval face.
Defined but moderately narrow jawline.
Dark straight eyebrows.
Deep-set, slightly hooded eyes.
Straight proportionate nose.
Natural lips.
Subtle mustache and short chin and jaw stubble.
Same skin tone and facial proportions.
Same apparent age and masculine appearance.

Never redesign, reinterpret, beautify, replace or randomize his facial identity.

PERMANENT OUTFIT — ABSOLUTE LOCK

The character must ALWAYS wear:
The exact same black hoodie from the reference illustration.
The same hoodie shape, hood, neckline, sleeves and proportions.
The exact same black trousers.
No alternative clothing, no jackets, no suits, no different colors.
No unnecessary accessories or changes to his appearance.
Clothing must remain visually consistent across every generation.

PERMANENT ART DIRECTION — ABSOLUTE LOCK

Contemporary premium editorial vector illustration mixed with sophisticated hand-drawn ink artwork.

Maintain:
Refined black ink outlines with naturally varying line weight.
Organic imperfect contours.
Clean, confident vector shapes.
Detailed but restrained hand-drawn ink strokes.
Subtle paper grain and printed texture.
Sophisticated flat color blocking.
Natural character proportions.
Premium independent editorial magazine aesthetic.
Balanced asymmetrical composition.
Intentional negative space.
Artistic but controlled visual storytelling.

PERMANENT COLOR PALETTE

Use ONLY this consistent color family:
Warm golden yellow: #F5B900
Deep charcoal black: #171717
Soft ivory white: #F7F5EF
Muted natural skin tones.
Restrained neutral gray for secondary details.

Yellow is the primary accent color.
Black is the dominant character and outline color.
White/ivory is the primary background.

Never introduce random bright colors, blue, purple, red, neon colors or multicolor gradients.

RENDERING RULES

Clean white or transparent background.
High-quality editorial illustration.
Consistent outline character.
Subtle textured shading.
No photorealism.
No 3D rendering.
No childish cartoon aesthetics.
No anime.
No generic stock illustrations.
No exaggerated facial features.
No glossy effects.
No unnecessary decorative elements.

CONSISTENCY DIRECTIVE

This is a fixed visual identity, not a new character design for each scene.
The supplied reference image takes priority over artistic interpretation.
Only the character's pose, body position, facial expression, scene composition and relevant surrounding objects may change.
Everything else must remain consistent.
The final output must look like another illustration from the exact same commissioned illustration series, created by the same artist using the same visual design system.
```

### 2.1 Image-verified lock details (from the reference image)

```text
REFERENCE DETAILS — LOCKED
Oversized matte black hoodie with thin warm golden-yellow (#F5B900) piping along the hood opening, shoulder line and outer sleeve edges; matching black drawstrings.
Matte black trousers with a thin yellow seam accent.
Relaxed, slightly oversized silhouette with natural realistic body proportions.
Fabric folds shaded with restrained hand-drawn cross-hatching and fine printed paper grain.
Conceptual graphic motifs (simple lightbulb, code window, small geometric triangles, short hand-drawn motion strokes) use the exact same ink weight and yellow accent only when a scene calls for them.
```

---

## 3. Production protocol (mandatory)

1. **Master Reference only.** Always attach the ORIGINAL file `05_ASSETS/illustration/reference/Creative Tech Workspace Portrait.png` as the image reference / character guidance input. Never feed a previously generated derivative — that compounds facial and outfit drift across a series.
2. **Verbatim lock.** Paste Section 2 (`MASTER VISUAL IDENTITY SYSTEM — LOCKED`) + Section 2.1 (`REFERENCE DETAILS — LOCKED`) unchanged, then append **one** scene block from Section 4 or from `05_ASSETS/illustration/prompts/`. Do not paraphrase, shorten, or "improve" the lock text.
3. **Change only the permitted variables:** pose, body position, facial expression, scene composition, and relevant surrounding objects. Facial geometry, hair, outfit, piping, palette, line weight, paper grain, and art direction never change.
4. **Generator settings.** Maximize Character/Reference Strength or Image Guidance (where supported). Keep aspect ratio per scene's composition note. Generate multiple candidates; select for facial/outfit fidelity first, aesthetics second.
5. **Approval and archiving.** Winning outputs are promoted to **Approved Character Assets** with an ID (`YS-ART-001`, `02`, …), the exact prompt file used, the seed/model/date, and a reviewer sign-off recorded in `08_GOVERNANCE/02-approval-workflow.md`. Rejected drafts stay in `drafts/` and are never used as reference for new generations.
6. **No post-generation face editing.** Do not smooth, beautify, or redraw the face in post. Cropping, bleed extension, and ivory background cleanup are permitted.

### 3.1 Prompt assembly formula

```text
[MASTER VISUAL IDENTITY SYSTEM — LOCKED (Section 2, verbatim)]
[REFERENCE DETAILS — LOCKED (Section 2.1, verbatim)]
[ONE SCENE BLOCK from Section 4, verbatim]
[Attached image: Creative Tech Workspace Portrait.png — Master Reference]
```

Full ready-to-paste files live in `05_ASSETS/illustration/prompts/`: `00-master-lock.md` plus `scene-01-*.md` through `scene-06-*.md`.

---

## 4. The six approved scenes

### SCENE 01 — THE ARCHITECT (Portfolio / Process)

```text
SCENE 01 — THE ARCHITECT

Illustrate the exact same character seated at a wide, minimal drafting desk in a three-quarter view, leaning slightly forward over a large abstract blueprint sheet. One hand holds a pencil and sketches geometric plan lines; the other hand steadies the corner of the sheet. His expression is calm, precise and absorbed.

ENVIRONMENT: A clean editorial studio corner defined only by a thin floor line and one long horizontal desk edge. Behind and above him, a few floating isometric wireframe cubes, faint grid lines, small yellow measurement marks, a single yellow circle and one simple pencil cup. A low stack of blank sheets at the far edge of the desk. Generous ivory negative space around the figure; no realistic room, furniture detail or landscape.

Composition: slightly low three-quarter camera, character dominant and centered-left, diagonal flow from the desk toward the floating geometry on the upper right.

No readable text, no logos, no additional characters.
```

### SCENE 02 — THE NODE SOLVER (Systems / Problem-Solving)

```text
SCENE 02 — THE NODE SOLVER

Illustrate the exact same character standing in a relaxed three-quarter pose, one arm raised as he gently rearranges a suspended cluster of interconnected abstract cards and round nodes in front of him. His gaze is focused and composed, head tilted slightly, as if finding the clean path through a tangled system.

ENVIRONMENT: A minimal conceptual space with thin broken connector lines that resolve into one continuous warm-yellow path, a few small floating interface panels containing only plain gray bars, and two or three small black geometric triangles. Clean ivory background with subtle grain; a single thin ground shadow line. No screens turned toward the viewer, no readable text.

Composition: vertical editorial framing with the raised arm leading the eye into the node cluster; generous negative space on the opposite side.

No readable text, no logos, no additional characters.
```

### SCENE 03 — THE PRINT REVIEWER (Editorial / Craft)

```text
SCENE 03 — THE PRINT REVIEWER

Illustrate the exact same character seated sideways on a simple low stool at a minimal workbench, holding one large printed abstract layout sheet up with both hands to inspect it closely. His expression is critical, quiet and satisfied, eyes lowered toward the sheet.

ENVIRONMENT: A restrained print-studio atmosphere suggested only through editorial shapes: a neat stack of ivory sheets with black ink marks, a simple cylindrical ink roller resting on the bench, a thin horizontal line of small blank sheets hanging above like a drying line, and a single small yellow registration mark beside the sheet he holds. Fine paper grain and subtle cross-hatched shading on the fabric and paper edges. Ivory background, no realistic machinery.

Composition: side three-quarter angle, the held sheet creating a clean white frame around his face; balanced asymmetrical weight toward the paper stacks.

No readable text, no logos, no additional characters.
```

### SCENE 04 — THE WINDOW PAUSE (Personal Brand / Calm Confidence)

```text
SCENE 04 — THE WINDOW PAUSE

Illustrate the exact same character seated comfortably on a wide, minimal architectural ledge beside a tall abstract window frame, one knee raised and one forearm resting on it, the other hand relaxed on the ledge beside a closed black laptop. He looks slightly outward and upward with a composed, thoughtful expression.

ENVIRONMENT: A minimal interior suggested by a single tall black-outlined window rectangle, a few restrained diagonal hand-drawn light-ray strokes falling across the ledge, one warm-yellow circular shape positioned outside the frame as an abstract sun, and a thin floor line below. Ivory negative space dominates; no cityscape, no realistic architecture, no curtains or plants.

Composition: wide, calm editorial layout with the tall window on one side and generous open space on the other for potential headlines; figure relaxed but clearly recognizable.

No readable text, no logos, no additional characters.
```

### SCENE 05 — THE BUILDER (Launch / Product)

```text
SCENE 05 — THE BUILDER

Illustrate the exact same character crouched on one knee on a low, minimal geometric platform, carefully placing a single warm-yellow rectangular block at the top of a small rising structure of clean black-outlined modular cards and blocks. His expression is focused and quietly determined, body leaning into the action.

ENVIRONMENT: A sparse conceptual workshop floor marked by a thin horizon line, a few scattered minimal blocks and flat cards around the platform, delicate hand-drawn construction guide lines and tiny yellow alignment dots, plus one small abstract upward motion stroke. No tools, no realistic workshop clutter, no background scenery.

Composition: dynamic diagonal from the kneeling pose up to the yellow block being placed; strong silhouette, generous ivory space around the structure.

No readable text, no logos, no additional characters.
```

### SCENE 06 — THE SIGNAL OPERATOR (Hero / Launch Control)

```text
SCENE 06 — THE SIGNAL OPERATOR

Illustrate the exact same character standing behind a slim, minimal console of abstract dials and horizontal sliders, calmly adjusting one warm-yellow dial with his right hand while his left hand rests on the console edge. His gaze is level, steady and forward-looking with quiet authority.

ENVIRONMENT: A minimal editorial control space: the console drawn as clean black vector geometry with restrained gray bars and a few yellow indicator dots, a series of fine hand-drawn concentric arc lines radiating softly behind him (not a filled circle), and two small floating rectangular panels with plain gray bars. Thin floor line, ivory background with printed grain, ample negative space above for website headlines.

Composition: frontal three-quarter hero framing, character dominant above the console, symmetrical restraint broken by one bold yellow accent.

No readable text, no logos, no additional characters.
```

---

## 5. Placement and pairing rules

| Context | Scene | Pairing | Background |
|---|---|---|---|
| Homepage hero (light) | 06 Signal Operator or 04 Window Pause | Full wordmark lockup in the negative space | `#F7F5EF` ivory |
| Homepage hero (dark) | 06 Signal Operator (transparent background export) | Dark lockup | `#171717` charcoal |
| About / founder story | 04 Window Pause | "The Architect" caption, never a personal bio claim | Ivory |
| Product / launch pages | 05 Builder, 02 Node Solver | Product name lockup "(illustrative example)" | Ivory |
| Docs / engineering culture | 01 Architect, 02 Node Solver | Section headers only | Ivory / white |
| Editorial / print / case studies | 03 Print Reviewer | Wordmark + editorial rules | Ivory paper |
| Social avatar / icon | Tight crop of the face from the approved hero | Symbol only, no wordmark (per icon rule) | Yellow or ivory |

- **Clear space:** when paired with the lockup, keep `1x` (64 master units, per `01-logo-system.md`) between the illustration and the lockup, plus `0.5x` outer margin; around a standalone character, keep minimum clearance equal to the height of the hoodie hood opening. Never crop closer than the chest in avatar uses, and never crop through the face, hood, or yellow piping.
- **Wordmark pairing:** like Mailchimp's mascot rule, the character is normally paired with the `Yusuf Soft` wordmark so the asset builds brand recall; the icon/symbol-only exception applies to small avatars, app icons, and favicons. Never substitute the illustration for the logo.
- **Dark surfaces:** use a transparent-background export or an ivory editorial frame. Never invert the character to make the hoodie white, never add a yellow glow or drop shadow, never place black ink outlines directly on `#171717`.
- **RTL / Arabic layouts:** mirror the *layout* (text column and negative space), **never mirror the character** unless a dedicated RTL-approved asset is generated and signed off — mirrored drawstrings/piping and hand orientation break continuity with the reference.
- **Text overlay:** never overlay headlines onto the face, hood, or hands. Use only the designated negative space described in each scene.

---

## 6. Do / Don't

**DO**
- Attach the original reference image on every generation.
- Paste Section 2 + Section 2.1 verbatim, then one scene block.
- Keep `#F5B900`, `#171717`, `#F7F5EF`, muted skin tones, and restrained gray only.
- Keep paper grain and hand-drawn varying-weight ink outlines.
- Archive approved assets with IDs and change log entries.

**DON'T**
- Change hair, face shape, mustache/stubble, skin tone, apparent age, hoodie, trousers, or yellow piping.
- Add glasses, watches, headphones, suits, jackets, lanyards, laptops with glowing screens, or brand logos inside the illustration.
- Add blue, purple, red, neon, gradients, 3D shading, glossy highlights, anime eyes, or cartoon proportions.
- Place the character in photorealistic scenes or composite him into photographs.
- Use an AI-generated derivative as the reference for the next generation.
- Paraphrase the lock block or merge two scene blocks into one prompt.
- Claim the character is a literal portrait of the founder in legal or press materials without approval; he is a brand asset ("The Architect").
