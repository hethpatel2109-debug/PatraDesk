# 04 — Validation and First Users: PatraDesk

> Tags: `[From Research]` = dossier/project-file evidence. `[Proposed]` = test/metric/plan decision pending founder approval.
> Core principle from the dossier: **the brother's real workflow is the product spec** — "first-document time saving vs Word, measured, not guessed." `[From Research]`
> **Date:** 2026-12-15

## 1. Five real-world validation tests (run in this order)

### T1 — Word baseline timing (do this FIRST, before any code)
- **Do:** Sit with the brother. He prepares one real affidavit in MS Word exactly as he does today. Observer notes: start/finish time, fonts used, layout typed in (Sulekh? Typewriter? Pramukh?), where he hesitates/fights formatting, how he saves it for reuse.
- **Record:** minutes-to-finished-document; font names; typing layout; # of format fixes.
- **Pass/fail value:** This baseline number *is* the wedge metric. No baseline → no proof later.
- Tag: `[From Research]` (baseline method) — he is first tester/design partner per `README.md`.

### T2 — Layout & font truth
- **Do:** Ask + observe: Which keyboard layout do his hands know? Which font family are his old files in? Type 20 known-tricky Gujarati words (living names, halant words) and print them — compare against a Unicode (Lohit/Noto) rendering.
- **Decides:** Whether F6 needs a full typewriter-layout mode, a paste/import-first flow, or both; and which FontMap to build first.
- **Pass condition:** We can name (a) his layout, (b) his top legacy font, (c) his typing speed in the new layout (characters/minute, timed).
- Tag: `[From Research]` (layout lock-in is the #1 adoption blocker; Unikboard evidence).

### T3 — Import test (the migration moment)
- **Do:** Take 3 of his real old Word files. In the prototype (or even a spreadsheet mock of the mapping), convert legacy → Unicode locally. He reads the result and checks every line.
- **Pass condition:** 3/3 files readable and correct enough that he says "I could use this" — with zero uploads anywhere.
- **Fail handling:** Every garbled spot gets logged per-font; that log *is* the FontMap work-list (see `02_...` §5).
- Tag: `[Proposed]` method; `[From Research]` (DraftUnicode proves the job; its cloud-only model is the gap).

### T4 — Output fidelity test (the shaping exam)
- **Do:** Export the same test document as DOCX + PDF. Open DOCX on a second machine *without* PatraDesk (Word + LibreOffice), print both. Read every Gujarati word aloud against the original: િ matras, half-forms, joint letters, numbers.
- **Pass condition:** Zero shaping errors on the tricky-word list; PDF identical to screen; DOCX correct in both Word and LibreOffice.
- Tag: `[From Research]` (documented matra/half-form bugs in incumbent tools — this is core quality risk R3).

### T5 — First-document speed duel (the wedge proof)
- **Do:** Same real affidavit, once in Word (T1 baseline), once in PatraDesk prototype. Observer times both; brother scores: correctness, formatting pain (1–5), "would I use this tomorrow?" (yes/no).
- **Pass condition:** PatraDesk faster **and** correctly formatted **and** "yes" — on document #1, with no coaching during the run.
- Tag: `[From Research]` (dossier: "must save visible minutes on the first document") + `[Proposed]` (duel format).

## 2. Interview script (brother first, then other typists) — 30–40 min

Ask about *past behavior*, not opinions. `[Proposed]` method, researcher-standard practice.

1. "Walk me through the last document you typed — from the customer walking in to handing it over." *(Observe; note every tool/font detour.)*
2. "How many such documents in a week? Which types most?" → picks the v1 template type. `[From Research]` (affidavits, govt applications, certificate applications are in scope)
3. "Show me how you start a new one. Where does that file live?" → reveals the real incumbent (his old files). `[From Research]`
4. "Which font/layout do you type in? When was the last time a file opened wrong on another PC?" → T2/T3 inputs.
5. "What part takes longest? What part goes wrong most?" → pain ranking.
6. "If a document came out with a wrong letter in a name, what happens?" → stakes/shaping tolerance.
7. "Your old files — if I could convert them all to a safe format on this PC, offline, would you want that? What would you check first?"
8. "What do you pay for software/tools today? What did you try and drop, and why?" → price anchor sense-check vs ₹1,999/yr evidence. `[From Research]`
9. "Who else around here types the same documents? Could I watch them for 20 minutes?" → first-users pipeline (see §4).
10. Close: "If I build the smallest useful version, will you test it on a real customer document this week?" → commitment test.

**Red-flag answers to listen for:** "I type everything from scratch anyway" (template value lower than assumed); "my layout is X and I won't change" (F6 scope ↑); "I don't trust any new software with customer papers" (offline/privacy messaging ↑).

## 3. Success metrics (18 numbers, no vanityware)

**Wedge proof (gate everything else):**
1. Brother's Word baseline minutes/document (T1) — recorded before coding.
2. PatraDesk minutes for the same document class (T5) — target: **≥40% faster** `[Proposed]` threshold.
3. brother's "use it tomorrow?" = yes on document #1.
4. Shaping errors in exported output (T4) — target **0** on the tricky-word list.

**Usability (first 5–10 users):**
5. % completing a document unaided (target ≥80% by user #5). `[Proposed]`
6. # of helps requested per document (watch it fall).
7. Layout-mode usage: % of typing done in typewriter mode vs paste/import (informs F6 investment).

**Value/retention:**
8. Documents made per active user per week (rising = habit forming).
9. % of users who save ≥1 own template (lock-in signal `[From Research]`).
10. % still using PatraDesk on day 30 without prompting.

**Commercial (only after wedge passes):**
11. Willingness-to-pay signal: at ₹1,999/yr anchor `[From Research]`, "would you pay / who would?" — count yeses among first 10.
12. Support minutes per user per month (the real unit-economics driver `[From Research]`).

**Explicitly NOT metrics:** downloads, page views, TAM estimates (no published figure exists `[From Research]` — build bottom-up from field counts later).

## 4. Onboarding the first 5–10 real users

**User 1 — the brother (design partner, not a "user").** `[From Research]`
- Weekly sitting: he brings real documents; you watch, time, fix. His approved samples become Template #1 (approval stamp in-app, per F1/F9). `[From Research]` (governance)
- He is the T1–T5 test subject and the source of the first FontMap priority list.

**Users 2–3 — typists he names.** `[Proposed]`
- Ask him (script Q9): "Who else types the same work near the court/mamlatdar office?" `[From Research]` (typists cluster around courts/offices — dossier GTM)
- Install on their PC from pen-drive (offline installer, no account). Sit through their first real document; intervene only after they struggle 2 minutes — log every struggle.
- Leave-behind: one-page Gujarati quick-start + your phone/WhatsApp number. `[From Research]` (Gujarati support is the moat)

**Users 4–10 — his peer ring + one CSC counter.** `[Proposed]`
- Peer referrals from users 2–3 ("show the neighbouring shop") — dossier says one happy typist per taluka is the cheapest channel `[From Research]`.
- Add ONE CSC/e-Seva counter that also types (secondary segment `[From Research]`) to test the adjacency — not a second product push.
- Each new user repeats T5 (speed duel vs their Word baseline) and T4 (print check). No user receives the app until their old files survive T3 import cleanly.

**Onboarding rules (all users):** `[Proposed]`
1. Their data stays on their PC — say it, show it (unplug the cable during install).
2. Their old Word files get imported *with them watching* — the migration moment is the demo.
3. First document is theirs, real, and timed — same duel, same honesty.
4. Feedback loop: every struggle → a line in a "struggle log" → next build's fix list. Weekly review with the brother.
5. Free during validation; pricing conversation (₹1,999/yr anchor `[From Research]`) happens only after user 5 passes T5 — never before value is felt.

**Expansion gate:** 5 users passing T5 + ≥3 still active at day 30 → then (and only then) template pack #2 and the SEO-per-document-type pages from the dossier GTM. `[From Research]` (dossier expansion order) + `[Proposed]` (gate numbers)
