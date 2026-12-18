# 04 — How Vakeel Saathi Works (vakeelsaathi.com)

> **Tags:** `[Verified]` = on the live page (fetched 2026-12-15). `[Estimate]` = inference. `[Assumption]` = behind login, unconfirmed.
> **Pages read:** `https://vakeelsaathi.com/`, `/features`, `/features/ecourts`, `/features/case-management` (via search), `/ecourts-integration-software` (via search).

## 1. What it is

A self-described "operating system" / practice platform for Indian advocates — "30+ integrated modules" `[Verified]` spanning case management, eCourts syncing, billing, AI research/drafting, courtroom transcription, client portal, and team workflows, in one login. This is by far the widest system of the four: the others are drafting/conversion tools; Vakeel Saathi is a **practice-management suite with drafting inside it**. `[Estimate]`

## 2. eCourts syncing — the CNR pipeline `[Verified]`

The mechanical core (from `/features/ecourts`):

1. **Trigger:** user enters the matter's **16-character CNR number** (the unique case ID assigned at filing) plus party names. `[Verified]`
2. **Fetch:** the system queries **`services.ecourts.gov.in`** (the official eCourts services portal) and auto-fills: parties, advocates, judge/presiding officer, court room, filing & registration numbers and dates, case stage, next hearing date, and the **complete hearing history with business recorded per listing**. `[Verified]`
3. **Immediate sync:** "A full sync runs automatically in the background the moment you save a new case with a CNR." `[Verified]`
4. **Ongoing refresh:** checks at **6 AM and 6 PM daily** runs, repeating until a refreshed next date appears; the overview also claims "nightly refresh, cause-list sync and order-sheet downloads." `[Verified]` `[Estimate: a scheduled background job per tracked case — server-side cron.]`
5. **On-demand:** "Click Sync eCourts on any case page to pull the latest data right now." `[Verified]`
6. **Snapshots:** each verification leaves a dated record — "**90-day snapshot history** per case" retained; changes surface as log entries, e.g. "Next date updated: 18 May 2026 · Stage: Final Arguments." `[Verified]`
7. **Bulk import:** CSV bulk CNR import with asynchronous eCourts retrieval; cause lists matched from pasted text, PDF, or a notice-board photograph; Excel caseload migration supported. `[Verified]`

**Coverage asymmetry (important):** navigation claims "Native CNR sync across District, HC, NCLT, tribunals" `[Verified]`, but the Supreme Court is **not** named in the sync scope, and order-paper downloading steps/timing are not detailed. Search-surfaced copy indicates High Courts/Supreme Court/tribunals may be partly manual (enter/upload yourself). `[Assumption — pages fetched don't fully specify per-forum automation.]` District/taluka courts are the fully-automated CNR path. `[Verified]`

**Plan limits on the automation:** manual CNR lookup + auto-fill is on **every plan including Free**; but ongoing auto-updates are tiered — the example given is "**Solo (₹799/mo, 50 active cases)**" vs "**Free plan keeps 5 cases updated**." `[Verified]` `[Estimate: the sync engine is the paywall lever — lookup free, staying-updated paid.]`

## 3. Cause-list monitoring & alerts

- **Cause List Auto-Monitor:** an automated **7 AM** eCourts check `[Verified]` (features page) sends **email + push alerts** showing courtroom, item number, judge, stage — and flags tracked matters that are *not* listed. `[Verified]`
- **Firm dashboard:** groups the day's listings by lawyer/court; flags previous-day matters missing an outcome entry. CSV import up to **500 rows/file**. `[Verified]`
- **Case diary:** staff record each appearance's outcome, adjournment reason, and purpose of next date; matters link across appeal/execution/revision stages; limitation deadlines computed **with court-vacation adjustments**. `[Verified]`
- **WhatsApp reminders:** hearing alerts, fee reminders, client updates, morning briefings, and signing codes all ride WhatsApp; fee-reminder triggers configurable by amount, overdue period, pause interval. `[Verified]` The case-management page additionally advertises "AI-powered hearing briefs the night before." `[Verified via search snippet]`

## 4. Billing, e-sign, tax — the money pipeline `[Verified]`

- **Billing & Invoicing:** fees via UPI/cash/cheque/NEFT; GST invoices under **SAC 998213**; **Razorpay** payment links; ageing-dues tracking; **configurable WhatsApp fee reminders**. A separate **trust ledger** keeps client money distinct from professional fees. `[Verified]`
- **Tax & GST Helper:** Section 194J TDS **10%**, ₹75 lakh presumptive ceiling, "auto 50% deemed profit" (Section 44ADA); reverse-charge handling for business clients; quarterly material prepared for the CA. **GSTR-1 Export** produces filing-format fee data. `[Verified]`
- **Vakalatnama E-Signing:** generator produces a court-ready vakalatnama (enrolment/court details, stamp spaces, party capacity, verification language). Signing = a **WhatsApp-delivered code valid 30 minutes, max 5 attempts**; audit record captures signer, timing, network address, document version; signed PDF carries identifying stamp. `[Verified]` `[Estimate: OTP-over-WhatsApp as the signature-consent mechanism — light-weight e-sign without DSC/Aadhaar eSign integration.]`
- **Bulk Notices:** "100 personalised legal notices" from one template + spreadsheet — mail-merge as a module. `[Verified]`

## 5. AI drafting & research mechanics `[Verified]`

- **"Vakeel AI"** assistant — "**Powered by Claude AI**" (a named model dependency `[Verified]`), context-aware across matters/clients/hearings/fees/tasks; accepts **Hindi or English voice input**; adapts to the active module; prepares hearing briefs and morning summaries. `[Verified]`
- **Verified Research:** "**Retrieve-then-generate (RAG)**" over "**100,000+ Indian Kanoon judgments**"; answers carry clickable source citations; exportable to DOCX. Allowance: **20–300 queries/month depending on plan** — a metered AI budget. `[Verified]`
- **Document Drafting:** "**200+ templates**", drafting in "**22 Indian languages**", PDF or DOCX output. `[Verified]` `[Assumption: template/variable filling for the 200+, with AI assist layered on.]`
- **Specialist modules:** Judge Profiler (last 15 published orders; 46 judges pre-built), Contract Review (risk-colour clauses, "Overall risk score 1–10"), Opponent Intelligence, Hearing Prep Pack, FIR Analysis, Doc Translator (11 languages), Court Order OCR (typed/handwritten/faded scans → text + summary; dates → diary, directions → tasks), Courtroom Mode (**on-device transcription**, Hindi/English/mixed, 7-day audio retention, permanent transcript, extracts dates/directions into the matter record). `[Verified]`
- **PII Redaction** and **BYOK** (bring your own API key) modules listed — privacy tooling as features. `[Verified as listed]`

## 6. Multi-user / chamber workflows `[Verified]`

- **Roles:** Owner / Senior Advocate / Junior Advocate; workload views, assignments, Kanban board, shared calendar, activity records. Firm-wide cause-list visibility restricted to **Partner+ roles**. `[Verified]`
- **Client Portal:** separate client login (matters, hearings, documents, bills, online fee payment), plus a **no-login private status link** and WhatsApp updates. `[Verified]`
- **Tiers:** Solo / Chamber / Enterprise named. Signals: Hearing Prep Pack on all paid plans; FIR analysis, contract review, opponent intelligence on Chamber+; Firm Portfolio in Chamber (₹4,999/mo) and Enterprise `[Verified]`; search results state entry pricing "**from ₹799/month**" `[Verified]`; 14-day full-Chamber trial, no credit card. `[Verified]`

## 7. Edge cases & friction (from mechanics)

| Edge case | Behaviour / implication | Tag |
|---|---|---|
| Supreme Court / tribunal matters | Not in the named CNR-sync scope; likely manual entry — automation is district-court-first | `[Verified]` (scope list) / `[Assumption]` (manual flow) |
| eCourts portal downtime | Sync depends entirely on `services.ecourts.gov.in` availability (6 AM/6 PM runs retry implicitly) | `[Estimate]` |
| Free-plan firms | Only 5 cases "kept updated" — growth hits the paywall by design | `[Verified]` |
| WhatsApp as a channel | Reminders, codes, briefings all depend on WhatsApp delivery/registration | `[Verified]` (channel) |
| Kisaan/taluka connectivity | Entirely cloud — no offline mode described anywhere | `[Verified absence]` |
| AI query allowances | 20–300/mo research queries — heavy users hit ceilings | `[Verified]` |

## 8. Bridge note

Vakeel Saathi proves the **practice-OS** category exists and is priced (₹799/mo entry, Chamber ₹4,999/mo `[Verified]`) — but it is a cloud SaaS for advocates who already have cases in eCourts. It does not solve the taluka typist's Gujarati legacy-font/Word problem (its drafting is template/AI-based, 22 languages `[Verified]` — but no legacy-font conversion path is described). `[Verified absence]` Detail in file 05.
