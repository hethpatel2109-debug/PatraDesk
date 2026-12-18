# 05 — Opportunities and Risks: PatraDesk

> **[V]** verified from cited source · **[E]** estimate/inference · **[A]** assumption to validate.
> Date: 2026-12-15

## 1. Business / technical / regulatory risks

| # | Risk | Evidence / basis | Severity |
|---|---|---|---|
| R1 | **Legal accuracy:** Invented/incorrect affidavit wording → rejected filing or liability. CLAUDE.md §5: never invent legal wording/citations; approved samples only; human review mandatory | Project rule [V — CLAUDE.md local] | **High** (mitigated by template governance) |
| R2 | **Personal-data breach/misuse:** Affidavits hold sensitive personal info; cloud competitors normalize uploading it [V] | Lekhak/DraftUnicode upload model [V] | High impact, low likelihood if offline-only |
| R3 | **Gujarati shaping correctness:** Wrong matra/half-form output ships to a notary/court — visible, trust-killing. Bugs exist even in Google Fonts/Microsoft stacks [V] | Rasa િ-matra issue [V](https://github.com/google/fonts/issues/9223); Word half-form issue [V](https://github.com/rosettatype/yrsa-rasa/issues/18) | **High** (core quality risk) |
| R4 | **Typing-layout lock-in:** Typists' speed is legacy-layout-bound; a Pramukh-only UI = day-1 abandonment | Unikboard's entire pitch [V](https://gujaratifontsconverter.com/unikboard) | **High** |
| R5 | **Tech-stack mismatch for a beginner solo founder:** Tauri needs Rust+JS [V]; Electron is JS-only but 80–150MB installers / 150–300MB idle RAM [V] | InfoWorld/Electron-Tauri comparisons [V] | Medium–High |
| R6 | **Rendering inconsistency (Tauri):** OS WebView differences (WebKit vs Chromium) can shift Gujarati rendering across machines | Electron vs Tauri 2025 comparisons [V] | Medium |
| R7 | **Piracy / price ceiling:** Counter software anchors at ₹1,999/yr with free trials [V]; offline licensing is copyable | GovDocsFiller [V] | Medium [E] |
| R8 | **Incumbent inertia:** "Open last year's Word file" costs ₹0 extra | Workflow observation [A] | Medium–High |

## 2. Defensibility / moats [E]

1. **Template library quality:** Approved, court-ready Gujarati templates — hard to copy quickly, and legally sensitive to fake (R1 protects the moat).
2. **Shop-accumulated templates:** Each user's saved templates raise switching costs over time.
3. **Gujarati support + trust:** Offline, no-upload promise + Gujarati phone support vs faceless converters.
4. **Legacy-import tooling:** Offline SULEKH-class font conversion is a narrow, deep feature cloud tools charge credits for [V: Lekhak 25 credits/page].

No patent/network-effect moat — this is a **workflow + trust + localization** business [E].

## 3. Actionable opportunities (ranked)

1. **Own the Unicode migration moment** [V trend]: "Bring your old Word files — PatraDesk converts and templates them, offline." Ride the court Unicode mandate instead of fighting Word head-on.
2. **First-document speed test:** Beat the brother's Word workflow on document #1; publish the before/after (redacted) as marketing [A].
3. **Typewriter-layout typing bundled in** [V need]: Removes the #1 adoption blocker (R4).
4. **Offline legacy-font import** (SULEKH, GOPIKA, LMG class [V font list]): Directly attacks DraftUnicode's cloud-only gap [V](https://www.draftunicode.com/).
5. **Price at the proven anchor:** Free tier + ≤₹1,999/yr per PC [V anchor] with offline activation.
6. **Per-job SEO:** One page per document type ("Gujarati affidavit format") as Lekhak does [V](https://lekhak.app/blog/affidavit-typing-service-for-legal-challenge).

## 4. Technology note (for the founder's stack decision — NOT yet decided, per CLAUDE.md §7)

Verified trade-offs [V]:
- **Electron:** JS-only (best for a JS-learning BCA founder [V](https://www.infoworld.com/article/3547072/electron-vs-tauri-which-cross-platform-framework-is-for-you.html)), identical Chromium rendering everywhere (safest for Gujarati shaping consistency), but 80–150MB installers, 150–300MB idle RAM [V](https://blog.openreplay.com/comparing-electron-tauri-desktop-applications/).
- **Tauri:** <10MB installers, 30–50MB idle RAM [V](https://gethopp.app/blog/tauri-vs-electron), but requires Rust+JS and tolerates WebView rendering differences [V](https://www.dolthub.com/blog/2025-11-13-electron-vs-tauri/).
- **Recommendation to discuss [E]:** Prototype in plain HTML/CSS/JS first (works in any shell later); for a beginner solo founder, Electron's JS-only path is the lower-risk start unless installer size/RAM proves to be a real customer complaint. **Do not adopt either until prototype #1 is tested with the brother.**

## Sources
- Electron vs Tauri (InfoWorld): https://www.infoworld.com/article/3547072/electron-vs-tauri-which-cross-platform-framework-is-for-you.html
- Electron vs Tauri sizes/RAM: https://blog.openreplay.com/comparing-electron-tauri-desktop-applications/ , https://gethopp.app/blog/tauri-vs-electron , https://www.dolthub.com/blog/2025-11-13-electron-vs-tauri/
- Legal-accuracy rules: `CLAUDE.md` §5 (local repo)
- GovDocsFiller pricing anchor: https://govdocsfiller.com/for-common-services-centres/govdocsfiller-pricing-plans-csc
- Unikboard layout pitch: https://gujaratifontsconverter.com/unikboard
- DraftUnicode fonts/conversion: https://www.draftunicode.com/
