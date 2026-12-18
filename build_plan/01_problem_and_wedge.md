# 01 — Problem and Wedge: PatraDesk

> **Tags:** `[From Research]` = evidence from `./research_output/` (the dossier for this project — no `./research_dossier/` folder exists) or `README.md`/`CLAUDE.md`. `[Proposed]` = a concrete decision in this plan that still needs your approval before coding.
> **Date:** 2026-12-15

## 1. Sharpest underserved user segment

**The taluka-level Gujarati typist / document drafter who prepares affidavits, government applications, and certificate-related applications in MS Word, daily, while the customer waits.** `[From Research]`

- This is the user the project was founded on: the founder's brother prepares Gujarati documents in MS Word, and repetitive typing/editing/formatting/Gujarati input make each document slow. `[From Research]` (`README.md`)
- He is also the first tester and design partner — his real workflow guides development. `[From Research]` (`README.md`)
- Secondary segments (do not target first): CSC/e-Seva/Xerox counter operators who also type, and advocates' clerks preparing Gujarati court drafts. `[From Research]`
- **Anti-segment for v1:** large law firms, English-only typists, cloud-collaboration seekers. `[Proposed]`

**Why this segment is sharpest:** high daily document volume, direct per-document time cost (customer waiting at the counter), a forced migration (Unicode mandate, below), and an existing willingness to pay for offline counter software. `[From Research]` for the mandate and the paying-buyer evidence; `[Proposed]` for the ranking.

## 2. The exact pain point (one sentence)

**Every new document starts from retyping and reformatting in MS Word with fragile legacy Gujarati fonts — so one affidavit costs minutes of repetitive typing, font hunting, and format fixing, and can still come out garbled or rejected.** `[From Research]`

Evidence, in the typist's own workflow order:

1. **Repetitive startup cost:** Open last month's similar file (or type fresh), retype the variable parts, re-fix margins/spacing/alignment/signature blocks. Save it as tomorrow's "template." `[From Research]`
2. **Font fragility:** Non-Unicode legacy-font text (e.g., `Guj_Regular_SULEKH`) becomes **completely garbled/unreadable** when copied elsewhere or the font is missing — and that specific font may not even be findable online. Every new PC needs the same font hunt repeated. `[From Research]`
3. **Gujarati shaping defects in the incumbent tools:** half-forms that do not join in MS Word ("considered incorrect Gujarati"), characters repeating while typing in Word 2021, a wrong/short િ matra in Google Docs with the Rasa font, and grammatical glitches reported in Microsoft's Gujarati Shruti font. `[From Research]`
4. **Forced migration with no good offline path:** Gujarat courts/government increasingly mandate Unicode; legacy-font drafts risk rejection in e-Courts/filing — yet the available converters (DraftUnicode, Lekhak.app) require **uploading personal documents to a web service**. `[From Research]`
5. **Layout lock-in:** Typists' speed lives in legacy layouts (Sulekh, Typewriter બ ક મ ન, Harikrishna). Switching to a Pramukh/Unicode layout destroys typing speed — Unikboard exists solely to promise "zero learning curve" by keeping the old layout. `[From Research]`

## 3. Why existing tools / manual workflows fail

| Current option | Why it fails this user | Tag |
|---|---|---|
| **MS Word + own old files** (the real incumbent) | Familiar and free, but: full retype/reformat per document; garbles without the exact legacy font; documented Gujarati shaping defects. Must be beaten on *first-document* speed, not features. | `[From Research]` |
| **DraftUnicode** | Converts legacy → Unicode for court filing, but conversion-only (no templates, no field-fill, no drafting) and cloud-upload-only for personal documents. | `[From Research]` |
| **Lekhak.app** | Cloud AI/OCR scan-to-DOCX kills retyping of handwritten drafts, but cloud-only, per-page credits (25/page), and output still needs formatting + legal review. | `[From Research]` |
| **Unikboard / Pramukh-type tools** | Solve typing input, not documents: no templates, no formatting, no export workflow. | `[From Research]` |
| **DocuMate / GovDocsFiller** | Prove this buyer pays for offline counter software (free trial → ₹1,999/yr), but do photo/PDF/billing utilities — no Gujarati drafting templates. | `[From Research]` |

**The empty quadrant:** offline + full drafting workflow (templates + fields + edit + export) in Gujarati Unicode. No direct competitor bundles approved templates with editable fields. `[From Research]`

## 4. The initial wedge feature

**[Proposed — needs approval] Offline template drafting for ONE document type, with legacy-file import.**

Concretely, v1's wedge is a single flow that must beat Word on the typist's very next document:

1. Typist opens PatraDesk (offline, no login) and picks **one** approved template — proposed first type: **affidavit** — `[Proposed]`, confirm with the brother which type he types most. `[From Research]` lists affidavits, govt applications, and birth/death-certificate applications in MVP scope.
2. Typist fills only the variable fields (name, village, date, etc.); the fixed body is already formatted in Unicode Gujarati. `[Proposed]`
3. Typist edits anything in plain text (typing support below), reviews it (mandatory human review), and exports print-ready **DOCX + PDF**. `[From Research]` (export/human-review are project rules/scripts, not inventions.)
4. **Migration on-ramp:** typist can import an existing legacy-font Word file and convert it to Unicode **inside the offline app** — no upload. `[Proposed]`, directly attacking DraftUnicode's cloud-only gap. `[From Research]`
5. **Typing on-ramp:** a typewriter-layout typing mode with Unicode output (or at minimum the import/paste-first workflow) so day-1 speed does not collapse. `[Proposed]` — exact scope depends on validation test T2 in `04_validation_and_first_users.md`. `[From Research]` proves the need (layout lock-in).

**Wedge success test (measurable, before any polish):** the brother produces one real affidavit faster in PatraDesk than in Word, correctly formatted, without consultant help. `[Proposed]` — see metrics in `04_validation_and_first_users.md`.
