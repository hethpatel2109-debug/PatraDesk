# 03 — Users and Pain Points: PatraDesk

> **[V]** verified from cited source · **[E]** estimate/inference · **[A]** assumption to validate with the founder's brother (first tester, per README).
> Date: 2026-12-15

## 1. Real user workflows (JTBD)

**Persona: taluka Gujarati typist / document drafter** [A — validate field-by-field]

A customer walks in with a request (often handwritten notes or an old copy). The typist's job-to-be-done: **"Give me a correct, court/office-ready Gujarati document, fast, spelled right, formatted right — while the customer waits."**

Typical flow today [A, consistent with README problem statement]:
1. Open last similar document in MS Word (or type fresh).
2. Retype/edit the variable parts; fight fonts (install Guj_Regular_SULEKH-type fonts per-PC [V]).
3. Fix formatting: margins, spacing, alignment, signature blocks.
4. Print / hand over DOCX; customer may take it to a notary/office.
5. Save the file as tomorrow's "template."

## 2. Frequent complaints / friction points (evidence)

| Pain | Evidence | Label |
|---|---|---|
| Repetitive typing, editing, formatting + Gujarati input make each document slow | Founder's brother workflow, per `README.md` problem statement | [V — project source] |
| Non-Unicode legacy-font text becomes **completely garbled/unreadable** when copied elsewhere or the font is missing; font may not even be findable online | Microsoft Q&A: Guj_Regular_SULEKH document garbled in online form / font change | [V](https://learn.microsoft.com/en-us/answers/questions/5153391/facing-issue-with-text-typed-in-a-certain-font-in) |
| Gujarati **half-forms don't join** in MS Word (explicit halant shown) — "considered incorrect Gujarati"; suspected OpenType/`gujr2` shaping refusal by Word | GitHub issue on Rasa font, open since 2020, updated 2025-10-30 | [V](https://github.com/rosettatype/yrsa-rasa/issues/18) |
| Typing in Word 2021 **repeats characters** ("Sagar" → `સસસાગસાગસાગર`); fix suggested = reset Word / repair Office | Microsoft Q&A | [V](https://learn.microsoft.com/en-us/answers/questions/5227542/when-i-try-to-write-gujarati-font-in-msword-2021-f) |
| Wrong/short **િ matra** typeset in some words (e.g. "શિવશક્તિ") in Google Docs with Rasa font | google/fonts issue #9223 | [V](https://github.com/google/fonts/issues/9223) |
| Grammatical glitches reported in Microsoft's Gujarati Shruti font; user unsure how to get a fix | Microsoft Q&A | [V](https://learn.microsoft.com/en-us/answers/questions/4902156/gujarati-font-shruti-typing-error) |
| Typists' hands are trained on **legacy layouts** (Sulekh, Typewriter બ ક મ ન, Harikrishna); switching to Pramukh/Unicode layout destroys typing speed | Unikboard marketed precisely as "zero learning curve" Pramukh alternative keeping old layout | [V](https://gujaratifontsconverter.com/unikboard) |
| Legacy-font drafts risk **rejection** — courts/govt increasingly require Unicode | DraftUnicode built for advocates/typists/courts to avoid e-Courts rejection | [V](https://www.draftunicode.com/) |
| Every new PC needs the same legacy fonts hunted down and installed | Garbled-text Q&A (user installed "a bunch of Gujarati fonts") | [V] |
| Handwritten/scanned drafts must be fully retyped before editing | Lekhak.app sells exactly this OCR-to-DOCX fix at 25 credits/page | [V](https://lekhak.app/blog/affidavit-typing-service-for-legal-challenge) |

## 3. Edge cases typists hit [E/A — confirm with brother]

- **Joint/half-form-heavy names and places** rendered incorrectly → printed affidavit looks wrong to a notary.
- **Mixed Gujarati + English** (names, survey numbers, dates) in one line — font switching breaks rhythm.
- **Re-printing an old document years later** on a new PC: font missing → garbled [V-observe the SULEKH case].
- **Customer correction on the spot** ("change the village name") → whole page reflows; spacing/alignment must be re-fixed manually.
- **Pen-drive transfer** of DOCX to another shop/office PC without the font bundle.

## 4. Adoption blockers

1. **Layout lock-in (highest risk):** If PatraDesk forces Pramukh-layout typing, a fast typewriter-layout typist loses speed on day 1 → abandonment. Mitigation: ship legacy-layout IME support (Unikboard proves the need [V]) or at minimum paste/import-first workflow.
2. **"Word is already paid for and familiar"** — PatraDesk must save visible minutes on the *first* document, not promise future savings [E].
3. **Trust with personal data:** Affidavits contain sensitive personal details; any cloud upload pattern (competitors' model [V]) is a reason typists may prefer offline PatraDesk — *if* PatraDesk communicates "your data never leaves this PC" [E].
4. **Fear of wrong legal wording:** Typists copy-paste proven text; a template tool that invents wording will be rejected (and CLAUDE.md §5 forbids it). Templates must come from **approved samples** + human review [V — project rule].
5. **Price sensitivity:** Counter-software anchor is ₹499/3mo–₹1,999/yr with free trials [V]; charging more without a trial will stall adoption [E].

## Sources
- Project problem statement: `README.md` (local repo)
- Garbled SULEKH text in Word: https://learn.microsoft.com/en-us/answers/questions/5153391/facing-issue-with-text-typed-in-a-certain-font-in
- Half-forms not joining in MS Word (Rasa): https://github.com/rosettatype/yrsa-rasa/issues/18
- Characters repeating in Word 2021: https://learn.microsoft.com/en-us/answers/questions/5227542/when-i-try-to-write-gujarati-font-in-msword-2021-f
- Wrong િ matra (google/fonts #9223): https://github.com/google/fonts/issues/9223
- Shruti font glitch: https://learn.microsoft.com/en-us/answers/questions/4902156/gujarati-font-shruti-typing-error
- Unikboard legacy-layout typing: https://gujaratifontsconverter.com/unikboard
- DraftUnicode court Unicode: https://www.draftunicode.com/
- Lekhak.app OCR typing: https://lekhak.app/blog/affidavit-typing-service-for-legal-challenge
