# 01 — How LawyerSaathi Works (lawyersaathi.in)

> **Tags:** `[Verified]` = on the live page (fetched 2026-12-15). `[Estimate]` = inference. `[Assumption]` = behind login, unconfirmed.
> **Pages read:** `https://www.lawyersaathi.in/` and `https://www.lawyersaathi.in/gujarati-font-converter`

## 1. What it is

A Gujarati document assistant for lawyers/notaries/legal writers `[Verified]` (homepage tagline: "The Smart Document Assistant for Gujarati Lawyers"; terms page says it is a drafting tool, not a law firm or legal advice). Its core engine is **legacy Gujarati font → Unicode conversion**, with a small drafting/template layer behind login.

## 2. Font conversion flow — two separate routes

This is the most mechanically interesting part: LawyerSaathi runs **two different pipelines** depending on input type. `[Verified]`

### Route A — Paste text (no account, runs in your browser)
1. User pastes legacy-font Gujarati text into a "Paste your text" box. `[Verified]`
2. User **manually picks** the source font from a selector headed "The font it was typed in" — because, in their own words, "Pasted text carries no font information" and "you have to tell the converter which typist font the original was in." `[Verified]`
3. Conversion happens **as you type, on your own device** (client-side JavaScript). Output box labelled "Unicode Gujarati". `[Verified]`
4. Privacy claim: "Nothing you paste here is uploaded, stored or seen by us." Free, unlimited, no account. `[Verified]`
5. Wrong-output remedy given on-page: "Almost always because the wrong source font is selected. Try another font from the list." `[Verified]` — i.e. **accuracy depends on the user correctly identifying their own font**, a known friction point (typists often don't know their font's name). `[Estimate]`

### Route B — Upload a Word file (account required, runs on their server)
1. User drops a `.doc` or `.docx` file ("DOCX / DOC · up to **2.0 MB**" limit shown in the widget). `[Verified]`
2. The file includes **Word 97–2003 binary `.doc`** files — the page explicitly says ".doc files which most tools cannot open at all." `[Verified]` `[Estimate: this implies server-side .doc parsing, likely via a legacy-format reader — non-trivial engineering.]`
3. **Font detection is automatic** from the file itself: "We detect the legacy font. You choose the target." `[Verified]`
4. User picks the destination typeface, downloads the converted Word document with "its tables, headings, numbering and page setup intact." `[Verified]` `[Estimate: structure-preserving conversion means they parse paragraphs/runs and swap text runs, keeping run properties — much harder than plain-text mapping.]`
5. Processing location: **server-side** — "The conversion runs on our server, but nothing is stored — the file is processed and discarded." `[Verified]`
6. Access: file conversion "needs an account" (the free/no-signup claim applies to Route A only). No price is shown on the fetched pages; homepage says "Free to start. No card required." `[Verified]` — paid tiers, if any, are behind login. `[Assumption]`

**Why two routes exist (their stated reason):** "Pasting text loses the document." `[Verified]` — paste loses formatting/tables; file upload preserves them but costs an account + uploads your document to their server.

### Edge case they handle explicitly: "recognised, not yet convertible" fonts
- Convertible today: "Amiga Arati and 19 related faces" plus "LMG-Rupen" listed as converted. `[Verified]` (the two lists on the page overlap on LMG-Rupen — a small inconsistency worth noting `[Verified]`.)
- Recognised but **refused**: Gujarati Demo, GujaratiRajkotSSK, LMG-Rupen. These "render correctly in our document viewer", but: "we will not guess at their encoding" because "a wrong guess produces fluent, plausible, wrong Gujarati in a filing." `[Verified]`
- Support criterion stated: conversion is offered only when "its encoding table has been derived from real documents and verified." `[Verified]` `[Estimate: this is a deliberate correctness-over-coverage policy — the opposite of tools that guess and silently garble.]`

## 3. Behind login (account features) `[Verified as listed; usage mechanics Assumption]`

Homepage "There is more, once you are signed in" section lists:
- **Document editor** — "Draft a filing from scratch, in Gujarati or English." `[Verified]`
- **Templates** — "Save a form once, fill it in for every new client." `[Verified]` — i.e. save-your-own templates with field reuse; whether they ship a built-in template library is unstated. `[Assumption]`
- **Document library** — "Every filing you have generated, kept and searchable." `[Verified]` — generated documents persist server-side under the account.
- **File share** — "Send a file to your phone or desktop over local WiFi." `[Verified]` `[Estimate: LAN transfer via a local-network endpoint/QR — avoids cloud storage for the transfer step.]`
- **Live text sync** — "Type on one device, read it instantly on another." `[Verified]` `[Assumption: likely same-account sync via their server or LAN; mechanism not described on public pages.]`
- English→Gujarati **transliteration** and **PDF export** also mentioned. `[Verified]`

## 4. Edge cases & failure modes (observed from mechanics)

| Edge case | Behaviour | Tag |
|---|---|---|
| Wrong source font picked (Route A) | Fluent but wrong Gujarati output; user must self-diagnose from a hint line | `[Verified]` |
| Unverified/unknown legacy font | Route B detects but will not convert; renders in viewer only | `[Verified]` |
| File > 2.0 MB | Rejected at upload (widget limit) | `[Verified]` (limit exists; exact error behaviour `[Assumption]`) |
| Binary `.doc` (Word 97–2003) | Accepted — explicitly a selling point vs other tools | `[Verified]` |
| Formatting (tables/headings/page setup) | Preserved in Route B output; lost in Route A by design | `[Verified]` |
| Privacy of uploaded filings | Server-processed, claimed discarded immediately; no storage | `[Verified]` (claim; deletion timing unverifiable from outside) `[Assumption]` |

## 5. What this means for PatraDesk (bridge to file 05)

- The **paste-vs-file split** is the honest core tradeoff of this whole category: convenience/free/browser-local = loses formatting; formatting preserved = account + server upload. `[Estimate]`
- The **"refuse to guess" policy** on unverified fonts is a trust feature PatraDesk can match (per build plan `02_...` §5: clear refusal, never silent garble). `[Estimate]`
- No court/pleading-format engine, no case tracking, no billing — LawyerSaathi is a **converter + light drafting** tool, not a practice system. `[Verified]` (absence across fetched pages)
