# 03 — How Vakilis Works (vakilis.com)

> **Tags:** `[Verified]` = on the live page (fetched 2026-12-15). `[Estimate]` = inference. `[Assumption]` = behind login/signup, unconfirmed.
> **Pages read:** `https://vakilis.com/` (homepage + pricing block on same page). Format/converter pages surfaced via search: `/crpc-to-bnss`, `/formats/legal-notice-format`, `/formats/police-complaint-fir-format`, `/gu/formats/kanuni-notice-namuno`.

## 1. What it is

An AI legal drafting + case-management workspace for Indian advocates `[Verified]` (homepage headline: "AI Legal Drafting & Case Management for Indian Advocates"). Two engines fused in one login: (a) a **text-in → structured draft-out** generator, and (b) a **document-upload → summary/chat** reader, wrapped with case/hearing tracking.

## 2. AI drafting pipeline (text-first, no voice shown)

The homepage demo flow is **typed free text**, not voice: `[Verified]`

1. **"Describe your case"** — user types facts in plain words in a text box ("Type your case in plain words…").
2. **"Analyse my case"** — one click; the system parses facts and generates a structured draft. Vendor claims "~14-sec drafts" / "structured first draft in under a minute" — these are the vendor's own marketing numbers, explicitly qualified on-page as "Estimates reflect typical workflow time — not a measured benchmark." `[Verified as claims; actual speed Assumption]`
3. **Output slot** — "Your draft will appear here"; downloadable as **`.docx`** (example filename `bail-application.docx`) with the instruction "Open it in Word, review, and edit before filing." `[Verified]` — i.e. the product deliberately ends at a first draft; the advocate reviews in Word. `[Estimate: LLM generation over a template/prompt structure, then DOCX serialisation.]`

**Fields-first alternative:** alongside free-text, a "50+ standard formats with smart fields" mode is offered — classic template + variable filling. `[Verified]` The named formats include Bail Applications, Anticipatory Bail, Writ Petitions, Legal Notices, Affidavits, Consumer Complaints, Divorce Petitions, Written Statements, Stay Applications, Criminal Revisions, Cheque Bounce. `[Verified]`

**Voice:** no voice-input step is described anywhere on the fetched homepage — the displayed pipeline is text-only. `[Verified absence]` `[Assumption: voice may exist inside the signed-in app; competitor PleadEasy (pleadeasy.in) markets voice-first drafting as its differentiator, which suggests Vakilis's text-first stance is a real positioning difference, not just missing copy.]`

## 3. Language handling — English / Gujarati by pre-selection

- Language is chosen **before generation**: "English or Gujarati" toggle, badge "EN + ગુજરાતી". `[Verified]`
- Key mechanic claim: "**Same fact input — only the draft language changes.**" `[Verified]` `[Estimate: facts are extracted once into a structured intermediate form, then rendered per language — i.e. generation is language-parametric, not two separate engines.]`
- Gujarati is a first-class citizen, not a translation afterthought: the site runs Gujarati format pages (e.g. `/gu/formats/kanuni-notice-namuno` — "kanuni notice namuno" = legal notice sample). `[Verified]`
- Mixed-input handling (Gujarati facts → English draft, or vice versa) is not described on public pages. `[Assumption]`

## 4. Criminal-code bifurcation (a distinctive mechanic)

Vakilis hard-codes the CrPC→BNSS transition into the drafting logic: `[Verified]`

- Offences **from 1 July 2024** are drafted under **BNS/BNSS**.
- Earlier matters keep **IPC sections with CrPC and BNSS provisions cited together**.
- A public converter page (`/crpc-to-bnss`) maps sections (e.g. anticipatory bail 438 CrPC → 482 BNSS; regular bail 439 → 483; quashing 482 → 528; maintenance 125 → 144) and states the app auto-selects the code by **offence date**. `[Verified]`

`[Estimate: this date-branching is deterministic logic wrapped around the LLM — the kind of "legal correctness" scaffolding that differentiates a serious tool from a generic chatbot.]`

## 5. Document upload + chat ("Upload. Summarise. Ask.")

A second, separate pipeline for reading documents: `[Verified]`

1. **Upload** a PDF — examples given: court orders, FIRs, agreements. Illustrative workload: "Upload a 60-page court order."
2. **Summarise** — "Get an instant AI summary" of the uploaded file.
3. **Ask** — chat questions against the file; answers carry "**exact paragraph citations**" and are grounded in "**your saved file — not random web pages**" ("Whole matter" coverage).

Stated data mechanics (vendor's own privacy description): files "stored on servers in India", "all traffic uses HTTPS", relevant text is "**sent to OpenAI's API to generate the answer**", and "it is not used to train AI models." `[Verified as stated]` `[Estimate: classic RAG — chunk the PDF, retrieve relevant passages, send those passages (not necessarily the whole file) to the LLM with the question.]`

Edge cases not addressed publicly: scanned/image PDFs (OCR?), Gujarati PDFs (legacy-font PDFs — the classic garble problem), very large files. `[Assumption]`

## 6. Case / hearing tracking + team

- **Linked records:** "Cases, hearings, clients, documents — all linked." Calendar with month and day views. `[Verified]`
- **Reminders:** email sent "the day before each hearing" (Solo plan lists "Hearing reminders via email"). No WhatsApp reminders mentioned. `[Verified]`
- **Team:** "Invite juniors & staff" with **role-based access** (Chamber plan). `[Verified]`
- **Courts covered (named):** Gujarat HC, Delhi HC, Bombay HC, Karnataka HC, Sessions Court, JMFC/CJM, Family Court, Civil Court, Consumer Forum, District Court, Arbitration, Magistrate Court. `[Verified]`

## 7. Pricing & credit/lock mechanics `[Verified, homepage pricing block]`

| Plan | Price | Seats | AI drafting allowance | Other inclusions |
|---|---|---|---|---|
| Solo | ₹199/mo or ₹1,999/yr ("save ₹389") | 1 | **No monthly ceiling stated** ("unlimited" framing: unlimited cases/clients/hearings) | Document uploads & management, Case AI assistant, email hearing reminders |
| Chamber | ₹999/mo or ₹9,999/yr ("save ₹1,989"), "Most popular" | Up to 10 | **500 credits/month** | Team collaboration, priority support, custom draft templates |

Mechanics worth noting:
- The credit cap appears **only on Chamber** in the public copy — Solo's drafting is presented as uncapped. `[Verified as presented]` `[Assumption: real enforcement is inside the app; public copy may simplify.]`
- Drafting output is a downloadable `.docx` — no watermark/lock described on paid plans (watermarking is DraftSetu's pattern, file 02). `[Verified absence on homepage]`
- **14-day free trial on every plan, no credit card required**, "Setup in 2 minutes", cancel anytime. Annual billing saves 16% ("Save 16%" badge). `[Verified]`

## 8. Edge cases & friction (from mechanics)

| Edge case | Behaviour / implication | Tag |
|---|---|---|
| Voice dictation by the advocate | Not in the displayed pipeline — text entry only; advocates who dictate must type (or rely on OS dictation) | `[Verified absence]` |
| Gujarati legacy-font documents uploaded | Chat/summarise pipeline works on PDFs, but legacy-font text extraction is the known garble risk; undocumented | `[Assumption]` |
| Old-format criminal matters (pre-2024 offences) | Handled by date-branching: IPC + CrPC/BNSS dual citation | `[Verified]` |
| Solo vs Chamber credit asymmetry | Solo uncapped vs Chamber 500/mo reads oddly — likely marketing simplification; verify in-app | `[Estimate]` |
| Draft quality | Output explicitly requires Word review before filing — first-draft positioning, not court-ready | `[Verified]` |
