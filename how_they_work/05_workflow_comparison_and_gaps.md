# 05 — Workflow Comparison and Gaps

> **Comparison of four platforms:** LawyerSaathi, DraftSetu, Vakilis, Vakeel Saathi.

| Feature | LawyerSaathi | DraftSetu | Vakilis | Vakeel Saathi |
|---|---|---|---|---|
| **Core Value** | Legacy Font→Unicode Converter | Cloud Document Generator | AI Drafting + Case Track | AI-OS (Practice Suite) |
| **Drafting Engine** | None/Lite | Template filling | AI (LLM) | AI (Claude) + Templates |
| **Output** | DOCX (preserves format) | DOCX/PDF (watermark) | DOCX (first draft) | DOCX/PDF + Case-integrated |
| **Storage** | Browser-local (paste) / Server-temporary | Cloud (Gated) | Cloud | Cloud |
| **Offline mode** | Paste-tool only | None (Cloud app) | None (Cloud app) | None (Cloud app) |
| **Gujarati Core** | Yes (conversion focus) | Yes | Yes (bilingual) | Yes (22 languages) |
| **Price** | Free (browser) / Account (server) | Gated (Credits/Lock) | ₹1,999/year (Solo) | ₹799/mo+ (Suite) |

## 1. Key Gaps (The "Empty Quadrant")

The current market is bifurcated into:
1. **Utility tools:** (LawyerSaathi) that focus only on conversion. They don't do drafting management or case tracking.
2. **Cloud SaaS:** (Vakilis, Vakeel Saathi) that are feature-rich "Practice OS" suites. They demand login, cloud storage, and ongoing subscriptions.

**The wedge for PatraDesk is the offline, private, practice-management utility.** 

- **Migration is the hook:** None of these tools let you take your legacy font files, convert them to Unicode, and *keep them as editable files on your own PC* without a subscription. 
- **Privacy is the moat:** Every affidavit uploaded to Vakilis/Vakeel Saathi goes to their server/OpenAI. PatraDesk’s "unplug the cable" value proposition is real and defensible.
- **Complexity gap:** Vakeel Saathi is an "OS" (30+ modules). It is heavy and intimidating. PatraDesk can win on **simplicity** (focused templates + field-fill + print-perfect export) for the typist who just needs to output a correct affidavit, fast.

## 2. Technical lessons for PatraDesk

- **Font conversion is the price of entry:** LawyerSaathi's strategy of *refusing to guess* on font encoding is smarter than the competition — silent garbling is a career-ending failure in a legal filing. PatraDesk should follow this "fail-safe" pattern.
- **The PDF/DOCX lock is a conversion tool:** Drafting apps (DraftSetu, Vakilis) lock the output to drive sales. PatraDesk’s wedge is to be the utility that *unlocks* (converts and drafts) so the user owns the document, not the platform.
- **Structure-preserving conversion:** LawyerSaathi Route-B (DOCX preservation) is the standard the user expects. If the imported .docx has tables/headings, PatraDesk cannot collapse them into plain text.

## 3. Recommended Focus (Actionable)

1. **Don't build a Practice-OS:** Don't chase Vakeel Saathi's hearing reminders or client portals. It is too big for a solo student founder, and the cloud-sync reliance kills the offline wedge.
2. **Double down on "Migration-Utility":** If you can solve the "open my old .doc, convert to Unicode, fix the layout, and print" flow, you have the user's trust. Once they trust you with their files, the templates/drafting follows naturally.
3. **The offline-install as the distribution channel:** Unlike these SaaS tools (link/login), distribute PatraDesk as a secure, local-only installer. It bypasses the "cloud trust" hurdle completely.
