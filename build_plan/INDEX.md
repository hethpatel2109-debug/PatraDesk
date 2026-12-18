# Build Plan Index — PatraDesk

> **Input read first:** `./research_output/` (01–05 + SUMMARY.md) + `README.md` + `CLAUDE.md`. No `./research_dossier/` folder exists in this project; `research_output/` is the dossier for this plan. `[From Research]`
> **Tagging:** `[From Research]` = supported by the dossier/project files. `[Proposed]` = a decision in this plan pending founder approval — nothing here adopts a tech stack (CLAUDE.md §7).
> **Date:** 2026-12-15

| File | Contents | Status |
|---|---|---|
| [01_problem_and_wedge.md](01_problem_and_wedge.md) | Sharpest segment, exact pain, why incumbents fail, wedge feature | ✅ Done |
| [02_mvp_feature_spec.md](02_mvp_feature_spec.md) | v1 must-haves vs non-goals, step-by-step workflow, I/O formats, error handling | ✅ Done |
| [03_architecture_and_data_model.md](03_architecture_and_data_model.md) | Recommended simple stack, entities/schema, offline-vs-cloud, technical risks | ✅ Done |
| [04_validation_and_first_users.md](04_validation_and_first_users.md) | 5 validation tests, interview script, success metrics, first 5–10 users | ✅ Done |
| [05_roadmap_4_weeks.md](05_roadmap_4_weeks.md) | Week-by-week plan, small shippable milestones | ✅ Done |

## The plan in 30 seconds

- **User:** taluka Gujarati typist/drafter (brother = first tester). `[From Research]`
- **Pain:** retype + reformat every Word document; legacy fonts garble; Gujarati shaping defects; Unicode mandate forces migration to cloud uploaders. `[From Research]`
- **Wedge:** offline, one-template affidavit drafting with field-fill + Unicode DOCX/PDF export + legacy-file import. `[Proposed]`
- **Stack (proposed, not adopted):** plain HTML/CSS/JS prototype first; Electron shell for the packaged app; local JSON/SQLite storage; zero cloud. See `03_architecture_and_data_model.md`. `[Proposed]`
- **Proof gate:** brother beats his own Word time on a real document before any expansion. See `04_validation_and_first_users.md`. `[Proposed]`
