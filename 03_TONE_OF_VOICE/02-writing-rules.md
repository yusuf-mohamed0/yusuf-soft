# Yusuf Soft — Writing Rules

**Version:** 1.0.0 · **Date:** 2026-12-23 · **Owner:** Brand Governance
**Canonical name:** `Yusuf Soft` · Arabic: `يوسف سوفت`
**Primary tagline:** `Build what lasts.` · Arabic: `أبني ما يدوم.`
**Secondary tagline:** `Software with a signature.`

> Applies to all English and Arabic copy: product UI, documentation, website, marketing, support, legal notices, and decks. Research basis: Google Developer Style — Voice and tone (https://developers.google.com/style/tone), IBM Type Scale (https://www.ibm.com/design/language/typography/type-scale/), Linear Brand Guidelines (https://linear.app/brand), Supabase Brand Guidelines (https://supabase.com/brand).

---

## 1. Grammar and Sentence Craft

| Rule | English | Arabic |
|---|---|---|
| Active voice by default | "We saved your draft." not "Your draft has been saved." | «حفظنا مسودتك.» not «تم حفظ مسودتك من قِبلنا.» |
| One idea per sentence | Split compound explanations. | تجنّب الجمل الطويلة المتداخلة؛ فصل المعنى في جمل قصيرة. |
| Second person for the reader | "you," not "the user" in UI copy | أنت / اختر / أدخل؛ تجنّب «المستخدم» في واجهة المنتج |
| "We" for the company | "We could not save your changes." | «تعذّر علينا حفظ التغييرات.» أو «لم نتمكن من حفظ التغييرات.» |
| Avoid "let's" | "Set up your workspace" not "Let's set up your workspace" | تجنّب «لنُقم بـ» في التعليمات المباشرة |
| No filler *please* in procedures | "To view the page, select **View**." | «لعرض الصفحة، اختر «عرض».» |
| Reserve *please* / «يرجى» | Only in formal legal or exceptional requests where avoidance would sound abrupt | فقط في السياق الرسمي أو الاعتذار |
| Parallel structure in lists | All items start with the same grammatical form | توحيد صيغة العناصر في القوائم |
| Plain instructions | No "simply," "just," "it's easy," "quickly," "at this time," "please note" | لا «ما عليك سوى»، «بسهولة»، «في غاية السهولة»، «يرجى الملاحظة» |

**Sentence length target**
- UI labels and microcopy: 1–8 words (EN); 1–8 words (AR).
- Error and confirmation messages: 1–2 sentences, maximum ~20 words per sentence (EN); equivalent concise MSA (AR).
- Documentation paragraphs: 2–4 sentences; maximum ~25 words per sentence (EN).
- Marketing headlines: under 10 words (EN); concise, natural MSA (AR).
- If a sentence needs three commas to be understood, rewrite it as two sentences or a short list.

---

## 2. Casing

### 2.1 English

| Element | Casing | Example |
|---|---|---|
| Brand name | Canonical title case | `Yusuf Soft` |
| Primary logotype artwork | All-caps **only inside the artwork** | `YUSUF SOFT` (artwork only) |
| Company in running copy | Title case | `Yusuf Soft` never `YUSUF SOFT`, `YusufSoft`, `Yusuf soft`, `Yousef Soft` |
| Product line | Title case, masterbrand + descriptor | `Yusuf Soft Atlas (illustrative example)` |
| Feature / module | Sentence case | "Shared workspace" (illustrative example) |
| UI buttons, menu items, field labels, headings | Sentence case | "Save changes", "Create workspace", "Billing details" |
| Proper nouns (people, organizations, countries) | Title case | "Arabic", "English" |
| Acronyms | Spell out on first use; uppercase the acronym only if standardized | "API" after "application programming interface" where first defined |
| Code identifiers, file paths, commands | Exact literal casing in monospace | `yusufsoft.com`, `GET /v1/items`, `config.json` |

**Never use ALL CAPS for emphasis** in copy, headings, emails, or social posts. All-caps is reserved for the primary logotype and for genuine technical identifiers.

### 2.2 Arabic

- Use Standard Arabic capitalization conventions: Arabic has no case; do not apply English title case to Arabic words.
- Brand: `يوسف سوفت` — exact spelling with a single space between the two words.
- Tagline: `أبني ما يدوم.` — with the period.
- Quoted UI labels use Arabic corner quotes: «حفظ التغييرات».
- Keep Latin product/code identifiers inside Arabic text in their exact original casing, wrapped in `<span dir="ltr">` in HTML or LRM isolates where needed.

---

## 3. Punctuation and Exclamation Policy

### 3.1 Exclamation marks

**Default: zero exclamation marks.** This follows Google Developer Style guidance and Yusuf Soft's calm, confident voice.

| Surface | Policy |
|---|---|
| Product UI, errors, confirmations, billing | **Never** |
| Documentation, API reference, changelogs | **Never** |
| Standard marketing, website, email, social | **Never** |
| Legal, governance, notices | **Never** |
| Exception | A single exclamation mark in a founder-authored, clearly labeled personal announcement, with Brand Owner approval. Never more than one; never stacked (`!!`), never paired with emoji. |

Replace excitement with specificity: instead of "Big news!", write what changed and why it matters.

### 3.2 Other punctuation

| Mark | Rule |
|---|---|
| Period | Use at the end of full sentences in prose and error messages; omit on short UI labels, buttons, and headings. |
| Arabic period | «.» — Arabic full stop; do not substitute the English `.` in Arabic sentences. |
| Comma | English `,` and Arabic `،` respectively. |
| Question mark | English `?` and Arabic `؟` respectively. |
| Colon | Use to introduce a list or a cause; no space before it in English, no space before it in Arabic. |
| Quotation marks | English `"` for UI strings in docs; Arabic « » for quoted labels and terms. |
| Ellipsis | Avoid in UI and error states; it reads as uncertainty or an unfinished load state. |
| Emoji | **Not permitted** in product UI, docs, marketing, support, legal, or corporate social. Limited exception only in explicitly approved founder-personal posts, never paired with the brand logotype or "The Architect." |
| Parentheses | Use sparingly; required for `(illustrative example)` labels on all example product names. |
| Ampersand / slash | Write "and" in prose; reserve `&` for locked logotype or proper names only. Avoid "and/or" — state the alternatives plainly. |
| Serial comma | Use the Oxford comma in English lists for clarity. |

---

## 4. Numbers, Dates, Currency, and Units

| Element | English (default global) | Arabic (full parity) |
|---|---|---|
| Digits | Western digits `0–9` | Arabic-Indic digits `٠–٩` in Arabic UI and prose; Western digits permitted inside code, API examples, and technical identifiers |
| Thousands / decimals | `1,250` and `3.5` | `١٬٢٥٠` and `٣٫٥` |
| Percent | `95%` (no space) | `٩٥٪` (no space) |
| Dates | `23 December 2026` (day month year, unambiguous); ISO `2026-12-23` in logs, APIs, and filenames | `٢٣ ديسمبر ٢٠٢٦` |
| Time | `14:30 UTC` with explicit time zone when relevant | `١٤:٣٠ التوقيت العالمي المنسّق` |
| Currency | State the ISO code on first use: `USD 100`, `EGP 500`; never assume `$` means USD in a global context | `١٠٠ دولار أمريكي` / `٥٠٠ جنيه مصري` or ISO code with Arabic digits |
| Ranges | `1–10` (en dash, no spaces) | `١–١٠` |
| Version numbers | `v1.0.0` (SemVer, lowercase v) | `الإصدار ١٫٠٫٠` or `v1.0.0` in code contexts |
| File sizes / units | `10 MB`, `250 ms` (space between number and unit) | `١٠ ميغابايت`، `٢٥٠ ملّي ثانية` |

**Rule:** Never imply a currency or locale by punctuation alone. When a figure matters, state the unit, currency, and time zone explicitly.

---

## 5. UI Label Rules

1. **Sentence case everywhere** in English UI: "Save changes", not "Save Changes" or "SAVE CHANGES".
2. **Use verbs for actions:** "Create workspace", "Reset password", "Invite member", "Export CSV". Avoid nouns as button labels ("Workspace", "Password").
3. **Be specific about scope:** "Delete this item" instead of "Delete"; "Discard unsaved changes" instead of "Cancel" in destructive dialogs where clarity matters.
4. **One primary action per screen or dialog.** Secondary actions are visually subordinate and plainly worded ("Keep editing", "Cancel").
5. **No marketing in UI.** Do not put taglines, exclamation marks, or brand personality flourishes inside functional flows.
6. **Placeholder text is not a label.** Always provide a persistent visible label; placeholders may show format only (`name@example.com`).
7. **Error text sits next to the field**, states what is wrong and how to fix it, and never uses color alone.
8. **Maximum width:** keep single-line buttons and menu items short enough to avoid wrapping in both English and Arabic at 200% zoom.
9. **Accessible names:** icon-only controls need an `aria-label` / accessible name in the active locale; never rely on a tooltip alone.
10. **Consistent pairs:** "Sign in" / "Sign out" (EN), «تسجيل الدخول» / «تسجيل الخروج» (AR) — never mix "Log in" and "Sign in".

---

## 6. Arabic ↔ English Bilingual Rules and RTL Considerations

### 6.1 Parity standard

- Arabic is a **co-equal target language**, not a translation queue. A feature, page, email, or announcement is not "complete" until both locales pass review.
- Transcreation over literal translation: preserve meaning, register (MSA), warmth, and brevity. Idiomatic English phrasing must not be calqued into Arabic.
- The same 4 voice traits apply in Arabic: Exact, Direct, Warm, Confident — calibrated in natural MSA.
- Canonical constants are never altered in translation: `يوسف سوفت` and `أبني ما يدوم.` are fixed.
- Secondary tagline `Software with a signature.` is English-canonical; its approved Arabic rendering is «برمجيات ببصمة.» and must be used consistently when a bilingual secondary line is needed.

### 6.2 Mixed-script rules

| Situation | Rule |
|---|---|
| Brand in Arabic sentence | `يوسف سوفت` — no Latin spelling inserted unless quoting a URL or code identifier |
| English product descriptor inside Arabic | Keep descriptor in its exact English casing inside `<span dir="ltr">`, or use the approved Arabic descriptor from `02-brand-architecture.md` |
| URLs, emails, code, API paths | Always LTR-isolated: `https://...`, `GET /v1/items`, `name@example.com` in original script |
| Numbers in code / API | Western digits inside code blocks even on Arabic pages |
| Punctuation after LTR isolate | Place sentence punctuation in the surrounding RTL context correctly; test visually |

### 6.3 RTL layout and typography

1. **`dir="rtl"` and `lang="ar"`** on Arabic document or container roots; `dir="ltr"` on embedded code blocks, URLs, and English identifiers.
2. **Mirror directional layout:** navigation, breadcrumbs, sidebars, alignment, reading order, back/forward arrows, and step indicators flip. Do **not** mirror non-directional icons (a checkmark, a chart axis, a play icon) or brand illustration scenes with readable text.
3. **Text alignment:** right-align Arabic body copy; keep numeric tables aligned consistently by column type rather than flipping numbers themselves.
4. **Arabic typography scale:** apply the IBM Type Scale adjusted-scale rule — **decrease Arabic point size to 95% while keeping the same line height as the default (Latin) scale** (https://www.ibm.com/design/language/typography/type-scale/). This prevents letter overlaps and tight spacing from taller ascenders and longer descenders. Token definitions live in `04_DESIGN_TOKENS`.
5. **Line length:** validate Arabic paragraphs at 45–75 characters after the 95% adjustment; avoid justified alignment that produces uneven word spacing.
6. **Fonts:** use the Arabic typeface specified in `04_DESIGN_TOKENS`; never force a Latin-only font to fall back arbitrarily.
7. **"The Architect" in RTL:** the character's locked identity, outfit, palette, and art direction never mirror or change; only the surrounding composition and any readable labels adapt.
8. **Test at 200% zoom and narrow viewports** in Arabic before release; word expansion and RTL reflow are common failure points.

---

## 7. Terminology Table (Approved / Avoid)

Use the approved term on the left in every surface and both languages. Never use an "avoid" variant for stylistic variety.

| Concept | Approved (EN) | Approved (AR) | Avoid (EN) | Avoid (AR) |
|---|---|---|---|---|
| Company | `Yusuf Soft` | `يوسف سوفت` | `YusufSoft`, `Yousef Soft`, `Yusuf soft`, `YUSUF SOFT` in copy | «يوسف سوفت» بلا مسافة، «يوسف سوفت» بأحرف لاتينية |
| Primary tagline | `Build what lasts.` | `أبني ما يدوم.` | Any paraphrase in tagline position | أي صياغة أخرى في موضع الشعار النصي |
| Secondary tagline | `Software with a signature.` | `برمجيات ببصمة.` | "Software with a soul", "Made with care" as tagline substitutes | «برمجيات بروح» |
| Branded character | "The Architect" | «المعماري» | "the mascot", "the founder's avatar", "Yusuf" | «الشخصية»، «صورة المؤسس» |
| Account access | "Sign in" / "Sign out" | «تسجيل الدخول» / «تسجيل الخروج» | "Log in", "Login", "Log out" | «دخول» / «خروج» بمفردها في الأزرار الرسمية |
| Workspace | "Workspace" | «مساحة العمل» | "Environment", "Hub", "Portal" | «البيئة»، «المركز» |
| Draft | "Draft" | «مسودة» | "Unsaved work", "Temporary copy" | «عمل غير محفوظ» كمصطلح ثابت |
| Save action | "Save changes" | «حفظ التغييرات» | "Submit", "Apply", "Commit" in UI buttons | «إرسال» أو «تطبيق» لزر الحفظ |
| Delete action | "Delete" | «حذف» | "Remove", "Purge", "Erase" | «إزالة»، «مسح» |
| Error | "We could not…" | «تعذّر علينا…» / «لم نتمكن من…» | "Oops", "Something broke", "Fatal error" | «عوطة»، «حدث خلل غامض» |
| Support contact | "Contact support" | «تواصل مع الدعم» | "Reach out", "Hit us up" | «راسلنا»، «تواصل معنا» بصيغة غير رسمية |
| Documentation | "Documentation" | «التوثيق» | "Docs" in formal headings, "Guides" as a synonym | «الأدلة» كبديل للمصطلح |
| Release notes | "Release notes" | «ملاحظات الإصدار» | "What's new", "Changelog" used interchangeably | «ما الجديد» كبديل لمصطلح ثابت |
| Changelog | "Changelog" | «سجل التغييرات» | "Update log", "History" | «سجل التحديثات» |
| Billing | "Billing" | «الفوترة» | "Payments", "Plans & stuff" | «المدفوعات» كمصطلح للصفحة |
| API | "API" | «واجهة برمجة التطبيقات» (API) | "Interface", "Connector" | «الرابط» |
| Example product name | `Yusuf Soft <Descriptor> (illustrative example)` | `يوسف سوفت <وصف> (مثال توضيحي)` | Any product name without the illustrative label | أي اسم منتج دون «مثال توضيحي» |
| Legal status | "Formal trademark clearance and registration are pending." | «إجراءات الفحص والتسجيل الرسمية للعلامة التجارية ما زالت قيد الإتمام.» | "Registered trademark", "®", "™" as a claim | «علامة تجارية مسجّلة»، «®» كادعاء |

---

## 8. Localization Workflow

Every public string follows this pipeline. No string ships in one language only.

1. **Author (EN source).** Write in the approved voice, terminology, and casing; mark all non-translatable tokens (brand name, code identifiers, URLs, variable placeholders like `{count}`) in the source.
2. **Internationalization check.** Confirm strings are externalized (no hard-coded text in code), placeholders are named rather than positional, and pluralization rules are handled by the localization framework for both English and Arabic (Arabic has six plural forms; do not concatenate translated fragments).
3. **Transcreate (AR).** A native Arabic writer produces MSA copy with the same meaning, register, and brevity. Do not machine-translate final UI or marketing copy.
4. **Native review.** A second native reviewer checks accuracy, terminology table compliance, voice traits, and cultural appropriateness.
5. **Layout and RTL QA.** Apply the 95% Arabic point-size adjustment with unchanged line height; verify `dir="rtl"`, mirrored layout, LTR isolation for code/URLs, no clipping at 200% zoom, and correct punctuation.
6. **Voice QA.** Run the checklist in `03_TONE_OF_VOICE\01-voice-and-tone.md` on both locales.
7. **Legal QA.** Verify claims, example labels, and trademark status wording (see `08_GOVERNANCE\01-usage-policy.md`).
8. **Parallel release.** Ship EN and AR in the same release window. If a string cannot be localized in time, hold the surface rather than publishing English-only with an "Arabic coming soon" footnote.
9. **Feedback loop.** Log terminology additions and translation issues in the quarterly brand audit (`08_GOVERNANCE\02-approval-workflow.md`); update this table through the change-request process.

**Terminology owner:** Brand Governance, with native Arabic review sign-off. Adding or changing a term requires a changelog entry in `08_GOVERNANCE\CHANGELOG.md`.
