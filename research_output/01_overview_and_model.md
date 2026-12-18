# 01 — Overview and Model: PatraDesk

> **Assumption noted:** The research prompt's `[TARGET_STARTUP_OR_SPACE]` placeholder is taken to mean **PatraDesk** — a standalone, offline-first desktop application for Gujarati government and administrative document drafting, per `README.md` / `CLAUDE.md`. No production MVP exists yet; this is pre-product research.
>
> **Evidence labels:** **[V]** = verified from a cited source below. **[E]** = estimate / inference. **[A]** = assumption to validate with the founder's brother (first tester).
>
> **Date:** 2026-12-15

## 1. What PatraDesk does (proposed)

A Windows desktop app where a Gujarati typist/drafter:

1. Picks an approved, reusable template (e.g., affidavit, government application, certificate-related application).
2. Fills editable personal-information fields (name, village, date, etc.).
3. Edits the generated Gujarati document with formatting preserved.
4. Exports a printable / editable file (e.g., DOCX/PDF) — fully offline, no account, no cloud upload of personal data.

Core promise: **"Same document, typed once, correctly formatted every time — without fighting Word, fonts, or the internet."**

## 2. Core value proposition

| Pain today [V] | PatraDesk answer |
|---|---|
| Repetitive full retyping + reformatting in MS Word for every new affidavit/application (`README.md`) | Template + field-fill: type the variable parts once, reuse the fixed legal body |
| Legacy Gujarati fonts (SULEKH etc.) become garbled/unreadable when the font is missing or the text is moved to another system/form [V] | Store documents in **Unicode** (Lohit / Noto Serif Gujarati), the format courts/government increasingly require [V] |
| Gujarati shaping bugs in Word — half-forms not joining, characters repeating, wrong િ matra [V] | Render/edit with fonts and shaping tested for Gujarati; export to DOCX/PDF so the *printed* result is stable |
| Offline counters with unreliable internet [A] — competitors already sell "works offline" as the headline feature [V] | Offline-first by design; no login, no cloud dependency |
| Personal data (names, Aadhaar-adjacent details) pasted into online converters/services [A] | Data never leaves the PC — a trust + legal-safety selling point |

## 3. Target customer segments (ICP)

**Primary ICP (beachhead):** Independent Gujarati document drafters / typing-shop owners and taluka-level typists who prepare affidavits, applications, and certificates-related paperwork daily in MS Word. The founder's brother is the design partner/tester [V — from README].

**Secondary:**
- CSC / e-Seva / Xerox counter operators who also do typing work — they already buy offline counter software [V: DocuMate, GovDocsFiller exist for exactly this buyer].
- Advocates' clerks / junior advocates' offices preparing Gujarati drafts for court filing (Unicode-mandated) [V: DraftUnicode targets this buyer].

**Anti-ICP (for v1):** Large law firms, English-only typists, users wanting cloud collaboration. Keep v1 narrow: Gujarati + Windows + offline [A].

## 4. Pricing / business model

No pricing exists yet. Evidence from adjacent offline counter software:

- **GovDocsFiller (CSC desktop tools): ₹499 / 3 months, ₹1,999/year**, 7-day free demo [V](https://govdocsfiller.com/for-common-services-centres/govdocsfiller-pricing-plans-csc)
- **DocuMate (CSC/Xerox counter software): free download with ~10 free uses**, then paid [V](https://darshtech.in/)
- **Lekhak.app (Gujarati AI typing service): credit-based, 25 credits/page, 250 free credits** [V](https://lekhak.app/blog/affidavit-typing-service-for-legal-challenge)

**Implied PatraDesk model [E]:** Freemium desktop app — free tier (limited templates/exports) → paid license (~₹1,500–2,500/year per PC, matching the observed ₹1,999/year anchor) or one-time license. Per-PC licensing fits counter shops where one PC = one operator. A subscription must work **offline** (license file / periodic offline grace), since the core promise is offline.

**Unit-economics clue [E]:** Distribution cost is near zero once built (download/pen-drive); support cost (Gujarati phone/WhatsApp help) is the real variable cost. At ₹1,999/year, ~500 paying PCs ≈ ₹10 lakh/year gross — meaningful for a solo founder, but support must be systematized (see 04).

## 5. How it makes money — and what it must NOT do

- Sell **time saved + correctness**, not legal advice. Per CLAUDE.md §5: never invent legal wording/citations; templates come only from **approved samples**; every generated document requires **human review** before use.
- Position the legal body text as user-supplied/approved templates, with a clear disclaimer. The moat is workflow + formatting + Gujarati correctness, not legal content creation.

## Sources
- Project definition: `README.md`, `CLAUDE.md` (local repo)
- Lekhak.app affidavit typing (AI OCR service, credit pricing): https://lekhak.app/blog/affidavit-typing-service-for-legal-challenge
- Unikboard (Pramukh alternative, legacy-layout → Unicode): https://gujaratifontsconverter.com/unikboard
- DraftUnicode (legacy font → Unicode conversion for courts): https://www.draftunicode.com/
- GovDocsFiller CSC pricing ₹499/3mo, ₹1,999/yr: https://govdocsfiller.com/for-common-services-centres/govdocsfiller-pricing-plans-csc
- DocuMate CSC/Xerox offline counter software: https://darshtech.in/csc-vle-software.html
