/**
 * PatraDesk Phase 2: Drafting Engine + Local Storage
 * Features: Template drafting, live preview, auto-save drafts, drafts list, download
 */

// --- Storage Keys ---
const STORAGE_KEY = 'patradesk_drafts';

// --- Helpers ---
function getDrafts() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        console.error('Failed to read drafts', e);
        return [];
    }
}

function saveDrafts(drafts) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
    } catch (e) {
        console.error('Failed to save drafts', e);
        alert('સંગ્રહ કરી શકાયું નહીં. બ્રાઉઝર સ્ટોરેજ સંપૂર્ણ હોઈ શકે છે.');
    }
}

function addDraft(draft) {
    const drafts = getDrafts();
    drafts.unshift(draft);
    saveDrafts(drafts);
    return drafts;
}

function deleteDraft(id) {
    const drafts = getDrafts().filter(d => d.id !== id);
    saveDrafts(drafts);
    return drafts;
}

// --- Templates ---
const templates = {
    general_affidavit: {
        id: 'general_affidavit',
        title: "સામાન્ય સોગંદનામું (General Affidavit)",
        fields: [
            { id: "declarant_name", label: "સોગંદનામું કરનારનું નામ", placeholder: "તમારું આખું નામ" },
            { id: "age", label: "ઉંમર", placeholder: "વર્ષમાં" },
            { id: "occupation", label: "વ્યવસાય", placeholder: "દા.ત. નોકરી, ખેતી" },
            { id: "address", label: "સરનામું", placeholder: "રહેઠાણનું પૂરું સરનામું" },
            { id: "purpose", label: "હેતુ (સોગંદનામું શા માટે છે?)", placeholder: "દા.ત. નવું રેશન કાર્ડ મેળવવા" },
            { id: "place", label: "સ્થળ", placeholder: "ગામ/શહેરનું નામ" }
        ],
        template: `સોગંદનામું (Affidavit)

હું નીચે સહી કરનાર, [declarant_name], ઉંમર આશરે [age] વર્ષ, વ્યવસાય [occupation], રહેવાસી [address], આથી સોગંદનામું ઉપર નીચે મુજબ જાહેર કરું છું:

૧. કે, હું આ સોગંદનામું [purpose] માટે કરી રહ્યો/રહી છું.
૨. કે, આ સોગંદનામામાં જણાવેલ વિગતો મારી જાણ અને સમજ મુજબ સાચી છે.

જે બદલ મેં આ સોગંદનામું સહી કરી આપ્યું છે.

સ્થળ: [place]
તારીખ: [date]

ડિપોનન્ટની સહી:
([declarant_name])`
    },
    birth_certificate: {
        id: 'birth_certificate',
        title: "જન્મ પ્રમાણપત્ર અરજી (Birth Certificate Application)",
        fields: [
            { id: "applicant_name", label: "અરજદારનું નામ", placeholder: "પૂરું નામ" },
            { id: "date_of_birth", label: "જન્મ તારીખ", placeholder: "DD/MM/YYYY" },
            { id: "place_of_birth", label: "જન્મનું સ્થળ", placeholder: "ગામ/હોસ્પિટલનું નામ" },
            { id: "father_name", label: "પિતાનું નામ", placeholder: "પિતાનું નામ" },
            { id: "mother_name", label: "માતાનું નામ", placeholder: "માતાનું નામ" },
            { id: "residential_address", label: "સરનામું", placeholder: "પૂરું સરનામું" },
            { id: "gram_panchayat", label: "ગ્રામ પંચાયતનું નામ", placeholder: "ગામનું નામ" }
        ],
        template: `પ્રતિ,
તલાટી કમ મંત્રી સાહેબ,
[gram_panchayat] ગ્રામ પંચાયત,

વિષય: જન્મ પ્રમાણપત્ર મેળવવા બાબત.

માનનીય સાહેબ,

સવિનય જણાવવાનું કે, મારું નામ [applicant_name] છે. મારો જન્મ [date_of_birth] ના રોજ [place_of_birth] ખાતે થયો હતો. મારા પિતાનું નામ [father_name] અને માતાનું નામ [mother_name] છે.

આથી, આપ સાહેબને નમ્ર વિનંતી છે કે, મને મારો જન્મ પ્રમાણપત્ર આપવા મહેરબાની કરશો.

આભાર.

સ્થળ: [gram_panchayat]
તારીખ: [date]

અરજદારની સહી:
[applicant_name]
[residential_address]`
    }
};

// --- Navigation ---
function showSection(sectionId) {
    document.querySelectorAll('.app-section').forEach(s => s.style.display = 'none');
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));

    document.getElementById(sectionId + '-section').style.display = 'block';
    const navBtn = document.querySelector(`button[onclick="showSection('${sectionId}')"]`);
    if (navBtn) navBtn.classList.add('active');

    if (sectionId === 'mydrafts') {
        renderDraftsList();
    }
}

// --- App State ---
let activeTemplate = null;
let autoSaveTimeout = null;

// --- DOM Elements ---
const templateSelect = document.getElementById('template-select');
const formFields = document.getElementById('form-fields');
const docPreview = document.getElementById('document-preview');
const printBtn = document.getElementById('print-btn');
const btnDownload = document.getElementById('btn-download');
const btnSaveDraft = document.getElementById('btn-save-draft');
const btnLoadDraft = document.getElementById('btn-load-draft');

// --- Template Selection ---
if (templateSelect) {
    templateSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        if (!val) {
            formFields.innerHTML = '<p class="placeholder-text">કૃપા કરીને ઉપરથી એક નમૂનો પસંદ કરો.</p>';
            docPreview.innerHTML = '<div class="empty-preview">દસ્તાવેજ અહીં દેખાશે</div>';
            activeTemplate = null;
            return;
        }

        activeTemplate = templates[val];
        renderForm(activeTemplate);
        updatePreview();
    });
}

// --- Render Form Fields ---
function renderForm(templateData) {
    formFields.innerHTML = '';
    templateData.fields.forEach((field, index) => {
        const div = document.createElement('div');
        div.className = 'form-group';
        div.style.animationDelay = `${index * 0.1}s`;

        const label = document.createElement('label');
        label.textContent = field.label;

        const input = document.createElement('input');
        input.type = 'text';
        input.id = `input-${field.id}`;
        input.placeholder = field.placeholder;
        input.dataset.fieldId = field.id;

        // Auto-save + live preview as user types
        input.addEventListener('input', () => {
            updatePreview();
            scheduleAutoSave();
        });

        div.appendChild(label);
        div.appendChild(input);
        formFields.appendChild(div);
    });
}

// --- Auto-save ---
function scheduleAutoSave() {
    if (autoSaveTimeout) clearTimeout(autoSaveTimeout);
    autoSaveTimeout = setTimeout(() => {
        if (!activeTemplate) return;
        const fields = {};
        activeTemplate.fields.forEach(field => {
            const input = document.getElementById(`input-${field.id}`);
            fields[field.id] = input ? input.value : '';
        });
        const draft = {
            id: Date.now().toString(),
            templateId: activeTemplate.id,
            title: activeTemplate.title,
            fields: fields,
            createdAt: new Date().toISOString()
        };
        addDraft(draft);
    }, 2000); // auto-save after 2 seconds of inactivity
}

// --- Update Live Preview ---
function updatePreview() {
    if (!activeTemplate) return;

    let content = activeTemplate.template;
    const today = new Date().toLocaleDateString('gu-IN');

    activeTemplate.fields.forEach(field => {
        const input = document.getElementById(`input-${field.id}`);
        const value = (input && input.value) ? input.value : `[${field.label}]`;
        // Escape special characters for regex and match literal [id]
        const escapedId = field.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        content = content.replace(new RegExp('\\[' + escapedId + '\\]', 'g'), value);
    });

    content = content.replace(/\[date\]/g, today);
    docPreview.textContent = content;
}

// --- Print ---
if (printBtn) {
    printBtn.addEventListener('click', () => {
        if (!activeTemplate) {
            alert('પહેલા દસ્તાવેજ પસંદ કરો!');
            return;
        }
        window.print();
    });
}

// --- Download .txt ---
if (btnDownload) {
    btnDownload.addEventListener('click', () => {
        if (!activeTemplate) {
            alert('પહેલા દસ્તાવેજ પસંદ કરો!');
            return;
        }

        const content = docPreview.textContent;
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${activeTemplate.title.replace(/[^a-zA-Z0-9]/g, '_')}_${new Date().toISOString().slice(0, 10)}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });
}

// --- Save Draft button ---
if (btnSaveDraft) {
    btnSaveDraft.addEventListener('click', () => {
        if (!activeTemplate) {
            alert('પહેલા દસ્તાવેજ પસંદ કરો!');
            return;
        }

        const fields = {};
        activeTemplate.fields.forEach(field => {
            const input = document.getElementById(`input-${field.id}`);
            fields[field.id] = input ? input.value : '';
        });

        const draft = {
            id: Date.now().toString(),
            templateId: activeTemplate.id,
            title: activeTemplate.title,
            fields: fields,
            createdAt: new Date().toISOString()
        };

        addDraft(draft);
        alert('દસ્તાવેજ સેવ થઈ ગયો છે!');
    });
}

// --- Load Draft button ---
if (btnLoadDraft) {
    btnLoadDraft.addEventListener('click', () => {
        const drafts = getDrafts();
        if (drafts.length === 0) {
            alert('આકા કોઈ સેવ કરેલા દસ્તાવેજ નથી.');
            return;
        }

        const list = drafts.map((d, i) => `${i + 1}. ${d.title} (${new Date(d.createdAt).toLocaleDateString('gu-IN')})`).join('\n');
        const choice = prompt('સેવ કરેલા દસ્તાવેજ:\n\n' + list + '\n\nદસ્તાવેજ નંબર દાખલ કરો:');

        if (choice === null) return;
        const idx = parseInt(choice, 10) - 1;
        if (isNaN(idx) || idx < 0 || idx >= drafts.length) {
            alert('અમારો નંબર પસંદ કરો.');
            return;
        }

        loadDraft(drafts[idx]);
    });
}

function loadDraft(draft) {
    // Select matching template
    templateSelect.value = draft.templateId;
    templateSelect.dispatchEvent(new Event('change'));

    // Fill fields after render
    setTimeout(() => {
        Object.entries(draft.fields).forEach(([fieldId, value]) => {
            const input = document.getElementById(`input-${fieldId}`);
            if (input) input.value = value;
        });
        updatePreview();
    }, 100);

    showSection('drafting');
}

// --- Render Drafts List ---
function renderDraftsList() {
    const container = document.getElementById('drafts-list');
    const drafts = getDrafts();

    if (drafts.length === 0) {
        container.innerHTML = '<p class="empty-state">આકા કોઈ સેવ કરેલા દસ્તાવેજ નથી.</p>';
        return;
    }

    container.innerHTML = '';
    const grid = document.createElement('div');
    grid.className = 'drafts-grid';
    container.appendChild(grid);

    drafts.forEach((draft) => {
        const dateStr = new Date(draft.createdAt).toLocaleString('gu-IN');
        const card = document.createElement('div');
        card.className = 'draft-card';
        card.dataset.id = draft.id;

        const info = document.createElement('div');
        info.className = 'draft-card-info';

        const h3 = document.createElement('h3');
        h3.textContent = draft.title;

        const p = document.createElement('p');
        p.textContent = `તારીખ: ${dateStr}`;

        info.appendChild(h3);
        info.appendChild(p);

        const actions = document.createElement('div');
        actions.className = 'draft-card-actions';

        const editBtn = document.createElement('button');
        editBtn.className = 'btn-edit';
        editBtn.textContent = 'સુધારો (Edit)';

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn-delete';
        deleteBtn.textContent = 'ઢોલાડો (Delete)';

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        card.appendChild(info);
        card.appendChild(actions);
        grid.appendChild(card);
    });

    // Attach edit listeners
    container.querySelectorAll('.btn-edit').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.closest('.draft-card').dataset.id;
            const draft = getDrafts().find(d => d.id === id);
            if (draft) loadDraft(draft);
        });
    });

    // Attach delete listeners
    container.querySelectorAll('.btn-delete').forEach((btn) => {
        btn.addEventListener('click', () => {
            const id = btn.closest('.draft-card').dataset.id;
            if (confirm('આ દસ્તાવેજ ઢોલાવવા માંગો છો?')) {
                deleteDraft(id);
                renderDraftsList();
            }
        });
    });
}

// --- Initialize ---
// Listeners are registered in the blocks above with safe checks.
