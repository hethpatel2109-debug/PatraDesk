# 02 — How DraftSetu Works (draftsetu.in)

> **Tags:** `[Assumption]` = unconfirmed/blocked by JS app shell. `[Verified absence]` = not found in public assets.
> **Status:** Public-facing site is a JavaScript loading shell (`"Loading platform..."`) with no indexed server-side content. 

## 1. Status: The "Empty Splash" Gate

Every public URL (`/`, `/app`, `/login`, `/help`, `/templates`) returns a consistent JavaScript-driven splash screen:
- **Heading:** "DraftSetu — Gujarati Legal Document Templates & DOCX/PDF"
- **Status:** "Loading platform..."
- **Interface:** No hyperlinks, login forms, pricing tables, or document samples appear in the source or the rendered output. 

`[Verified]` — public traffic is gated behind a JS-app-shell; no information about templates, pricing, watermarks, or credit mechanics is available to search engines or anonymous fetchers.

## 2. Mechanic Inferences (Competitive Pattern Matching)

Because the site itself yields no data, we compare it against the documented patterns of Gujarati drafting competitors (ContractEasily, NyayDhara, KagazJi):

| Mechanic | Likely Path for DraftSetu | Tag |
|---|---|---|
| **PDF lock/watermark** | Almost certain; competitors (KagazJi) use a "Free Download (Watermark)" limit (e.g., 0/3 clean) to drive user login/conversion. | `[Estimate]` |
| **Document formats** | Title lists "DOCX/PDF"; these are industry-standard outputs for offline printing. | `[Verified]` |
| **Credits/Lock** | SaaS/marketplace model; drafting platform usually locks the "clean" (non-watermarked) doc behind a credit or subscription purchase. | `[Estimate]` |
| **Language** | Title specifies Gujarati; drafting flow likely entails field-variable injection into pre-built templates. | `[Estimate]` |

## 3. What this means for PatraDesk

The fact that DraftSetu’s content is 100% gated behind a login suggests **the value is in the private template library + template filling, not in the public landing page.** 

- **PatraDesk Strategy:** Our edge is the *offline-first* guarantee. Competitors like DraftSetu are cloud-dependent (require login to even see a template). By providing a **local template library** (that you control) + **offline-only field-fill**, we remove the "credit/lock" friction point entirely.
- **The "Lock" is our opportunity:** Users get tired of "credit limits" and "watermarked PDF" hurdles. An offline-only model replaces that subscription/credit-purchase pain with a one-time or local license.
