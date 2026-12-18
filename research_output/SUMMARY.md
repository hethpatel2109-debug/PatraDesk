# SUMMARY — PatraDesk Research Brief

> **Target:** PatraDesk — offline-first Gujarati government/administrative document drafting desktop app (pre-MVP, per `README.md`).
> **Method:** Web-verified competitor/product evidence where possible; **[V]** verified · **[E]** estimate · **[A]** assumption-to-validate. Date: 2026-12-15.
> **Detail:** `01_overview_and_model.md` … `05_opportunities_and_risks.md` in this folder.

## Executive brief

PatraDesk targets Gujarati typists/drafters who today retype and reformat every affidavit/application in MS Word with fragile legacy fonts. The verified market facts: (1) Gujarat courts/government increasingly **mandate Unicode**, stranding legacy-font workflows [V]; (2) typists suffer real, documented Gujarati rendering pain in Word/Google tools — garbled missing-font text, unjoined half-forms, repeating characters, wrong િ matras [V]; (3) a buyer segment already pays for offline counter software at ~**₹1,999/year per PC** with free trials [V]; (4) competitors split into cloud OCR typing (Lekhak), cloud font conversion (DraftUnicode), and typing-layout tools (Unikboard) — **none owns offline + templates + field-fill drafting for Gujarati** [E from verified feature sets]. PatraDesk's wedge: offline Unicode template drafting with legacy-file import and typewriter-layout typing, priced at the proven anchor, validated first against the founder's brother's real Word workflow.

## Top 5 sharp takeaways

1. **Ride the Unicode mandate, don't fight Word.** Courts requiring Unicode [V] force every legacy-font shop to migrate — PatraDesk should *be* the migration path (offline import + convert + template), not a Word replacement pitch.
2. **The #1 adoption blocker is keyboard layout, not features.** Typists' speed lives in Sulekh/Typewriter layouts; Unikboard exists solely to avoid relearning [V]. Bundle legacy-layout typing or an import-first workflow from day 1.
3. **Gujarati correctness is the product.** Documented shaping bugs in Word and Google Fonts [V] mean PatraDesk wins or dies on print-perfect half-forms/matras via tested Unicode fonts (Lohit/Noto) + DOCX/PDF export — budget real testing for this.
4. **Price and trial pattern are already proven.** ₹499/3mo–₹1,999/yr, 7-day/free-use trials, free credits [V] — mirror it, fully offline. Charge for templates/workflow, never per page like cloud OCR [V: Lekhak 25 credits/page].
5. **Legal accuracy is both the biggest risk and the moat.** Never invent wording (CLAUDE.md §5); approved samples + human review only. A trustworthy template library is hard for competitors to copy quickly [E].

## Open questions to investigate next

1. **Market size (bottom-up):** How many active Gujarati typing/counter PCs per taluka/district?_needed before any TAM/revenue claim. (No published figure found [V].)
2. **Brother workflow baseline:** Time a real affidavit in Word vs a PatraDesk prototype — minutes saved on document #1 is the core proof metric [A].
3. **Layout truth:** What layout/font does the brother actually type in daily (Sulekh? Typewriter?), and his characters/minute? Determines IME scope.
4. **Template corpus:** Which 3–5 document types first, and who approves their exact legal wording from real samples? (birth/death-certificate applications, affidavits, govt applications are in README scope [V].)
5. **Offline licensing:** Per-PC annual license with offline grace vs one-time fee — what do counter buyers tolerate without an activation server? [E]
6. **Stack decision:** Electron (JS-only, consistent Chromium Gujarati rendering, 80–150MB) vs Tauri (Rust+JS, <10MB, WebView variance) [V] — decide only after an HTML/CSS/JS prototype is tested with the brother. (CLAUDE.md §7: nothing assumed.)
7. **Support model:** WhatsApp/phone Gujarati support load per 100 paying PCs — the real unit-economics driver [A].

## Key sources
- Lekhak.app (cloud AI typing, credits): https://lekhak.app/blog/affidavit-typing-service-for-legal-challenge
- DraftUnicode (legacy→Unicode, court mandate): https://www.draftunicode.com/
- Unikboard (Pramukh alternative, layout lock-in): https://gujaratifontsconverter.com/unikboard
- GovDocsFiller pricing ₹1,999/yr: https://govdocsfiller.com/for-common-services-centres/govdocsfiller-pricing-plans-csc
- DocuMate offline counter software: https://darshtech.in/csc-vle-software.html
- Word Gujarati bugs: https://learn.microsoft.com/en-us/answers/questions/5153391/facing-issue-with-text-typed-in-a-certain-font-in · https://github.com/rosettatype/yrsa-rasa/issues/18 · https://github.com/google/fonts/issues/9223
- Electron vs Tauri: https://www.infoworld.com/article/3547072/electron-vs-tauri-which-cross-platform-framework-is-for-you.html · https://gethopp.app/blog/tauri-vs-electron
