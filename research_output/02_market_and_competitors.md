# 02 — Market and Competitors: PatraDesk

> **[V]** verified from cited source · **[E]** estimate/inference · **[A]** assumption to validate.
> Date: 2026-12-15

## 1. Market sizing / trends

**No credible public TAM figure was found** for "Gujarati document-drafting software" specifically [V — searches returned product pages, not market reports]. Sizing must be built bottom-up [E]:

- **Demand driver (verified trend):** Gujarat courts/government increasingly **mandate Unicode** fonts; legacy-font documents risk rejection in e-Courts/filing [V](https://www.draftunicode.com/). Every typist still on legacy fonts (SULEKH, GOPIKA, LMG…) must migrate — a forced, recurring need.
- **Buyer existence proof:** Multiple vendors already sell offline Windows software to CSC/Xerox/typist counters (DocuMate, GovDocsFiller) [V], and custom offline desktop builds for counters start ~₹60,000 [V](https://btechwaletech.in/desktop-application-development) — shops already pay for desktop software.
- **Bottom-up estimate [E/A]:** If Gujarat has, illustratively, 5,000–15,000 active typing/counter PCs doing Gujarati drafting work, at ₹1,999/year the serviceable market is ~₹1–3 crore/year. **Treat as order-of-magnitude only — must be validated by field counts (taluka typist shops) before any revenue claim.** See SUMMARY open questions.

**Trends that help PatraDesk:**
1. Unicode mandate → legacy Word workflow is a dead end [V].
2. Mistrust of cloud upload for personal/legal documents → offline is a feature, not a limitation [A, supported by GovDocsFiller/SamhitaOffice "offline/air-gapped" positioning [V](https://samhitaoffice.in/)].

## 2. Competitors

### Direct
| Competitor | What it is | Strength | Weakness / gap |
|---|---|---|---|
| **Microsoft Word + legacy fonts** (incumbent) | Where typists work today | Familiar; every shop has it | Garbled text without the exact font [V](https://learn.microsoft.com/en-us/answers/questions/5153391/facing-issue-with-text-typed-in-a-certain-font-in); Gujarati shaping bugs [V]; repetitive retyping/formatting (project problem statement) |
| **DraftUnicode** [V] | Upload Word/PDF in legacy font → Unicode DOCX | Solves court-ready conversion; supports GOPIKA, LMG, ARUN, AVANTIKA, BHASHA, BHARTI, CHITRA, DWARIKA | Conversion only — no templating, drafting, or field-fill; requires uploading personal documents to a web service [V](https://www.draftunicode.com/) |
| **Unikboard™** [V] | Gujarati typing software (Pramukh alternative) mapping Sulekh/Typewriter/Harikrishna layouts → Unicode | Zero learning curve for fast legacy-layout typists | Keyboard/input tool, not a document/template drafting app [V](https://gujaratifontsconverter.com/unikboard) |
| **Lekhak.app** [V] | Cloud AI/OCR: upload scan/photo/DOCX → clean editable DOCX in minutes; 25 credits/page | Kills retyping of handwritten/scanned drafts | Cloud-only (upload personal docs); per-page cost; output still needs formatting/legal review [V](https://lekhak.app/blog/affidavit-typing-service-for-legal-challenge) |

### Indirect
| Competitor | Note |
|---|---|
| **DocuMate** [V] | Offline CSC/Xerox counter suite (photo maker, PVC card printing, resizers, scanner); free download + ~10 free uses [V](https://darshtech.in/csc-vle-software.html). Proves the offline-counter-software buyer and freemium pattern; doesn't do Gujarati drafting templates. |
| **GovDocsFiller** [V] | Offline PDF/image/billing tools for CSCs; ₹1,999/year anchor [V](https://govdocsfiller.com/for-common-services-centres/govdocsfiller-pricing-plans-csc) |
| **SamhitaOffice Gov Edition** [V] | Air-gapped office suite for govt departments [V](https://samhitaoffice.in/) — signals institutional demand for offline docs, but heavierweight than a typist tool. |
| **Google Docs / free online Gujarati converters** | Free, but online + need formatting work; Rasa font િ-matra bug reported in Google Docs [V](https://github.com/google/fonts/issues/9223) |
| **The typist's own saved Word files** | The real incumbent: last year's affidavit re-opened and edited [A]. PatraDesk must beat *this* on speed, not just on features. |

## 3. Positioning map (text)

```
                 Full drafting (templates+fields+edit)
                              │
        Lekhak (cloud OCR)    │   ★ PatraDesk (target)
        ──────────────────────┼──────────────────────
        DraftUnicode          │   Word + own old files
        (conversion only)     │   (manual, repetitive)
                              │
   Cloud/upload  ◄────────────┼────────────►  Offline/local
                              │
                 Narrow tool  │   Typing/input only
                              │   Unikboard / Pramukh
```

PatraDesk's empty quadrant: **offline + full drafting workflow** in Gujarati Unicode.

## 4. Feature gaps PatraDesk can own

1. **Template library with field-fill** (name/village/date variables) — none of the direct competitors bundle approved Gujarati affidavit/application templates with editable fields [E from competitor feature lists above].
2. **Legacy-font import** — open the shop's existing SULEKH-style Word files and convert *inside* the offline app (DraftUnicode does this only via cloud upload) [V gap].
3. **Typewriter-layout typing** (બ, ક, મ, ન) with Unicode output — Unikboard proves typists' speed is layout-bound [V]; PatraDesk can bundle this instead of forcing Pramukh layout learning [E].
4. **Print-perfect DOCX/PDF export** with fonts embedded/referenced (Lohit/Noto) so the receiving office sees correct Gujarati [E].

## 5. Switching costs

- **High if ignored:** Muscle memory (typewriter layout), years of saved Word files, "Word just works" familiarity [A].
- **Lowers PatraDesk's cost:** The Unicode mandate is *forcing* migration anyway [V] — ride that wave; import old files; support old keyboard layout; price ≤ ₹1,999/yr anchor [V].
- **Raises PatraDesk's lock-in (good):** Shop's own template library accumulates inside PatraDesk → leaving means losing templates [E].

## Sources
- DraftUnicode: https://www.draftunicode.com/
- Unikboard: https://gujaratifontsconverter.com/unikboard
- Lekhak.app: https://lekhak.app/blog/affidavit-typing-service-for-legal-challenge
- DocuMate: https://darshtech.in/csc-vle-software.html , https://darshtech.in/
- GovDocsFiller pricing: https://govdocsfiller.com/for-common-services-centres/govdocsfiller-pricing-plans-csc
- SamhitaOffice: https://samhitaoffice.in/
- Word garbled-font issue: https://learn.microsoft.com/en-us/answers/questions/5153391/facing-issue-with-text-typed-in-a-certain-font-in
