# 03 — Architecture and Data Model: PatraDesk

> Tags: `[From Research]` = dossier/project-file evidence. `[Proposed]` = recommendation in this plan — **the stack is NOT adopted until the founder approves it after reading this file** (`CLAUDE.md` §7). `[From Research]`
> Audience note for the founder: every technical term is explained in one plain sentence the first time it appears.
> **Date:** 2026-12-15

## 1. Recommended simple stack (proposed, phased)

**Strategy: prototype in plain HTML/CSS/JS first (runs in any browser), then wrap in Electron for the packaged Windows app. No framework (no React) in v1.** `[Proposed]`

| Layer | Choice | Why (plain words) | Evidence |
|---|---|---|---|
| **UI** | Semantic HTML5 + modern CSS3 + ES6+ JavaScript, one page per screen, small JS modules per feature | The founder is learning exactly this stack (BCA Full Stack); a browser page can be tested instantly with zero install; the same page later becomes the desktop app unchanged. | `[From Research]` (`CLAUDE.md` §3 mandates this stack family; §2 = founder level) |
| **Desktop shell** | **Electron** (bundles Chromium browser + Node.js runtime) | JavaScript-only — no second language to learn. Identical Chromium rendering on every machine, which is the *safest* option for Gujarati text shaping consistency. Cost: big installers (80–150MB) and higher RAM (150–300MB idle) — acceptable for a counter PC, revisit only if users complain. | `[From Research]` (Electron trade-offs, InfoWorld + benchmark sources in dossier) |
| **Rejected for v1: Tauri** | — | Tauri is smaller/faster (<10MB, 30–50MB RAM `[From Research]`) **but** needs Rust + JavaScript (two languages for a beginner solo founder) and its OS-native WebView can render Gujarati slightly differently per machine — the exact inconsistency PatraDesk cannot afford. Revisit only after v1 users exist. | `[From Research]` |
| **Storage** | **Local files + one small SQLite database** (SQLite = a single-file database that lives on the PC; no server needed) | Documents/templates are just files the typist can find, copy, and back up; SQLite handles search/history reliably offline. Start simpler: JSON files on disk; add SQLite only when search/history needs it (see §2 note). | `[Proposed]` (SQLite use is *proposed*, not assumed — per `CLAUDE.md` §7) |
| **DOCX export** | Generate DOCX via a small JS library that writes the standard Word file format (paragraphs, alignment, bold/underline, font names) | Typist must be able to hand over an editable Word file; library must work offline with zero network. Pick the most-maintained minimal option at build time; verify output in Word **and** LibreOffice before release. | `[Proposed]` |
| **PDF export** | Electron/Chromium "print to PDF" of the preview page | Guarantees the PDF looks pixel-identical to the on-screen Gujarati — the whole point (§4 F4). | `[Proposed]` |
| **Legacy-font conversion** | Founder-maintained mapping tables (legacy byte/character → Unicode), one table per font family, stored as data files | This is the deep, narrow expertise competitors charge for; keeping mappings as editable data files means new fonts can be added without code changes. Conversion runs 100% locally. | `[From Research]` (DraftUnicode font list: GOPIKA, LMG, ARUN, AVANTIKA, BHASHA, BHARTI, CHITRA, DWARIKA class) + `[Proposed]` (implementation) |

**Offline vs cloud decision:** **100% local, zero cloud in v1.** `[From Research]` (project rule: offline-first; dossier: buyers already pay for offline counter software; cloud upload of affidavits is a trust liability `[From Research]`). No accounts, no telemetry, no activation server. Future licensing (if validation supports it) must use an offline license file with grace period — never a phone-home check. `[Proposed]`

## 2. Core entities and schema (concrete v1)

Everything lives in one app-data folder on the user's PC, e.g. `Documents\PatraDesk\` — chosen/exported files are normal `.docx`/`.pdf` the typist controls. `[Proposed]`

### Entities

**Template** (approved sample → reusable skeleton)
```json
{
  "id": "affidavit_v1",
  "doc_type": "affidavit",
  "title_gu": "સોગંદનામું",                 
  "approved_by": "Founder brother (name)",
  "approved_on": "2026-12-20",
  "source_sample": "documents/samples-redacted/affidavit-approved.docx",
  "version": 1,
  "fields": [
    { "key": "applicant_name", "label_gu": "અરજદારનું નામ", "required": true },
    { "key": "village",        "label_gu": "ગામ",              "required": true },
    { "key": "date",           "label_gu": "તારીખ",            "required": true }
  ],
  "body_gu": "…approved sample text with {{applicant_name}} placeholders…",
  "paragraphs": [ { "text": "…", "align": "justify", "bold": false } ]
}
```
Rule enforced by data, not trust: a template with empty `approved_by` never appears in the library (see `02_...` §5). `[From Research]` (CLAUDE.md §5)

**Document** (one filled affidavit)
```json
{
  "id": "2026-12-20_afidavit_ramjibhai",
  "template_id": "affidavit_v1",
  "created_at": "2026-12-20T11:30:00+05:30",
  "field_values": { "applicant_name": "…", "village": "…", "date": "20-12-2026" },
  "edited_paragraphs": [ { "text": "…", "align": "justify" } ],
  "reviewed": true,
  "reviewed_at": "2026-12-20T11:42:00+05:30",
  "exports": [ { "file": "affidavit_ramjibhai.docx", "at": "…" } ]
}
```

**FontMap** (one per legacy font family)
```json
{ "font_family": "SULEKH-class", "version": 1,
  "map": { "અ": "અ", "†": "ક્", "...": "…" } }
```
Unmapped characters = hard stop with preview (never silent garble). `[Proposed]`

**Draft** (crash recovery) — the in-progress Document auto-saved with `saved_at`; offered for restore on next launch. `[Proposed]`

**Settings** — default export folder, last-used template, typing-layout on/off, UI language (Gujarati-first). `[Proposed]`

### Storage plan (simple first)
- v1-alpha: **plain JSON/TXT files** in the app-data folder (templates, documents, font maps, settings). Human-inspectable with Notepad — perfect for a beginner learning to debug. `[Proposed]`
- Add **SQLite** only when the library outgrows files (search across hundreds of documents, history/audit queries). The file layout above maps 1:1 onto future tables (`templates`, `documents`, `font_maps`, `exports_log`), so this is an upgrade, not a rewrite. `[Proposed]`

## 3. Offline/local vs cloud tradeoffs (explicit)

| Choice | Gets us | Costs us | Verdict |
|---|---|---|---|
| **Fully local (chosen)** | Works with no internet; personal data never leaves PC (trust `[From Research]`); zero server cost; installs from pen-drive | Updates/support are manual; license enforcement is weaker (piracy risk `[From Research]`) | ✅ v1 |
| Cloud converters/OCR | No install; "magic" scan-to-text | Uploads sensitive affidavits `[From Research]`; per-page cost; needs internet typists may not have | ❌ (competitors' lane) |
| Hybrid (local app + optional cloud) | Best of both eventually | Double the surface area for a solo beginner; privacy story muddies | ❌ v1; revisit post-validation |

## 4. Key technical risks and mitigations

| Risk | Why it bites | Mitigation in this plan |
|---|---|---|
| **R3 Gujarati shaping correctness** `[From Research]` (wrong matra/half-forms documented even in Google/Microsoft stacks) | A visibly wrong affidavit destroys trust instantly | Bundle Lohit/Noto Gujarati fonts `[From Research]`; Chromium rendering (identical everywhere) `[From Research]`; in-app tricky-word QA page + pre-release test list (see `04_...` T4); PDF export locks the correct pixels `[Proposed]` |
| **R4 Layout lock-in** `[From Research]` | Pramukh-only UI = day-1 abandonment | Typewriter-layout mode toggle (F6) + import/paste-first path; validated by T2 before building deep IME `[Proposed]` |
| **R5 Stack mismatch for beginner** `[From Research]` (Tauri = Rust+JS) | Two-language learning curve stalls a solo student | HTML/CSS/JS prototype → Electron (JS-only) `[Proposed]`; no React/framework in v1 `[Proposed]` |
| **R6 WebView inconsistency** `[From Research]` | Same document renders differently per PC (Tauri path) | Avoided by choosing Electron's bundled Chromium `[Proposed]` |
| **R1 Legal accuracy** `[From Research]` | Wrong/invented wording → rejection/liability | Approval-gated templates + review gate (F1/F9); app contains zero generated legal text `[From Research]` (project rule) |
| **R2 Personal-data exposure** `[From Research]` | Affidavits are sensitive | Local-only storage, no network code paths, no upload buttons anywhere `[Proposed]` |
| **Legacy conversion edge cases** (unknown fonts, partial maps) | Silent garbling = worse than Word | Hard-stop + highlighted preview; unknown-font log drives map priorities `[Proposed]` |
| **DOCX fidelity drift** (Word vs LibreOffice vs recipient PC) | Export opens differently at the office | Unicode + named standard fonts; mandatory cross-open test (T4) before any release `[Proposed]` |

## 5. Module map (for the beginner-friendly build order in `05_roadmap_4_weeks.md`)

`ui/` (screens) → `templates/` (loader + field form) → `editor/` (structured paragraphs + preview) → `fonts/` (bundled Gujarati fonts + QA page) → `convert/` (legacy import + FontMaps) → `export/` (DOCX writer + PDF) → `store/` (JSON files, draft autosave) → `review/` (checklist gate). Each module is a small folder of plain JS files — no build step until packaging. `[Proposed]`
