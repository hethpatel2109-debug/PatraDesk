# 02 — MVP Feature Spec: PatraDesk v1

> Tags: `[From Research]` = dossier/project-file evidence. `[Proposed]` = concrete v1 decision pending founder approval.
> Project constraints honored throughout: Gujarati essential, formatting preserved, reusable templates, offline-first, simple UI (`CLAUDE.md` §4) `[From Research]`; never invent legal wording, approved samples only, human review required, protect personal info (`CLAUDE.md` §5) `[From Research]`.
> **Date:** 2026-12-15

## 1. Must-have v1 features

| # | Feature | Concrete v1 behavior | Tag |
|---|---|---|---|
| F1 | **One approved template library** | Ship exactly **1 starter template** (proposed: affidavit) + a "My Templates" area. Template body text comes only from an approved sample file placed in `documents/templates/` by the founder/brother — the app never generates, paraphrases, or "improves" legal wording. Each template carries an `approved_by` + `approved_on` stamp shown in-app. | `[From Research]` (governance) + `[Proposed]` (count/type) |
| F2 | **Field-fill drafting** | Template contains `{{placeholders}}` (e.g., `{{applicant_name}}`, `{{village}}`, `{{date}}`). App renders a simple form (Gujarati labels + English hints) on the left, live preview on the right. Typist fills fields; preview updates instantly. | `[From Research]` (MVP scope: editable personal-info fields) |
| F3 | **Full-text editing with formatting preserved** | After field-fill, typist can edit the entire document text (insert/delete/replace) without losing margins, alignment, spacing, or signature blocks. Editing is plain structured text (paragraphs + alignment), not a fragile mini-Word. | `[From Research]` (proper formatting) |
| F4 | **Gujarati Unicode correctness** | All stored/exported text is Unicode. Bundled fonts: **Lohit Gujarati / Noto Serif Gujarati + Noto Sans Gujarati**, chosen because dossier evidence shows typists/courts already target these for Unicode output. Visible shaping test page in-app (known tricky words) for QA. | `[From Research]` (font names) + `[Proposed]` (bundling) |
| F5 | **Legacy-file import (offline)** | Import an existing `.docx` written in a legacy font (SULEKH-class) → detect font → convert to Unicode **on this PC** → open as editable document/template candidate. Unsupported/impossible conversion = clear error listing the sample (see §4), never silent garbling. | `[Proposed]` (directly attacks cloud-only DraftUnicode gap `[From Research]`) |
| F6 | **Typing-layout support** | A **typewriter-layout on-screen/keyboard mode** (બ ક મ ન mapping) with Unicode output inside the editor, toggleable on/off. If validation (T2) shows the brother already pastes/imports more than he types, F6 may shrink to paste-first — decide from evidence, not preference. | `[From Research]` (need) + `[Proposed]` (form) |
| F7 | **Export: DOCX + PDF** | One click → `.docx` (Unicode, correct fonts referenced) and/or print-ready `.pdf` with identical rendering. Export must look right on a machine **without** PatraDesk. | `[From Research]` (editable generation + export) |
| F8 | **Local document library** | Save/open/search own documents + own templates on disk (see data model in `03_...`). Autosave + named saves; reopening a 2-year-old file never garbles (Unicode). | `[Proposed]` |
| F9 | **Human-review gate** | Before export, an explicit review checklist screen: "Read the full document. Check names, village, dates, numbers. Wording comes from approved sample `X` (approved by/on) — do not use until reviewed." Export button disabled until checked. This is a product rule, not a suggestion. | `[From Research]` (`CLAUDE.md` §5) |
| F10 | **Fully offline operation** | No account, no login, no network calls, ever. Installer + license/trial (if any) work with cable pulled. Personal data never leaves the PC. | `[From Research]` (offline-first) |

## 2. Explicit non-goals for v1

- ❌ **No AI/OCR** scan-to-text (Lekhak's lane) — no uploads, no credits, no cloud. `[From Research]`
- ❌ **No legal drafting/advice:** no invented wording, no clause suggestions, no citation lookup. Templates are human-approved samples only. `[From Research]`
- ❌ **No cloud sync, accounts, collaboration, or multi-device anything.** `[Proposed]`
- ❌ **No full word-processor clone** (tables, images, headers/footers, track-changes): v1 supports paragraphs, alignment, bold/underline for titles/signature blocks only. `[Proposed]`
- ❌ **No other languages/states, no Mac/Linux builds:** Gujarati + Windows only. `[From Research]` (long-term vision ≠ v1)
- ❌ **No template marketplace / user accounts / payments in-app** until validation gates pass. `[Proposed]`
- ❌ **No Pramukh-forcing:** never require the user to relearn typing to use v1. `[From Research]` (layout lock-in)

## 3. Step-by-step user workflow (the golden path)

1. **Open app** (offline). Home screen: document-type list (1 starter template) + "Import old Word file" + "My Documents." `[Proposed]`
2. **Choose template** → field form appears (each field: Gujarati label, example placeholder, required marker). `[Proposed]`
3. **Fill fields** (name, village, date…) → live Unicode preview updates; half-forms/matras render with bundled fonts. `[From Research]`
4. **Edit text if needed** (customer correction on the spot) — formatting survives edits. Typewriter-layout mode toggle available here. `[From Research]`
5. **Review gate:** checklist + "I have read and verified this document" → only then Export enables. `[From Research]`
6. **Export** DOCX and/or PDF to a chosen folder; app logs filename + template + timestamp locally (audit trail, no content uploaded anywhere). `[Proposed]`
7. **Save** as a reusable "My Template" / reopen later from My Documents. `[Proposed]`

Import path (migration moment): **Import old Word file → font detected → converted to Unicode → opens in the same editor → save as My Template → export.** `[Proposed]`

## 4. Input / output formats

**Inputs**
- Field values: typed/pasted Unicode text (Gujarati script preferred; English allowed inside fields). `[Proposed]`
- Template files: founder-supplied approved samples → converted once into PatraDesk's template format (JSON-ish structure in `03_...`), stored under `documents/templates/`. `[Proposed]`
- Import: `.docx` files (legacy-font class, e.g., SULEKH/GOPIKA/LMG-class fonts `[From Research]`) + plain `.txt` UTF-8. `[Proposed]`
- *(Later, off the v1 critical path: `.pdf` import is read-only/view, never silently "converted.")* `[Proposed]`

**Outputs**
- `.docx` — Unicode text, Lohit/Noto fonts referenced, paragraphs/alignment preserved. Must open correctly in MS Word **and** LibreOffice. `[Proposed]`
- `.pdf` — print-ready, pixel-identical Gujarati rendering (Chromium PDF path — see `03_...`). `[Proposed]`
- Local saves: PatraDesk's own document files on disk (human-readable JSON + exported DOCX/PDF alongside). `[Proposed]`

**Formats explicitly rejected in v1 (with a clear message, §5):** `.doc` (97–2003 binary), password-protected files, scanned-image-only files. `[Proposed]`

## 5. Failure and error handling

| Failure | User sees (Gujarati-first, plain words) | App does |
|---|---|---|
| Imported DOCX font unknown / unmappable | "This file uses font **X**, which PatraDesk doesn't recognize yet. Nothing was changed." + option to save the original untouched | Refuses conversion; keeps original file intact; logs font name in a local "unknown fonts" list for the founder. Never guesses → never garbles. `[Proposed]` |
| Conversion partially mappable | Side-by-side preview: mapped text vs problem spots highlighted; typist confirms spot-by-spot or aborts | No silent substitutions; unmapped characters shown as `�` with position list. `[Proposed]` |
| Missing required field at export | Field highlighted; export blocked: "Fill **Name** to export." | Review gate stays closed until required fields non-empty. `[Proposed]` |
| Gujarati shaping looks wrong (known-bug words) | In-app QA page lists pass/fail per word; export allowed but flagged with warning | Founder fixes font/shaping before release; typist warned, never silently shipped. `[From Research]` (documented matra/half-form bugs) |
| Crash / power cut mid-edit | On reopen: "Recovered draft from HH:MM — restore?" | Autosave every field/keystroke burst to a local draft file; restore offered, never forced. `[Proposed]` |
| Disk full / export path unwritable | "Can't save here — choose another folder." Original draft untouched. | Export is atomic (write temp → rename). `[Proposed]` |
| Template lacks approval stamp | Template hidden from library with note "Waiting for approval" | Governance enforced by data (`approved_by`), not by honor system. `[From Research]` (§5) |
