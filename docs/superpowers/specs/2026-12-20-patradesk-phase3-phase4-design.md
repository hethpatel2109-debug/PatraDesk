# PatraDesk Phase 3 & 4 Design — Professional Output & Desktop Packaging

**Date:** 2026-12-20
**Status:** Draft — pending human approval and builder check

## Intent and why

PatraDesk is a standalone, offline-first desktop app for drafting Gujarati government/administrative documents. Phases 1–2 (Drafting Engine + Local Storage) are complete: 7 templates, transliteration, localStorage auto-save, draft list, DOCX/TXT export, print, and a mandatory human-review gate.

Phase 3 (Professional Output) polishes export so documents are easy to produce and share. Phase 4 (Desktop Packaging) turns the web app into an installable desktop application so it works like real desktop software rather than a browser page.

The founder is a first-year BCA student with beginner programming experience. Everything must stay simple, dependency-light, and clearly explained.

## Goals

1. **One-click PDF export** — a single "Export PDF" button that triggers the browser's print dialog pre-set to Save as PDF, instead of the user having to find print themselves.
2. **Desktop application** — an installable `.exe` (Electron) that runs offline, opens `index.html`, and can save drafts as real files on disk (beyond browser localStorage).
3. **Zero new runtime dependencies** — keep the zero-dependency rule for the web app itself; Electron is the only new addition and it's a runtime wrapper, not a library inside the app.
4. **Offline-first preserved** — no network calls required to draft, preview, or export.
5. **Human review gate stays mandatory** — no export (PDF, DOCX, TXT) without the review checkbox.
6. **Gujarati text preserved** — Noto Serif Gujarati font in preview and exports.

## Non-goals

- No server, no backend, no cloud sync.
- No PDF generation library (jsPDF/pdfmake) — Gujarati font embedding is complex and adds a dependency.
- No Tauri (Rust learning curve already rejected).
- No file attachments, no image embedding, no e-signatures.
- No multi-user or collaboration features.

## Anti-goals (would make this a failure even if it works)

- Requiring an internet connection to draft or export.
- Requiring the founder to learn Rust, React, or a new build tool.
- Adding dependencies inside `src/` that a beginner can't read or maintain.
- Exporting documents without the review gate.

## Constraints

- CLAUDE.md rules 3–7 all apply: clean modular code, semantic HTML5, modern CSS3, ES6+, security best practices, error handling, responsive, no unnecessary dependencies, Gujarati text essential, preserve formatting, reusable templates, offline-first, simple interface, never invent legal wording, human review required, protect personal info.
- Tech stack not finalized — Electron is a proposed addition that must be justified (founder knows JS/HTML/CSS; abundant beginner tutorials; gives real file-system access).
- All exports must work offline.

## Approaches considered

### Phase 3 — PDF export

| Approach | Trade-off | Decision |
|---|---|---|
| Keep print-to-PDF only (user finds print manually) | Works today, zero new code, but requires 2–3 manual clicks | Acceptable interim, but not "professional output" |
| **One "Export PDF" button → `window.print()`** | Zero dependencies, one click, keeps app simple | **Selected** |
| Client-side PDF library (jsPDF/pdfmake) | Dedicated Export PDF button, but Gujarati font embedding is hard and it adds a dependency | Rejected |

### Phase 4 — Desktop packaging

| Approach | Trade-off | Decision |
|---|---|---|
| None — stay as offline web app (`index.html` in browser) | Zero packaging effort, but not a real desktop app; drafts stuck in browser localStorage | Rejected for Phase 4 |
| **Electron** | Heavier installer (~100MB), but founder knows JS; abundant beginner tutorials; full file-system access for saving drafts as real files | **Selected** |
| Tauri | Lighter installer, but requires Rust — already rejected by founder | Rejected |

## Decided parts of the how

- Phase 3: Add an "Export PDF" button next to existing export buttons; wire it to `window.print()` with a `beforeprint`/`afterprint` handler that hides the review gate and export toolbar in the printed output so only the document prints.
- Phase 4: Add Electron as a thin wrapper (`main.js`, `package.json`, `electron-builder` config) that loads `file://` the local `index.html`. Add a "Save draft as file" option (Write draft content to a chosen `.txt`/`.docx` file on disk) as the desktop file-system feature.
- localStorage remains the default draft storage; Electron file save is an additional option, not a replacement.
- No changes to the 7 templates or transliteration logic.

## What's left to the builder

- Exact Electron version to pin (latest stable at time of implementation).
- Whether the "Save draft as file" button saves `.txt`, `.docx`, or both.
- App name/version/icon for the Electron installer (founder's preference).
- Where to place Electron files relative to `src/` (e.g., `electron/main.js` at repo root, or inside `src/electron/`).
- Whether to add code-signing for the installer (adds cost/complexity; optional for a personal/offline tool).

---

Once you approve this design, I'll run a builder check (a subagent reads the doc and flags anything unclear), then invoke `superpowers:writing-plans` to produce the task-by-task plan for implementation.