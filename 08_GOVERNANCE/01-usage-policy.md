# Yusuf Soft — Brand Usage Policy

**Version:** 1.0.0 · **Date:** 2026-12-23 · **Owner:** Brand Governance
**Canonical name:** `Yusuf Soft` · Arabic: `يوسف سوفت`
**Primary tagline:** `Build what lasts.` · Arabic: `أبني ما يدوم.`
**Secondary tagline:** `Software with a signature.` / AR: `برمجيات ببصمة.`

> **Legal status — stated accurately, no overclaim:** A DNS lookup showed that `yusufsoft.com` plus the `.io`, `.dev`, `.app`, `.ai`, `.co`, `.net`, and `.eg` variants have **no DNS records** (i.e. appear unregistered). Earlier candidate names `yousseflab.org`, `yusef-labs.com`, and `facebook.com/alyousseflab.eg` exist and were **rejected**. **Formal trademark clearance and registrar confirmation are still required before launch.** Nothing in this system grants or asserts registered trademark rights, secured domain ownership, or freedom to operate. Copyright in original brand materials subsists on creation; trademark registration does not.

---

## 1. Scope and Authority

This policy governs all internal and external use of the Yusuf Soft name, logotype, wordmark, symbol, "The Architect" illustration, palette, typography, taglines, and copy. It applies to employees, contractors, agencies, partners, press, and licensees.

Approved source files live in `05_ASSETS` and `02_IDENTITY_SYSTEM`; token definitions live in `04_DESIGN_TOKENS`. If an asset is missing, request it through `08_GOVERNANCE\02-approval-workflow.md` rather than recreating it.

**Research basis:** Linear Brand Guidelines (https://linear.app/brand), Vercel Geist Brands (https://vercel.com/geist/brands), Supabase Brand Guidelines (https://supabase.com/brand), Mailchimp Brand Assets (https://mailchimp.com/about/brand-assets/) — cited for governance structure only; no third-party wording or marks are reproduced as Yusuf Soft policy.

---

## 2. Name Usage

### Do

- Write `Yusuf Soft` in canonical title case, always two words, in English running copy, headings, UI, email, and legal documents.
- Write `يوسف سوفت` in Arabic with a single space.
- Use `Build what lasts.` and `أبني ما يدوم.` verbatim with the period.
- Use `Software with a signature.` / `برمجيات ببصمة.` as the secondary tagline when more context is needed.
- Treat product lines as proper nouns with the masterbrand (`01_BRAND_STRATEGY\02-brand-architecture.md`) and label every illustrative example product name `(illustrative example)` / `(مثال توضيحي)`.

### Don't

- Never write `YusufSoft`, `Yousef Soft`, `Yusuf soft`, `Yousuf Soft`, `يوسفسوفت` (no space), or any variant.
- Never type `YUSUF SOFT` in prose, headings, UI, or email; all-caps is permitted **only inside the primary logotype artwork**.
- Never use the name in a third party's business, product, service, application, publication, or domain name.
- Never use a confusingly similar name, handle, or domain that suggests affiliation.
- Never refer to Yusuf Soft as "Yusuf Soft app" or "the Yusuf Soft company" when context already establishes the brand, and never describe it as a personal brand in customer-facing copy.

---

## 3. Logo and Lockup Usage

### Do

- Use only approved files from `05_ASSETS\logo` and `05_ASSETS\brand-marks`.
- Choose the variant for the **destination background**, not your editor or browser theme (Vercel Geist / Supabase rule):
  - Soft Ivory White `#F7F5EF` or other light background → charcoal lettering variant.
  - Deep Charcoal Black `#171717` or other dark background → ivory/white lettering variant.
  - Warm Golden Yellow `#F5B900` → charcoal lettering variant unless `02_IDENTITY_SYSTEM` specifies a contrast-approved exception.
  - One-color print → approved one-color black or white wordmark.
- Preserve proportions, spacing, and colors; export as SVG or high-resolution transparent PNG.
- Give the mark generous breathing room and respect the clear space defined in `02_IDENTITY_SYSTEM`; no graphics, borders, textures, or text enter the clear space.
- Use the primary logotype for formal and legal contexts; use smaller hierarchy tiers only where `02_IDENTITY_SYSTEM` permits.

### Don't

- Do not stretch, skew, rotate, outline, drop-shadow, bevel, or add gradients to any mark.
- Do not repaint approved logo files (including swapping charcoal for gold). Request a variant instead.
- Do not recompose, simplify, or combine the mark with another logo, icon, badge, or illustration without written approval.
- Do not place the mark on busy imagery, low-contrast backgrounds, or golden-yellow text on ivory (`#F5B900` on `#F7F5EF` is `1.63:1`; charcoal on ivory is `16.44:1`, charcoal on gold is `10.09:1`).
- Do not use the mark in a way that implies endorsement, sponsorship, partnership, or certification of another product or business.
- Do not use the mark as a favicon-only substitute for the approved symbol where a lockup is required, or below the minimum size in `02_IDENTITY_SYSTEM`.

---

## 4. "The Architect" Mascot Usage

Locked reference: `05_ASSETS\illustration\reference\Creative Tech Workspace Portrait.png`. Identity, outfit, art direction, and palette are **LOCKED**; only pose, expression, scene, and environment may change (`01_BRAND_STRATEGY\03-brand-personality.md`).

### Do

- Use approved illustration assets from `05_ASSETS\illustration` with the locked black hoodie with thin yellow piping, black trousers, very short cropped black hair, elongated oval face, subtle mustache and short stubble.
- Keep the contemporary editorial vector + hand-drawn ink illustration language: refined varying-weight black outlines, organic imperfect contours, flat color blocking, subtle paper grain, generous negative space, balanced asymmetry.
- Give the character generous space; never overlay headlines across his face, hands, or hoodie piping.
- Pair with the masterbrand lockup where brand identification is required; respect clear space.

### Don't

- Do not alter his face, hair, mustache/stubble, hoodie, trousers, or piping, and do not add glasses, hats, tattoos, patches, or new accessories.
- Do not recolor outside Warm Golden Yellow `#F5B900`, Deep Charcoal Black `#171717`, Soft Ivory White `#F7F5EF`, muted natural skin tones, and restrained neutral gray.
- Do not convert to photorealism, 3D, anime, glossy rendering, corporate icon flatness, or a photographic composite; no blue/purple/red/neon/multicolor gradients.
- Do not mirror-flip the character in RTL layouts; recompose or use an RTL-approved asset.
- Do not place him in violent, political, religious, romantic, medical-emergency, superhero, or culturally specific scenes.
- Do not caption him as the founder, attribute quotes to him, or imply personal endorsement or that the founder performed the depicted action.
- Do not use a mascot costume, AI re-generation of a different character identity, or derivative merchandise without written approval.

---

## 5. Color and Typography Usage

### Colors

| Do | Don't |
|---|---|
| Use the canonical palette: `#F5B900`, `#171717`, `#F7F5EF`, muted natural skin tones, restrained neutral gray | Use blue, purple, red, neon, or multicolor gradients |
| Consume semantic roles from `04_DESIGN_TOKENS` in code and design files | Hard-code hex values in product components |
| Use charcoal text on ivory (`16.44:1`) or on golden yellow (`10.09:1`) | Use golden-yellow text on ivory (`1.63:1`) |
| Proof golden yellow physically for print (`07_APPLICATIONS\04-merch-and-print.md`) | Substitute metallic, fluorescent, or foil finishes |

### Typography

| Do | Don't |
|---|---|
| Use typefaces and type styles defined in `04_DESIGN_TOKENS` | Introduce unapproved display fonts or mix multiple decorative typefaces |
| Apply the **95% Arabic point-size adjustment with unchanged line height** (IBM Type Scale) | Force Arabic into the Latin scale, causing overlap or tight spacing |
| Set `dir="rtl"` and `lang="ar"` on Arabic containers; isolate Latin identifiers with `dir="ltr"` | Flip readable text as an image or leave mixed-script punctuation broken |
| Use sentence case in English UI and labels; canonical title case for `Yusuf Soft` | Use ALL CAPS for emphasis or write `YUSUF SOFT` outside the logotype |

---

## 6. Partner, Press, and Developer Usage Policy

### 6.1 Permitted uses without a separate license

Third parties may use the `Yusuf Soft` name in plain text to **truthfully** describe a factual relationship or reference, provided the use is not promotional branding, does not imply endorsement, and follows canonical spelling:

- "Works with Yusuf Soft" / "Integrates with Yusuf Soft" — **only when a real, approved integration exists**.
- "Yusuf Soft is a software brand" in editorial, analyst, or news context.
- Accurate reporting of publicly published facts from the approved boilerplate (`03_TONE_OF_VOICE\04-naming-and-taglines.md`).

### 6.2 Uses requiring prior written permission

- Any use of the logotype, wordmark, symbol, "The Architect," taglines, or other brand assets.
- Co-branding, partner badges, "Powered by Yusuf Soft" marks, case studies, and joint events.
- Use in a company, product, service, application, publication, domain name, social handle, or trademark application.
- Merchandise, promotional collateral, paid advertising, or commercial distribution of brand assets.
- Open-source projects bearing the Yusuf Soft name or marks: **a software/code license never grants trademark permission**; separate written trademark approval is required (Vercel Geist Brands principle).
- Press kits, screenshots for commercial materials, or reproduction of "The Architect" in articles.

### 6.3 Attribution and notice requirement

Any permitted third-party reference that includes Yusuf Soft marks must display the approved legal notice in a clear, conspicuous location (footer, end of document, or adjacent to the material).

### 6.4 Misuse triggers

Permission may be refused or withdrawn for: misleading or false statements; implied affiliation, sponsorship, or endorsement; use in another party's name or domain; confusingly similar marks; modification of assets; commercial use without license; use on defamatory, unlawful, discriminatory, or objectionable material; or use suggesting registered rights that do not exist.

---

## 7. Trademark and Copyright Notice Boilerplate

> **Notice wording must reflect pending status until clearance and registration are completed. Do not add ® or ™ as a claim of registration.**

### 7.1 Internal / published brand materials — pending status (current approved wording)

**English**
> Yusuf Soft, يوسف سوفت, "Build what lasts.", "Software with a signature.", and "The Architect" are brand identifiers of Yusuf Soft. Formal trademark clearance and registration are pending. All original brand artwork, illustration, copy, and design-system materials are subject to copyright and may not be reproduced, modified, or distributed without written permission.

**Arabic**
> «يوسف سوفت» و«Yusuf Soft» و«أبني ما يدوم.» و«برمجيات ببصمة.» و«المعماري» معرّفات تجارية لعلامة يوسف سوفت. إجراءات الفحص والتسجيل الرسمية للعلامة التجارية ما زالت قيد الإتمام. تخضع جميع أعمال الرسم والنسخ ومواد منظومة التصميم الأصلية لحماية حقوق النشر، ولا يجوز إعادة إنتاجها أو تعديلها أو توزيعها دون إذن كتابي.

### 7.2 Third-party permitted reference — pending status

**English**
> Yusuf Soft is referenced by name with permission for factual description only. Yusuf Soft, its marks, taglines, and "The Architect" illustration are proprietary to Yusuf Soft; formal trademark clearance and registration are pending. No affiliation, sponsorship, or endorsement is implied.

**Arabic**
> يُشار إلى «يوسف سوفت» بالاسم بإذن للوصف الموضوعي فقط. تملك يوسف سوفت اسمها وعلاماتها وشعاراتها النصية ورسوم «المعماري»؛ وإجراءات الفحص والتسجيل الرسمية ما زالت قيد الإتمام. لا يُستنتج من ذلك أي ارتباط أو رعاية أو تأييد.

### 7.3 Post-registration update rule

Only after written confirmation from Legal that a specific mark is registered in a specific jurisdiction may the notice be updated to include the registered-mark symbol and registration number for that jurisdiction. Update `CHANGELOG.md` and all templates simultaneously. Until then, §7.1 and §7.2 are mandatory verbatim.

---

## 8. Enforcement and Requests

1. **Permission requests:** submit to Brand Governance via the change-request process in `08_GOVERNANCE\02-approval-workflow.md`, including requester identity, intended use, surfaces, territories, duration, and draft artwork.
2. **Violation handling:** request correction and removal first; escalate unauthorized commercial use, impersonation, or confusingly similar registration to Legal.
3. **No implied waiver:** silence or informal permission does not constitute a license.
4. **Audit:** all third-party uses and asset versions are reviewed quarterly (`08_GOVERNANCE\02-approval-workflow.md` §5).
