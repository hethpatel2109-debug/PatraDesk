# PatraDesk Bug Fixes & UI Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix all draft functionality bugs (form rendering, live preview, save/load, DOCX export) and redesign UI from dark government-style to modern, approachable design.

**Architecture:** Single-page vanilla JS app with localStorage persistence. Fix core logic bugs first, then apply visual redesign across HTML/CSS/JS.

**Tech Stack:** Vanilla HTML5, CSS3 (custom properties), ES6+ JavaScript, localStorage. No external dependencies.

**Spec:** CLAUDE.md (project rules), existing src/index.html, src/assets/css/style.css, src/assets/js/app.js

## Global Constraints

- Gujarati text support essential — keep Noto Serif Gujarati for document preview
- Offline-first — no external CDN calls, no network dependencies
- Preserve document formatting in exports (TXT, DOCX)
- Human review gate mandatory before export (legal accuracy rule)
- Clean, modular, maintainable code (development rules)
- Responsive design for desktop and mobile
- No framework assumptions — vanilla JS only

## Review Focus

| Input / Condition | Expected Behavior |
|-------------------|-------------------|
| Template select → empty value | Form shows placeholder, preview shows empty state |
| Template select → valid template | Form renders all fields with labels/placeholders, preview shows template with `[field]` placeholders |
| Typing in any form field | Preview updates in real-time (debounced), auto-save triggers after 2s idle |
| Click "Save Draft" | Draft persists to localStorage, appears in My Drafts list with correct timestamp |
| Click "Load Draft" → select valid draft | Form populates with saved values, preview updates, switches to Drafting section |
| Click "Download .docx" after review checkbox | Valid .docx file downloads, opens in Word/LibreOffice with Gujarati text rendered |
| Click "Download .docx" without review | Alert/block — export disabled until review gate passed |
| Mobile viewport (< 768px) | Single-column layout, touch-friendly controls, readable text |
| Gujarati input in fields | Preview and exports preserve Unicode correctly |

---

### Task 1: Fix Template Selection & Form Rendering

**Files:**
- Modify: `src/assets/js/app.js`
- Test: Manual verification in browser

**Interfaces:**
- Consumes: `templates` object, `templateSelect` DOM element
- Produces: Working `renderForm(templateData)` that populates `#form-fields`

- [ ] **Step 1: Add debug logging to template selection**

```js
// In templateSelect change handler, log activeTemplate and templateData
console.log('Template selected:', val, templates[val]);
```

- [ ] **Step 2: Verify templateSelect change event fires**

Open browser DevTools Console, select a template — confirm log appears.

- [ ] **Step 3: Fix renderForm to handle missing templateData gracefully**

```js
function renderForm(templateData) {
    if (!templateData || !templateData.fields) {
        formFields.innerHTML = '<p class="placeholder-text">વૈધ નમૂનો પસંદ કરો.</p>';
        return;
    }
    // existing logic...
}
```

- [ ] **Step 4: Ensure form-fields container exists before rendering**

```js
const formFields = document.getElementById('form-fields');
if (!formFields) { console.error('form-fields not found'); return; }
```

- [ ] **Step 5: Test form rendering**

Select each template — verify all fields appear with correct labels/placeholders in Gujarati.

---

### Task 2: Fix Live Preview Updates

**Files:**
- Modify: `src/assets/js/app.js`

**Interfaces:**
- Consumes: `activeTemplate`, form input elements
- Produces: Real-time preview in `#document-preview`

- [ ] **Step 1: Add debug logging to updatePreview**

```js
console.log('updatePreview called, activeTemplate:', activeTemplate?.id);
```

- [ ] **Step 2: Verify input event listeners attach to each field**

In renderForm, after creating input:
```js
console.log('Attached listener to:', field.id);
```

- [ ] **Step 3: Fix regex placeholder replacement**

Current code uses `field.id` but template uses `[field_id]`. Ensure exact match:
```js
const placeholder = '[' + field.id + ']';
content = content.split(placeholder).join(value);
```
Avoid regex escaping issues.

- [ ] **Step 4: Fix date replacement**

Ensure `[date]` in template gets replaced with today's date in Gujarati locale.

- [ ] **Step 5: Test live preview**

Type in each field — verify preview updates character-by-character. Check Gujarati text renders correctly.

---

### Task 3: Fix Save/Load Draft (localStorage)

**Files:**
- Modify: `src/assets/js/app.js`

**Interfaces:**
- Consumes: `STORAGE_KEY`, `getDrafts()`, `saveDrafts()`, `addDraft()`, `deleteDraft()`, `loadDraft()`
- Produces: Persistent drafts across sessions

- [ ] **Step 1: Add debug logging to all storage functions**

Log every read/write to localStorage with draft count and IDs.

- [ ] **Step 2: Fix auto-save to not create duplicate drafts**

Current auto-save creates new draft every 2s. Change to update existing draft or debounce properly:
```js
// Track current draft ID, update instead of create new
let currentDraftId = null;
```

- [ ] **Step 3: Fix loadDraft timing issue**

Current `setTimeout(100)` is fragile. Use Promise or event-based approach:
```js
function loadDraft(draft) {
    templateSelect.value = draft.templateId;
    const event = new Event('change');
    templateSelect.dispatchEvent(event);
    // Wait for renderForm to complete via requestAnimationFrame
    requestAnimationFrame(() => {
        Object.entries(draft.fields).forEach(([fieldId, value]) => {
            const input = document.getElementById(`input-${fieldId}`);
            if (input) input.value = value;
        });
        updatePreview();
    });
    showSection('drafting');
}
```

- [ ] **Step 4: Fix draft list rendering to show correct data**

Verify `renderDraftsList` reads all fields and shows template title + date.

- [ ] **Step 5: Test full save/load cycle**

Create draft → save → refresh page → load draft → verify all fields populated.

---

### Task 4: Fix DOCX Export

**Files:**
- Modify: `src/assets/js/app.js` (buildZip, crc32, buildDocx, downloadDocx)

**Interfaces:**
- Consumes: `docPreview.textContent`, `activeTemplate.title`
- Produces: Valid `.docx` file (ZIP with proper structure)

- [ ] **Step 1: Test current DOCX output**

Click download → try opening in Word/LibreOffice. Note exact error.

- [ ] **Step 2: Fix CRC32 calculation**

Current CRC32 may be incorrect for empty data. Verify:
```js
function crc32(bytes) {
    // Standard IEEE CRC32
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < bytes.byteLength; i++) {
        crc = crcTable[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
}
// Pre-compute table
const crcTable = [];
for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    crcTable[i] = c;
}
```

- [ ] **Step 3: Fix ZIP structure**

Ensure all required parts present: `[Content_Types].xml`, `_rels/.rels`, `word/document.xml`, `word/_rels/document.xml.rels`

- [ ] **Step 4: Fix XML escaping for Gujarati**

`escXml` must handle Unicode. Current replacement is basic. Ensure:
```js
function escXml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
    // No need to escape Unicode — UTF-8 handles it
}
```

- [ ] **Step 5: Fix font declaration in docx**

Ensure `w:rFonts` includes fallback for Gujarati:
```xml
<w:rFonts w:ascii="Noto Serif Gujarati" w:hAnsi="Noto Serif Gujarati" w:cs="Noto Serif Gujarati" w:eastAsia="Noto Serif Gujarati"/>
```

- [ ] **Step 6: Test DOCX export**

Download → open in Word/LibreOffice → verify Gujarati text renders, formatting preserved.

---

### Task 5: Redesign UI — Color Scheme & Visual Language

**Files:**
- Modify: `src/assets/css/style.css`
- Modify: `src/index.html` (minor class adjustments if needed)

**Interfaces:**
- Consumes: CSS custom properties in `:root`
- Produces: Modern, approachable visual design (not government-style)

- [ ] **Step 1: Define new color palette**

Replace dark blue government palette with warm, modern palette:
```css
:root {
    /* Warm modern palette */
    --primary-color: #2d6a4f;       /* Deep forest green - trustworthy but not official */
    --primary-light: #40916c;       /* Lighter green for hover */
    --primary-dark: #1b4332;        /* Darker for active states */
    --accent-color: #f4a261;        /* Warm terracotta - friendly accent */
    --accent-light: #f8b581;
    --accent-glow: rgba(244, 162, 97, 0.3);
    --success-color: #2d6a4f;
    --warning-color: #e9c46a;
    --danger-color: #e76f51;
    --bg-color: #faf9f6;            /* Warm off-white */
    --text-color: #2d2d2d;          /* Soft charcoal */
    --text-secondary: #6b6b6b;      /* Medium gray */
    --border-color: #e0ddd8;        /* Subtle warm border */
    --white: #ffffff;
    --card-bg: #ffffff;
    --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
    --shadow-md: 0 4px 12px rgba(0,0,0,0.06);
    --shadow-lg: 0 12px 24px rgba(0,0,0,0.08);
    --gujarati-font: 'Noto Serif Gujarati', 'Lohit Gujarati', 'Shruti', 'Gujarati Sangam MN', serif;
    --ui-font: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
    --radius: 10px;
    --transition: all 0.2s ease;
}
```

- [ ] **Step 2: Simplify header**

Remove heavy gradient, floating emoji, excessive padding. Clean, minimal header:
```css
header {
    background: var(--white);
    border-bottom: 1px solid var(--border-color);
    padding: 2rem 0;
    text-align: center;
    margin-bottom: 1.5rem;
}
header::after { display: none; } /* Remove floating emoji */
```

- [ ] **Step 3: Simplify navigation tabs**

Clean pill-style tabs without heavy gradients:
```css
.nav-tab {
    padding: 0.75rem 1.5rem;
    border: 1px solid var(--border-color);
    background: var(--white);
    border-radius: 8px;
}
.nav-tab.active {
    background: var(--primary-color);
    border-color: var(--primary-color);
    color: var(--white);
}
```

- [ ] **Step 4: Simplify card panels**

Remove hover lift animations, heavy shadows, top border animations:
```css
.form-panel, .preview-panel {
    background: var(--card-bg);
    padding: 1.5rem;
    border-radius: var(--radius);
    box-shadow: var(--shadow-sm);
    border: 1px solid var(--border-color);
}
.form-panel:hover, .preview-panel:hover {
    box-shadow: var(--shadow-md);
    transform: none; /* Remove lift */
}
.form-panel::before, .preview-panel::before { display: none; }
```

- [ ] **Step 5: Simplify buttons**

Remove pulse glow animation, shimmer effect. Clean, modern buttons:
```css
.btn-primary {
    background: var(--primary-color);
    color: var(--white);
    padding: 0.85rem 1.5rem;
    border: none;
    border-radius: 8px;
    font-weight: 500;
    transition: var(--transition);
}
.btn-primary:hover {
    background: var(--primary-light);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}
.btn-primary::before { display: none; } /* Remove shimmer */
```

- [ ] **Step 6: Simplify preview panel**

Remove paper shadow, hover lift, top border animation. Clean document preview:
```css
.document-paper {
    background: var(--white);
    padding: 2.5rem;
    border: 1px solid var(--border-color);
    box-shadow: var(--shadow-sm);
}
.document-paper::before { display: none; }
.document-paper:hover { transform: none; box-shadow: var(--shadow-md); }
```

- [ ] **Step 7: Simplify review gate**

Clean warning card without heavy gradient, emoji, pulsing:
```css
#review-gate {
    background: #fefce8;
    border: 1px solid var(--warning-color);
    border-radius: var(--radius);
    padding: 1.25rem;
}
#review-gate::before { display: none; }
#review-gate h3::before { display: none; }
```

- [ ] **Step 8: Simplify draft cards**

Clean cards without heavy hover effects, left border animation:
```css
.draft-card {
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: var(--radius);
    padding: 1.25rem;
    box-shadow: var(--shadow-sm);
}
.draft-card:hover {
    box-shadow: var(--shadow-md);
    border-color: var(--primary-color);
    transform: none;
}
.draft-card::after { display: none; }
```

- [ ] **Step 9: Reduce animations globally**

Keep only essential transitions (color, shadow). Remove:
- `fadeInUp`, `fadeInDown`, `slideInLeft` keyframes
- `pulseGlow`, `float`, `shimmer`, `badgePulse` keyframes
- All `animation:` properties on elements
- Staggered animation delays on form groups

Keep only:
```css
* { transition: var(--transition); } /* Already in :root */
```

- [ ] **Step 10: Update font stack**

Add Inter as primary UI font (modern, readable). Keep Noto Serif Gujarati for document preview only.

- [ ] **Step 11: Test responsive design**

Verify mobile (< 768px) single-column layout works, touch targets ≥ 44px, text readable.

---

### Task 6: Integration Testing & Polish

**Files:**
- Test: Manual browser testing

**Interfaces:**
- All previous tasks

- [ ] **Step 1: Test complete user flow**

1. Open app → select "General Affidavit" → fill all fields → verify live preview
2. Click "Save Draft" → verify success message
3. Go to "My Drafts" → verify draft appears with correct title/date
4. Click "Edit" on draft → verify form populates, preview updates
5. Check review gate checkbox → verify export buttons enable
6. Download .txt → verify content
7. Download .docx → open in Word/LibreOffice → verify Gujarati renders
8. Refresh page → load draft again → verify persistence

- [ ] **Step 2: Test second template**

Repeat flow with "Birth Certificate Application".

- [ ] **Step 3: Test mobile viewport**

Resize browser to 375px width → verify all functionality works, no horizontal scroll.

- [ ] **Step 4: Test Gujarati input**

Type Gujarati text in fields → verify preview and exports preserve Unicode.

- [ ] **Step 5: Verify no console errors**

Open DevTools Console → complete full flow → confirm no errors/warnings.

- [ ] **Step 6: Commit all changes**

```bash
git add src/index.html src/assets/css/style.css src/assets/js/app.js
git commit -m "fix: resolve all draft bugs and redesign UI to modern approachable style"
```