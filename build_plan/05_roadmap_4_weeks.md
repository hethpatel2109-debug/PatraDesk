# 05 — Roadmap: 4 Weeks to a Tested Wedge

> Tags: `[From Research]` = dossier/project-file evidence. `[Proposed]` = plan decisions pending founder approval. The stack below follows the *recommendation* in `03_architecture_and_data_model.md` — HTML/CSS/JS prototype → Electron shell — and is **not adopted** until approved (`CLAUDE.md` §7). `[From Research]`
> Rule for all 4 weeks: **every week ends with something the brother can click and judge on a real document.** No invisible "backend week." `[Proposed]`
> **Date:** 2026-12-15

## Week 1 — Truth week: baseline, template, fonts (NO app code beyond a throwaway page)

**Goal:** Replace assumptions with measurements (T1 + T2) and gather the one approved template.

| Day | Milestone (shippable/judgeable) | Evidence it decides |
|---|---|---|
| 1–2 | Run **T1** with the brother: timed Word affidavit + workflow notes. Record layout, fonts, pain ranking. | `[From Research]` baseline = wedge metric |
| 3 | Run **T2**: layout truth + tricky-word print comparison (legacy vs Lohit/Noto Unicode). | `[From Research]` F6 scope, font choice |
| 4 | Brother supplies **one approved affidavit sample** → place redacted copy in `documents/samples-redacted/`, original in `documents/templates/`; fill approval stamp (`approved_by/on`). | `[From Research]` CLAUDE.md §5 governance |
| 5 | Throwaway HTML page: fields form (paper-prototype style) + live Gujarati preview using bundled Lohit/Noto fonts. Brother pokes it; note confusion points. | `[Proposed]` cheapest F2/F4 sanity check |

**Exit gate:** Baseline minutes documented; layout + top legacy font named; approved sample filed; prototype page clicked by brother without founder rescue. *If T1/T2 contradict dossier assumptions, update `01`–`02` before Week 2.*

## Week 2 — Wedge v0: template → fields → preview → export (browser prototype)

**Goal:** The golden path (F1+F2+F4+F7+F9) working in plain HTML/CSS/JS, openable in any browser — no installer yet.

| Day | Milestone | Tag |
|---|---|---|
| 1 | Template loader: reads the Week-1 approved sample converted into the Template JSON structure (placeholders `{{…}}`, fields list, paragraphs). | `[Proposed]` (governance `[From Research]`) |
| 2 | Field form + live preview side-by-side; required-field validation; Gujarati labels. | `[From Research]` (editable fields, formatting preserved) |
| 3 | Structured editor: edit any paragraph (text/alignment/bold/underline) with formatting intact; tricky-word QA page live. | `[Proposed]` |
| 4 | Review gate (F9): checklist screen blocks export until verified; audit log line written locally. | `[From Research]` (human review rule) |
| 5 | **Export DOCX + PDF** from the preview; open DOCX in Word + LibreOffice on a clean machine; print both. Run **T4** checklist. | `[Proposed]` method; `[From Research]` R3 risk |

**Exit gate:** Brother completes one real affidavit in the browser prototype, correctly formatted, exports open cleanly elsewhere. *This is the first honest T5 rehearsal — founder present is allowed this once.*

## Week 3 — Migration + typing: legacy import (F5) and layout mode (F6)

**Goal:** Win the two dossier-proven blockers: old-file migration `[From Research]` and layout lock-in `[From Research]`.

| Day | Milestone | Tag |
|---|---|---|
| 1 | DOCX importer: extract text + font names from brother's 3 real files (T3 set). Unknown-font hard-stop + highlighted preview (per `02_...` §5). | `[Proposed]` method |
| 2 | FontMap #1 (his top legacy font): mapping table as data file; conversion round-trip on the 3 files; brother proofreads every line. | `[From Research]` (font class) + `[Proposed]` (build order) |
| 3 | Converted file opens as editable document → save as "My Template." Migration moment demo, fully offline (cable pulled). | `[Proposed]` |
| 4 | Typewriter-layout mode inside the editor (toggle), OR paste/import-first strengthening — whichever T2 evidence demands. Brother types a paragraph timed, both ways. | `[From Research]` (need) |
| 5 | Local library: save/open/search documents + templates (JSON files), autosave-draft recovery demo (kill mid-edit, reopen, restore offered). | `[Proposed]` |

**Exit gate:** T3 passes on 3/3 real files (or failures logged into FontMap work-list with dates); brother's typing-speed question answered with a number, not an opinion.

## Week 4 — Package + duel: Electron shell, pilot install, T5 verdict

**Goal:** A real installer on a real second PC, and the pass/fail speed duel that decides what happens next. `[Proposed]`

| Day | Milestone | Tag |
|---|---|---|
| 1 | Wrap the working prototype in **Electron** (if stack approved in `03_...`); offline installer; fonts bundled; zero network code paths verified. | `[Proposed]` (trade-off `[From Research]`) |
| 2 | Pilot install on brother's daily PC (pen-drive, cable pulled during demo). He runs his normal queue for a day; founder logs struggles only. | `[From Research]` (design-partner method) |
| 3 | Fix top struggle-log items only. Re-run T4 print check on the pilot PC. | `[Proposed]` |
| 4 | **T5 speed duel:** same document class, Word (T1 baseline) vs PatraDesk, timed, uncoached. Record minutes, errors, "use tomorrow?" verdict. | `[From Research]` (wedge proof) |
| 5 | Verdict + next-30-days note: pass → recruit users 2–3 (brother's peer ring `[From Research]`) and template #2; fail → struggling metric names the Week-5 fix before any expansion. Update `INDEX.md` + roadmap from evidence. | `[Proposed]` |

**Exit gate (the only gate that matters):** Faster on document #1 + zero shaping errors (T4) + brother says yes. Everything after Week 4 — second template, CSC pilot, SEO pages `[From Research]` — is earned by this gate, not scheduled around it.

## Explicitly NOT in these 4 weeks

- ❌ Second document type, other languages, Mac/Linux `[From Research]` (v1 non-goals)
- ❌ Payments/licensing enforcement, accounts, cloud anything `[Proposed]` (free during validation, per `04_...` §4)
- ❌ OCR/AI, full word-processor features, template marketplace `[Proposed]`
- ❌ Tauri/Rust learning detour `[From Research]` (deferred decision, `03_...` §1)
- ❌ Any legal wording authored by the app/founder beyond filing approved samples `[From Research]` (CLAUDE.md §5)
