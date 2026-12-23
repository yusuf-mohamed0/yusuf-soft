# Yusuf Soft — Voice and Tone

**Version:** 1.0.0 · **Date:** 2026-12-23 · **Owner:** Brand Governance
**Canonical name:** `Yusuf Soft` · Arabic: `يوسف سوفت`
**Primary tagline:** `Build what lasts.` · Arabic: `أبني ما يدوم.`
**Secondary tagline:** `Software with a signature.`

> Voice is constant. Tone adapts to context and the reader's state. Yusuf Soft is an English-first global software brand with full Arabic parity; both languages carry the same voice, calibrated natively — never as a literal translation of English phrasing. Research basis: Google Developer Style Guide — Voice and tone (https://developers.google.com/style/tone).

---

## 1. Voice vs. Tone

| | Definition | Yusuf Soft rule |
|---|---|---|
| **Voice** | The stable personality of everything Yusuf Soft writes | 4 traits below, applied in every language, surface, and situation |
| **Tone** | How voice flexes for the reader's context and emotional state | Calibrated by the tone matrix in §3; never changes the underlying voice |

A customer reading an error message and a reader seeing a launch post should sense the **same company** — calm, exact, human — with different levels of warmth, detail, and urgency.

**North star:** a knowledgeable friend who respects your time and tells you the truth. Not a salesperson, not a mascot, not a bureaucracy.

---

## 2. The 4 Voice Traits

Each trait has a target pole and a failure pole. When traits appear to conflict, the tie-breaker order is **Exact → Direct → Warm → Confident** (clarity and truth precede personality).

### 2.1 Exact

**We use the right word, the right name, and the right level of detail.**

- Say what the thing is called in the approved terminology table (`02-writing-rules.md`); never invent a synonym for variety.
- Name the actual state, limit, or constraint instead of softening it with vague qualifiers.
- Distinguish "does not exist yet" from "not available in your plan" from "temporarily unavailable."
- In Arabic, choose standard technical terms and keep them consistent across UI, docs, and marketing.

**Not pedantic:** do not explain concepts the reader already knows, do not lecture, do not hide behind precision.
**Avoid:** "seamless," "robust," "best-in-class," "leverage," "revolutionary," "cutting-edge," "simply," "at this time," "please note."

| Weak | Exact |
|---|---|
| "Seamlessly synchronize your workflow." | "Changes sync when you reconnect." |
| "Our solution delivers robust performance." | "The page loads in under two seconds on a standard connection." *(only with measured evidence)* |
| "Something went wrong." | "We could not save your changes. Your draft is still here." |

### 2.2 Direct

**We lead with the point, then give the next step.**

- Put the outcome or action in the first sentence.
- Use active voice and plain imperatives for instructions; omit filler *please* in step-by-step instructions (Google Developer Style), while keeping respect.
- State what we cannot do plainly when a boundary exists.

**Not blunt:** directness never means coldness or blame. Pair a problem with a remedy; never say "Invalid input" without saying what is valid.
**Avoid:** "We regret to inform you," "It has been determined that," "Kindly be advised," "User error."

| Weak | Direct |
|---|---|
| "Kindly be advised that your session has expired." | "Your session ended. Sign in again to continue." |
| "Invalid input detected." | "Enter an email address in the format name@example.com." |

### 2.3 Warm

**We sound like a person who is glad to help, without performing friendliness.**

- Acknowledge the reader's situation in errors, incidents, and support before giving instructions.
- Use "we" for the company; "you" for the reader. Avoid "let's" (Google Developer Style).
- Let warmth show through consideration — clear labels, saved drafts, honest apologies — rather than through jokes, emojis, or exclamation marks.

**Not casual:** no slang, no pop-culture references, no wackiness, no forced intimacy, no cutesy microcopy.
**Avoid:** "Hey there! 😊", "Oopsie!", "You rock!", "We're your besties," "Super easy!"

| Weak | Warm |
|---|---|
| "Oops! Something broke. Try again!" | "We could not complete that. Your entries are saved — try again in a moment." |
| "Hey champ, ready to crush it?" | "Set up your workspace in three steps." |

### 2.4 Confident

**We state what we know, what we built, and what we stand behind — without exaggerating.**

- Describe capabilities concretely and factually.
- Admit limitations and unknown status without hedging or defensiveness.
- Let the craft speak; do not announce quality with superlatives.

**Not arrogant:** never imply the reader is behind, never compare dismissively to others, never claim superiority without evidence.
**Avoid:** "the only platform," "industry-leading," "effortless," "revolutionary," "we know better."

| Weak | Confident |
|---|---|
| "The world's most innovative platform." | "Software built to stay clear and maintainable after launch." |
| "Obviously, you need to enable this first." | "Enable this before you continue." |

---

## 3. Tone Matrix by Context

| Context | Reader state | Trait emphasis | Tone setting | Hard constraints |
|---|---|---|---|---|
| **Product UI** | Focused, task-driven, scanning | Exact + Direct | Calm, minimal, functional | No marketing language, no jokes, no exclamation marks, sentence-case labels, one clear action |
| **Error states** | Frustrated or blocked | Direct + Warm + Exact | Own the problem first, then give the next step | Name what happened, confirm what was preserved, give one remedy; never blame the user |
| **Marketing** | Evaluating, skeptical | Confident + Craft-driven | Restrained, specific, editorial | No superlatives, no invented metrics, no fake urgency, no exclamation marks in standard copy |
| **Docs / API** | In a hurry, looking for an answer | Exact + Direct | "Knowledgeable friend" (Google Developer Style) | No buzzwords, no "simply / it's easy," no please in procedures, no figurative language |
| **Support** | Upset or uncertain | Warm + Direct + Steady | Acknowledge, investigate, report back plainly | No defensiveness, no blame, no unverified promises, no over-familiarity |
| **Social** | Scrolling, low attention | Confident + Warm | Human, grounded, craft-forward | No hype, no engagement bait, no exclamation-point stacks, mascot rules apply (`03-brand-personality.md`) |
| **Legal / governance** | Checking obligations and rights | Exact + Steady | Precise, formal, unambiguous | No metaphor, no personality flourishes, accurate pending-status statements, no ®/™ registration claim |

### 3.1 Tone calibration scale

| Too casual | Right for Yusuf Soft | Too formal |
|---|---|---|
| "Boom! Your workspace is live 🎉" | "Your workspace is ready." | "The workspace provisioning process has been successfully concluded." |
| "Oops, we messed up big time!" | "We could not save your changes. Your draft is still here." | "An unforeseen exception occurred during the persistence operation." |
| "Just click the thing and you're golden." | "Select **Publish** to make the page visible." | "It is necessary for the user to engage the control designated 'Publish'." |

---

## 4. Before / After Rewrite Examples (English)

Each rewrite applies the 4 traits and removes a specific anti-pattern.

| # | Context | Before (avoid) | After (approved) | Why |
|---|---|---|---|---|
| EN-1 | Product UI heading | "Welcome aboard! Let's get started 🚀" | "Set up your workspace" | Removes exclamation, emoji, slang, "let's" |
| EN-2 | Empty state | "No data yet — it's super easy to add some!" | "Nothing here yet. Create your first item to see it listed." | Exact + Direct; no "super easy" |
| EN-3 | Error state | "Oops! Something went wrong. Please try again later." | "We could not save your changes. Your draft is still here. Try again." | Owns the problem, confirms preservation, gives one step |
| EN-4 | Permission error | "Access denied." | "You do not have permission to edit this page. Ask an admin for access." | Names the cause and the remedy |
| EN-5 | Marketing hero | "Revolutionize your workflow with cutting-edge, seamless software!" | "Build what lasts. Software with a signature." | Canonical taglines; no buzzwords or exclamation |
| EN-6 | Docs procedure | "Simply click here and you're done — it's that easy!" | "To publish a page, select **Publish**." | Google Developer Style: no "simply" or "it's easy" |
| EN-7 | Docs intro | "Please note that at this time, this endpoint is not available." | "This endpoint is not available." | Removes placeholder phrases and "please" |
| EN-8 | Support reply | "User error. You entered the wrong credentials." | "The sign-in did not go through. Check the email address and try again, or reset your password." | No blame; actionable next step |
| EN-9 | Social post | "HUGE announcement!!! You won't BELIEVE what we've been cooking 🔥🔥" | "We have been working on a cleaner way to structure releases. Details on Friday." | Confident, specific, no hype |
| EN-10 | Legal / status | "Yusuf Soft™ is the registered trademark of a global software leader." | "Yusuf Soft is a software brand. Formal trademark clearance and registration are pending." | Accurate legal status; no false ®/™ claim |

---

## 5. Before / After Rewrite Examples (Arabic)

Arabic is written natively with the same 4 voice traits — not translated word-for-word from English. Modern Standard Arabic (MSA) is the baseline for UI, docs, marketing, and legal; the register stays warm but composed.

| # | Context | Before (avoid) | After (approved) | Why |
|---|---|---|---|---|
| AR-1 | Product UI heading | "أهلاً بك! لنبدأ معاً 🚀" | "إعداد مساحة العمل" | Removes exclamation, emoji, and "لنبدأ" partnership flourish |
| AR-2 | Empty state | «لا توجد بيانات، إضافة البيانات سهلة جداً!» | «لا يوجد شيء هنا بعد. أنشئ أول عنصر ليظهر في القائمة.» | Exact + Direct; no condescension |
| AR-3 | Error state | "عذراً! حدث خطأ ما. حاول مرة أخرى لاحقاً." | "تعذّر حفظ التغييرات. مسودتك محفوظة. أعد المحاولة." | Owns the problem, confirms preservation, gives one step |
| AR-4 | Permission error | "تم رفض الوصول." | "لا تملك صلاحية تعديل هذه الصفحة. اطلب الوصول من مدير المساحة." | Names cause and remedy in natural MSA |
| AR-5 | Marketing hero | "ثوّر طريقة عملك ببرمجيات مبتكرة وسلسة!" | "أبني ما يدوم. برمجيات ببصمة." | Canonical Arabic tagline; no buzzwords or exclamation |
| AR-6 | Docs procedure | "ما عليك سوى النقر هنا، الأمر في غاية السهولة!" | "لنشر الصفحة، اختر «نشر»." | No "ما عليك سوى" or "في غاية السهولة" |
| AR-7 | Docs intro | "يرجى الملاحظة أنه في الوقت الحالي لا تتوفر هذه النقطة." | "هذه النقطة غير متوفرة." | Removes placeholder phrasing |
| AR-8 | Support reply | "خطأ من المستخدم: أدخلت بيانات خاطئة." | "لم يكتمل تسجيل الدخول. تحقق من البريد الإلكتروني أو أعد تعيين كلمة المرور." | No blame; clear next step |
| AR-9 | Social post | "إعلان ضخم!!! لن تصدقوا ما نعمل عليه 🔥🔥" | "نعمل على تنظيم أكثر وضوحاً لإصداراتنا. التفاصيل يوم الجمعة." | Confident, specific, no hype |
| AR-10 | Legal / status | "يوسف سوفت علامة تجارية مسجّلة لشركة رائدة عالمياً." | "يوسف سوفت علامة تجارية لبرمجيات. إجراءات الفحص والتسجيل الرسمية ما زالت قيد الإتمام." | Accurate pending status; no false registration claim |

---

## 6. Accessibility and Global-Audience Rules

Based on Google Developer Style — Voice and tone (https://developers.google.com/style/tone) and IBM Design Language accessibility practice (https://www.ibm.com/design/language/).

### 6.1 Global audience

1. **Write for readers with varied English proficiency.** Use common words, short sentences, and consistent terms. Prefer one idea per sentence.
2. **No culturally specific references.** No sports idioms, regional humor, pop-culture callbacks, holiday-only framing, or metaphors that depend on a shared cultural background ("hit it out of the park," "move the needle," "low-hanging fruit").
3. **Translation-ready structure.** Keep sentences self-contained; avoid idioms, phrasal verbs where a single clear verb exists, jokes, and wordplay. Do not split a single meaning across two sentences with an implicit joke.
4. **Arabic parity.** Arabic copy is authored or transcreated by a native Arabic writer and reviewed for meaning, register, and RTL behavior. It is not produced by word-for-word machine translation.
5. **Use plain numbers and explicit units** (§7 of `02-writing-rules.md`) so both locales interpret values identically.

### 6.2 Accessibility in copy

1. **Never rely on color alone.** Write "Required" in the label, not only a red asterisk or colored border (and note: red is outside the brand palette; form error states use approved semantic UI tokens from `04_DESIGN_TOKENS` with text labels).
2. **Describe actions, not appearance.** Link text: "Read the API reference," not "Click here." Icon-only buttons require an accessible name in both languages.
3. **Write useful alternative text** for "The Architect" illustrations: describe the scene's meaning, not the character's physical appearance every time (his locked identity is documented once in `01_BRAND_STRATEGY\03-brand-personality.md`). Example: "The Architect reviewing a printed release plan at his desk."
4. **Error messages must be announced and actionable.** Pair text with `aria-live` semantics in product implementation; never convey an error solely through an icon, toast color, or animation.
5. **No time-pressure language** ("Hurry," "Only today") in accessibility-critical notices; it creates anxiety and excludes users who need more time.
6. **Plain language for cognitive accessibility.** Define necessary technical terms on first use; avoid acronyms unless expanded; keep instructions in numbered, sequential steps.
7. **Screen-reader parity in Arabic.** Set `lang="ar"` and `dir="rtl"` on Arabic containers; mixed English product names inside Arabic text use `<span dir="ltr">` so names read correctly.

### 6.3 Exclusion checks

- No ableist phrasing ("crazy," "insane," "blind to," "lame") in either language.
- No gendered assumptions about the reader ("he/she," "guys"); use "you" in English and neutral second-person constructions in Arabic.
- No regional slang, no dialect in formal copy; Arabic uses MSA unless a specifically approved localized campaign states otherwise.

---

## 7. Voice Review Checklist

- [ ] Exact: Are names, limits, and states stated with approved terminology?
- [ ] Direct: Is the point or next step in the first sentence?
- [ ] Warm: Is the reader's situation acknowledged where needed, without slang or jokes?
- [ ] Confident: Are claims factual and free of superlatives and false legal assertions?
- [ ] Tone matched to context (UI / error / marketing / docs / support / social / legal)?
- [ ] No exclamation marks, buzzwords, idioms, pop-culture references, or "simply / it's easy"?
- [ ] Global-audience and accessibility rules met?
- [ ] Arabic version transcreated, natively reviewed, and RTL-checked (where applicable)?
