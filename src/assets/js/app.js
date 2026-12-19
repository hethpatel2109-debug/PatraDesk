/**
 * PatraDesk Phase 3: Drafting Engine + Local Storage + Professional Output
 * Features: Template drafting, live preview, auto-save drafts, drafts list,
 *           review gate (human review before export), DOCX export
 */

// --- Storage Keys ---
const STORAGE_KEY = 'patradesk_drafts';
const SETTINGS_KEY = 'patradesk_settings';

// --- Review Gate State ---
let isReviewed = false;

// --- App State ---
let currentDraftId = null; // Track the current draft being edited to avoid duplicates
let settings = {
    lastUsedTemplate: '',
    lastUsedFields: {},
    exportFolder: '',
    uiLanguage: 'gu' // Gujarati-first
};

// --- Language / Transliteration State ---
let inputLanguage = 'gu'; // 'gu' = Gujarati (direct), 'en' = English→Gujarati, 'hinglish' = Hinglish→Gujarati

// English → Gujarati phonetic transliteration map (character-level)
// Covers common vowel signs and consonants used in Gujarati government forms.
const enToGuMap = {
    // Independent vowels
    'a': 'અ', 'aa': 'આ', 'i': 'ઇ', 'ii': 'ઈ', 'u': 'ઉ', 'uu': 'ઊ',
    'e': 'એ', 'ai': 'ઐ', 'o': 'ઓ', 'au': 'ઔ',
    // Consonants
    'k': 'ક', 'kh': 'ખ', 'g': 'ગ', 'gh': 'ઘ', 'ng': 'ઙ',
    'c': 'ચ', 'ch': 'છ', 'j': 'જ', 'jh': 'ઝ', 'nj': 'ઞ',
    't': 'ટ', 'th': 'ઠ', 'd': 'ડ', 'dh': 'ઢ', 'n': 'ણ',
    't': 'ત', 'th': 'થ', 'd': 'દ', 'dh': 'ધ', 'n': 'ન',
    'p': 'પ', 'ph': 'ફ', 'b': 'બ', 'bh': 'ભ', 'm': 'મ',
    'y': 'ય', 'r': 'ર', 'l': 'લ', 'v': 'વ', 'w': 'વ',
    'sh': 'શ', 'ṣ': 'ષ', 's': 'સ', 'h': 'હ',
    'kṣ': 'ક્ષ', 'jñ': 'જ્ઞ',
    // Virama (halant) and vowel signs
    'a': '', 'aa': 'ા', 'i': 'િ', 'ii': 'ી', 'u': 'ુ', 'uu': 'ૂ',
    'e': 'ે', 'ai': 'ૈ', 'o': 'ો', 'au': 'ૌ',
    // Anusvara / visarga
    'm̐': 'ં', 'aḥ': 'ઃ',
    // Digits
    '0': '૦', '1': '૧', '2': '૨', '3': '૩', '4': '૪', '5': '૫',
    '6': '૬', '7': '૭', '8': '૮', '9': '૯',
    // Punctuation
    '.': '.', ',': ',', ' ': ' ', '-': '-', "'": "'", '"': '"',
    '\n': '\n', '\t': ' '
};

// Common English-to-Gujarati word mappings for government forms
const enToGuWords = {
    'name': 'નામ', 'age': 'ઉંમર', 'address': 'સરનામું', 'date': 'તારીખ',
    'place': 'સ્થળ', 'father': 'પિતા', 'mother': 'માતા', 'son': 'પુત્ર',
    'daughter': 'પુત્રી', 'husband': 'સ્વામી', 'wife': 'પત્ની',
    'occupation': 'વ્યવસાય', 'purpose': 'હેતુ', 'residence': 'રહેઠાણ',
    'village': 'ગામ', 'city': 'શહેર', 'district': 'જિલ્લો', 'state': 'રાજ્ય',
    'application': 'અરજી', 'certificate': 'પ્રમાણપત્ર', 'birth': 'જન્મ',
    'death': 'મૃત્યુ', 'marriage': 'લગ્ન', 'affidavit': 'સોગંદનામું',
    'declarant': 'સોગંદક', 'resident': 'રહેવાસી', 'signature': 'સહી',
    'today': 'આજ', 'residential': 'રહેણાંક', 'gram': 'ગ્રામ',
    'panchayat': 'પંચાયત', 'talati': 'તલાટી', 'mantri': 'મંત્રી'
};

// Common Hinglish → Gujarati word/phoneme mappings
const hinglishToGuMap = {
    'namaste': 'નમસ્તે', 'namaskar': 'નમસ્કાર', 'aap': 'આપ', 'hum': 'અમે',
    'mai': 'હું', 'tum': 'તમે', 'yah': 'આ', 'woh': 'તે',
    'mera': 'મારો', 'meri': 'મારી', 'mere': 'મારા',
    'naam': 'નામ', 'pita': 'પિતા', 'mata': 'માતા',
    'putra': 'પુત્ર', 'patni': 'પત્ની', 'swami': 'સ્વામી',
    'gram': 'ગ્રામ', 'shahar': 'શહેર', 'jila': 'જિલ્લો',
    'rajya': 'રાજ્ય', 'tarikh': 'તારીખ', 'sthal': 'સ્થળ',
    'vyavasay': 'વ્યવસाय', 'hetu': 'હેતુ', 'rahathan': 'રહેઠાણ',
    'janm': 'જન્મ', 'pramanpatra': 'પ્રમાણપત्र', 'arji': 'અરજી',
    'sogandnama': 'સોગંદનામું', 'sahī': 'સહી', 'aaj': 'આજ',
    'talati': 'તલાટી', 'gram panchayat': 'ગ્રામ પંચાયત'
};

/**
 * Transliterate text to Gujarati based on the selected input language.
 * mode: 'gu' (direct, no change), 'en' (English→Gujarati), 'hinglish' (Hinglish→Gujarati)
 */
function transliterateToGujarati(text, mode) {
    if (mode === 'gu') return text;
    if (!text) return text;

    const map = mode === 'en' ? enToGuMap : hinglishToGuMap;
    const wordMap = mode === 'en' ? enToGuWords : hinglishToGuMap;

    let result = text.toLowerCase();

    // First, replace whole words from the word map (longest first to avoid partial matches)
    const wordKeys = Object.keys(wordMap).sort((a, b) => b.length - a.length);
    for (const key of wordKeys) {
        const regex = new RegExp('\\b' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi');
        result = result.replace(regex, wordMap[key]);
    }

    // Then character-by-character phonetic transliteration (longest keys first)
    const keys = Object.keys(map).sort((a, b) => b.length - a.length);
    let i = 0;
    let out = '';
    while (i < result.length) {
        let matched = false;
        for (const key of keys) {
            if (result.startsWith(key, i)) {
                out += map[key];
                i += key.length;
                matched = true;
                break;
            }
        }
        if (!matched) {
            out += result[i];
            i++;
        }
    }

    return out;
}

// --- Template Approval Metadata ---
// Every template must carry an approval stamp (who approved it and when).
// Templates without approval are hidden from the library (governance rule).
const templateApproval = {
    general_affidavit: {
        approved_by: "Founder's brother (drafting partner)",
        approved_on: '2026-12-15',
        source_sample: 'documents/templates/affidavits/general_affidavit.txt'
    },
    birth_certificate: {
        approved_by: 'Founder\'s brother (drafting partner)',
        approved_on: '2026-12-15',
        source_sample: 'documents/templates/applications/birth_certificate.txt'
    }
};

// --- Helpers ---
function getDrafts() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const drafts = raw ? JSON.parse(raw) : [];
        console.log('[Storage] getDrafts:', drafts.length, 'drafts', drafts.map(d => d.id));
        return drafts;
    } catch (e) {
        console.error('[Storage] Failed to read drafts', e);
        return [];
    }
}

function saveDrafts(drafts) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
        console.log('[Storage] saveDrafts: saved', drafts.length, 'drafts');
    } catch (e) {
        console.error('[Storage] Failed to save drafts', e);
        alert('સંગ્રહ કરી શકાયું નહીં. બ્રાઉઝર સ્ટોરેજ સંપૂર્ણ હોઈ શકે છે.');
    }
}

function addDraft(draft) {
    const drafts = getDrafts();
    drafts.unshift(draft);
    saveDrafts(drafts);
    console.log('[Storage] addDraft: added draft', draft.id, 'total:', drafts.length);

    // Update settings with last used template and fields
    settings.lastUsedTemplate = draft.templateId;
    settings.lastUsedFields = draft.fields;
    saveSettings();

    return drafts;
}

function updateDraft(id, updatedFields) {
    const drafts = getDrafts();
    const idx = drafts.findIndex(d => d.id === id);
    if (idx !== -1) {
        drafts[idx] = { ...drafts[idx], ...updatedFields };
        saveDrafts(drafts);
        console.log('[Storage] updateDraft: updated draft', id);
    } else {
        console.warn('[Storage] updateDraft: draft not found', id);
    }
    return drafts;
}

// --- Settings ---
function getSettings() {
    try {
        const raw = localStorage.getItem(SETTINGS_KEY);
        const saved = raw ? JSON.parse(raw) : {};
        settings = { ...settings, ...saved };
        return settings;
    } catch (e) {
        console.error('[Storage] Failed to read settings', e);
        return settings;
    }
}

function saveSettings() {
    try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
        console.log('[Storage] saveSettings: saved');
    } catch (e) {
        console.error('[Storage] Failed to save settings', e);
    }
}

// --- Initialize Settings on load ---
getSettings();

function deleteDraft(id) {
    const drafts = getDrafts().filter(d => d.id !== id);
    saveDrafts(drafts);
    console.log('[Storage] deleteDraft: deleted', id, 'remaining:', drafts.length);
    return drafts;
}

function clearAllDrafts() {
    const drafts = getDrafts();
    if (drafts.length === 0) {
        alert('આકા કોઈ સેવ કરેલા દસ્તાવેજ નથી.');
        return { success: false, count: 0 };
    }
    saveDrafts([]);
    console.log('[Storage] clearAllDrafts: cleared', drafts.length, 'drafts');
    return { success: true, count: drafts.length };
}

// --- Templates ---
const templates = {
    general_affidavit: {
        id: 'general_affidavit',
        title: "સામાન્ય સોગંદનામું (General Affidavit)",
        fields: [
            { id: "declarant_name", label: "સોગંદનામું કરનારનું નામ", placeholder: "તમારું આખું નામ" },
            { id: "father_name", label: "પિતાનું નામ", placeholder: "પિતાનું નામ" },
            { id: "husband_name", label: "પતિનું નામ (જો હોય)", placeholder: "પતિનું નામ" },
            { id: "age", label: "ઉંમર", placeholder: "વર્ષમાં" },
            { id: "occupation", label: "વ્યવસાય", placeholder: "દા.ત. નોકરી, ખેતી" },
            { id: "address", label: "સરનામું", placeholder: "રહેઠાણનું પૂરું સરનામું" },
            { id: "village", label: "ગામ/મોહલું", placeholder: "ગામનું નામ" },
            { id: "taluka", label: "તાલુકો/પંચાયત", placeholder: "તાલુકાનું નામ" },
            { id: "district", label: "જિલ્લુ", placeholder: "જિલ્લાનું નામ" },
            { id: "purpose", label: "હેતુ (સોગંદનામું શા માટે છે?)", placeholder: "દા.ત. નવું રેશન કાર્ડ મેળવવા" },
            { id: "place", label: "સ્થળ", placeholder: "ગામ/શહેરનું નામ" },
            { id: "stamp_no", label: "સ્ટેમ્પ પેપર નંબર", placeholder: "સ્ટેમ્પ પેપર નંબર" }
        ],
        template: `સોગંદનામું (Affidavit)

હું નીચે સહી કરનાર, [declarant_name], પિતા/પતિ: [father_name] [husband_name], ઉંમર આશરે [age] વર્ષ, વ્યવસાય [occupation], રહેવાસી [address], ગામ/મોહલું: [village], તાલુકો/પંચાયત: [taluka], જિલ્લુ: [district], આથી સોગંદનામું ઉપર નીચે મુજબ જાહેર કરું છું:

૧. કે, હું આ સોગંદનામું [purpose] માટે કરી રહ્યો/રહી છું.
૨. કે, આ સોગંદનામામાં જણાવેલ વિગતો મારી જાણ અને સમજ મુજબ સાચી છે.

મેં આ સોગંદનામું સ્થળ [place] તારીખ [date] ના રોજ સહી કરી આપ્યું છે. આ સાચું છે એવી સત્યતા નિરંતર રીતે કરું છું.

જે બદલ મેં આ સોગંદનામું સહી કરી આપ્યું છે.

સ્થળ: [place]
તારીખ: [date]

ડિપોનન્ટની સહી:
([declarant_name])

સ્ટેમ્પ પેપર નંબર: [stamp_no]`
    },
    birth_certificate: {
        id: 'birth_certificate',
        title: "જન્મ પ્રમાણપત્ર અરજી (Birth Certificate Application)",
        fields: [
            { id: "applicant_name", label: "અરજદારનું નામ", placeholder: "પૂરું નામ" },
            { id: "child_name", label: "બાળકનું નામ", placeholder: "બાળકનું પૂરું નામ (જો હોય)" },
            { id: "date_of_birth", label: "જન્મ તારીખ", placeholder: "DD/MM/YYYY" },
            { id: "place_of_birth", label: "જન્મનું સ્થળ", placeholder: "ગામ/હોસ્પિટલનું નામ" },
            { id: "father_name", label: "પિતાનું નામ", placeholder: "પિતાનું નામ" },
            { id: "father_age", label: "પિતાની ઉંમર", placeholder: "વર્ષમાં" },
            { id: "mother_name", label: "માતાનું નામ", placeholder: "માતાનું નામ" },
            { id: "mother_age", label: "માતાની ઉંમર", placeholder: "વર્ષમાં" },
            { id: "residential_address", label: "સરનામું", placeholder: "પૂરું સરનામું" },
            { id: "informant_name", label: "જાણકારી આપનારનું નામ", placeholder: "જાણકારી આપનારનું નામ" },
            { id: "application_date", label: "આવેદન તારીખ", placeholder: "DD/MM/YYYY" },
            { id: "supporting_docs", label: "સમર્થિત દસ્તાવેજો", placeholder: "હોસ્પિટલ પ્રમણપત્ર, રેશન કાર્ડ, આધાર કાર્ડ વગેરે" },
            { id: "delivery_method", label: "પ્રમણપત્ર મળવાની રીત", placeholder: "હસ્તગત/પોસ્ટ વગેરે" },
            { id: "gram_panchayat", label: "ગ્રામ પંચાયતનું નામ", placeholder: "ગામનું નામ" }
        ],
        template: `પ્રતિ,
તલાટી કમ મંત્રી સાહેબ,
[gram_panchayat] ગ્રામ પંચાયત,

વિષય: જન્મ પ્રમાણપત્ર મેળવવા બાબત.

માનનીય સાહેબ,

સવિનય જણાવવાનું કે, મારું નામ [applicant_name] છે. મારું બાળકનું નામ [child_name] છે. મારો જન્મ [date_of_birth] ના રોજ [place_of_birth] ખાતે થયો હતો. મારા પિતાનું નામ [father_name] (ઉંમર [father_age] વર્ષ) અને માતાનું નામ [mother_name] (ઉંમર [mother_age] વર્ષ) છે.

જાણકારી આપનાર: [informant_name]

આથી, આપ સાહેબને નમ્ર વિનંતી છે કે, મને મારો જન્મ પ્રમાણપત્ર આપવા મહેરબાની કરશો.

સમર્થિત દસ્તાવેજો: [supporting_docs]
પ્રમણપત્ર મળવાની રીત: [delivery_method]

આભાર.

સ્થળ: [gram_panchayat]
તારીખ: [application_date]

અરજદારની સહી:
[applicant_name]
[residential_address]`
    },
    income_certificate: {
        id: 'income_certificate',
        title: "આવક પ્રમાણપત્ર (Income Certificate)",
        fields: [
            { id: "applicant_name", label: "અરજદારનું નામ", placeholder: "પૂરું નામ" },
            { id: "father_name", label: "પિતાનું નામ", placeholder: "પિતાનું નામ" },
            { id: "age", label: "ઉંમર", placeholder: "વર્ષમાં" },
            { id: "occupation", label: "વ્યવસાય", placeholder: "દા.ત. નોકરી, ખેતી, વ્યવસાય" },
            { id: "address", label: "સરનામું", placeholder: "પૂરું સરનામું" },
            { id: "village", label: "ગામ", placeholder: "ગામનું નામ" },
            { id: "taluka", label: "તાલુકો", placeholder: "તાલુકાનું નામ" },
            { id: "district", label: "જિલ્લો", placeholder: "જિલ્લાનું નામ" },
            { id: "annual_income", label: "વાર્ષિક આવક", placeholder: "રૂપિયામાં વાર્ષિક આવક" },
            { id: "income_source", label: "આવકનું સ્રોત", placeholder: "દા.ત. ખેતી, નોકરી, વેપાર" },
            { id: "application_date", label: "આવેદન તારીખ", placeholder: "DD/MM/YYYY" },
            { id: "gram_panchayat", label: "ગ્રામ પંચાયતનું નામ", placeholder: "ગામ પંચાયતનું નામ" }
        ],
        template: `પ્રતિ,
તલાટી કમ મંત્રી સાહેબ,
[gram_panchayat] ગ્રામ પંચાયત,

વિષય: આવક પ્રમાણપત્ર મેળવવા બાબત.

માનનીય સાહેબ,

સવિનય જણાવવાનું છે કે, મારું નામ [applicant_name] છે. મારા પિતાનું નામ [father_name] છે. મારી ઉંમર [age] વર્ષ છે. મારો વ્યવસાય [occupation] છે.

મારું સરનામું: [address], ગામ: [village], તાલુકો: [taluka], જિલ્લો: [district].

મારી વાર્ષિક આવક [annual_income] રૂપિયા છે, જેનું સ્રોત [income_source] છે.

આથી, હું વિનંતી કરું છું કે મને આવક પ્રમાણપત્ર આપવા મહેરબાની કરશો.

સ્થળ: [gram_panchayat]
તારીખ: [application_date]

અરજદારની સહી:
[applicant_name]`
    },
    caste_certificate: {
        id: 'caste_certificate',
        title: "જાતિ પ્રમાણપત્ર (Caste Certificate)",
        fields: [
            { id: "applicant_name", label: "અરજદારનું નામ", placeholder: "પૂરું નામ" },
            { id: "father_name", label: "પિતાનું નામ", placeholder: "પિતાનું નામ" },
            { id: "age", label: "ઉંમર", placeholder: "વર્ષમાં" },
            { id: "caste", label: "જાતિ", placeholder: "દા.ત. બ્રાહ્મણ, ક્ષત્રિય, વૈશ્ય, શૂદ્ર વગેરે" },
            { id: "sub_caste", label: "ઉપજાતિ", placeholder: "ઉપજાતિનું નામ" },
            { id: "address", label: "સરનામું", placeholder: "પૂરું સરનામું" },
            { id: "village", label: "ગામ", placeholder: "ગામનું નામ" },
            { id: "taluka", label: "તાલુકો", placeholder: "તાલુકાનું નામ" },
            { id: "district", label: "જિલ્લો", placeholder: "જિલ્લાનું નામ" },
            { id: "application_date", label: "આવેદન તારીખ", placeholder: "DD/MM/YYYY" },
            { id: "supporting_docs", label: "સમર્થિત દસ્તાવેજો", placeholder: "જાતિ પ્રમાણપત્ર, રેશન કાર્ડ, આધાર કાર્ડ વગેરે" },
            { id: "gram_panchayat", label: "ગ્રામ પંચાયતનું નામ", placeholder: "ગામ પંચાયતનું નામ" }
        ],
        template: `પ્રતિ,
તલાટી કમ મંત્રી સાહેબ,
[gram_panchayat] ગ્રામ પંચાયત,

વિષય: જાતિ પ્રમાણપત્ર મેળવવા બાબત.

માનનીય સાહેબ,

સવિનય જણાવવાનું છે કે, મારું નામ [applicant_name] છે. મારા પિતાનું નામ [father_name] છે. મારી ઉંમર [age] વર્ષ છે. મારી જાતિ [caste] અને ઉપજાતિ [sub_caste] છે.

મારું સરનામું: [address], ગામ: [village], તાલુકો: [taluka], જિલ્લો: [district].

આથી, હું વિનંતી કરું છું કે મને જાતિ પ્રમાણપત્ર આપવા મહેરબાની કરશો.

સમર્થિત દસ્તાવેજો: [supporting_docs]

સ્થળ: [gram_panchayat]
તારીખ: [application_date]

અરજદારની સહી:
[applicant_name]`
    },
    domicile_certificate: {
        id: 'domicile_certificate',
        title: "નિવાસી પ્રમાણપત્ર (Domicile Certificate)",
        fields: [
            { id: "applicant_name", label: "અરજદારનું નામ", placeholder: "પૂરું નામ" },
            { id: "father_name", label: "પિતાનું નામ", placeholder: "પિતાનું નામ" },
            { id: "age", label: "ઉંમર", placeholder: "વર્ષમાં" },
            { id: "address", label: "સરનામું", placeholder: "પૂરું સરનામું" },
            { id: "village", label: "ગામ", placeholder: "ગામનું નામ" },
            { id: "taluka", label: "તાલુકો", placeholder: "તાલુકાનું નામ" },
            { id: "district", label: "જિલ્લો", placeholder: "જિલ્લાનું નામ" },
            { id: "period_of_residence", label: "રહેણાંકનો સમયગાળો", placeholder: "દા.ત. 10 વર્ષથી વધુ" },
            { id: "application_date", label: "આવેદન તારીખ", placeholder: "DD/MM/YYYY" },
            { id: "supporting_docs", label: "સમર્થિત દસ્તાવેજો", placeholder: "રેશન કાર્ડ, આધાર કાર્ડ, વોટર ID વગેરે" },
            { id: "gram_panchayat", label: "ગ્રામ પંચાયતનું નામ", placeholder: "ગામ પંચાયતનું નામ" }
        ],
        template: `પ્રતિ,
તલાટી કમ મંત્રી સાહેબ,
[gram_panchayat] ગ્રામ પંચાયત,

વિષય: નિવાસી પ્રમાણપત્ર મેળવવા બાબત.

માનનીય સાહેબ,

સવિનય જણાવવાનું છે કે, મારું નામ [applicant_name] છે. મારા પિતાનું નામ [father_name] છે. મારી ઉંમર [age] વર્ષ છે.

હું છેલ્લા [period_of_residence] થી [address], ગામ: [village], તાલુકો: [taluka], જિલ્લો: [district] માં રહેઉં છું.

આથી, હું વિનંતી કરું છું કે મને નિવાસી પ્રમાણપત્ર આપવા મહેરબાની કરશો.

સમર્થિત દસ્તાવેજો: [supporting_docs]

સ્થળ: [gram_panchayat]
તારીખ: [application_date]

અરજદારની સહી:
[applicant_name]`
    },
    death_certificate: {
        id: 'death_certificate',
        title: "મૃત્યુ પ્રમાણપત્ર અરજી (Death Certificate Application)",
        fields: [
            { id: "applicant_name", label: "અરજદારનું નામ", placeholder: "પૂરું નામ" },
            { id: "deceased_name", label: "મૃત્યુ પામેલ વ્યક્તિનું નામ", placeholder: "મૃત્યુ પામેલ વ્યક્તિનું નામ" },
            { id: "date_of_death", label: "મૃત્યુ તારીખ", placeholder: "DD/MM/YYYY" },
            { id: "place_of_death", label: "મૃત્યુનું સ્થળ", placeholder: "ગામ/હોસ્પિટલનું નામ" },
            { id: "father_name", label: "મૃત્યુ પામેલ વ્યક્તિના પિતાનું નામ", placeholder: "પિતાનું નામ" },
            { id: "relationship", label: "અરજદાર અને મૃત્યુ પામેલ વ્યક્તિ વચ્ચેનો સંબંધ", placeholder: "દા.ત. પુત્ર, પુત્રી, પતિ, પત્ની" },
            { id: "address", label: "સરનામું", placeholder: "પૂરું સરનામું" },
            { id: "village", label: "ગામ", placeholder: "ગામનું નામ" },
            { id: "taluka", label: "તાલુકો", placeholder: "તાલુકાનું નામ" },
            { id: "district", label: "જિલ્લો", placeholder: "જિલ્લાનું નામ" },
            { id: "application_date", label: "આવેદન તારીખ", placeholder: "DD/MM/YYYY" },
            { id: "supporting_docs", label: "સમર્થિત દસ્તાવેજો", placeholder: "હોસ્પિટલ મૃત્યુ પ્રમાણપત્ર, આધાર કાર્ડ, રેશન કાર્ડ વગેરે" },
            { id: "gram_panchayat", label: "ગ્રામ પંચાયતનું નામ", placeholder: "ગામ પંચાયતનું નામ" }
        ],
        template: `પ્રતિ,
તલાટી કમ મંત્રી સાહેબ,
[gram_panchayat] ગ્રામ પંચાયત,

વિષય: મૃત્યુ પ્રમાણપત્ર મેળવવા બાબત.

માનનીય સાહેબ,

સવિનય જણાવવાનું છે કે, મારું નામ [applicant_name] છે. [deceased_name] નું મૃત્યુ [date_of_death] ના રોજ [place_of_death] ખાતે થયું હતું.

મૃત્યુ પામેલ વ્યક્તિના પિતાનું નામ: [father_name]
અરજદાર અને મૃત્યુ પામેલ વ્યક્તિ વચ્ચેનો સંબંધ: [relationship]

મારું સરનામું: [address], ગામ: [village], તાલુકો: [taluka], જિલ્લો: [district].

આથી, હું વિનંતી કરું છું કે મને મૃત્યુ પ્રમાણપત્ર આપવા મહેરબાની કરશો.

સમર્થિત દસ્તાવેજો: [supporting_docs]

સ્થળ: [gram_panchayat]
તારીખ: [application_date]

અરજદારની સહી:
[applicant_name]`
    },
    legal_heir_certificate: {
        id: 'legal_heir_certificate',
        title: "ઉત્તરાધિકારી પ્રમાણપત્ર (Legal Heir Certificate)",
        fields: [
            { id: "applicant_name", label: "અરજદારનું નામ", placeholder: "પૂરું નામ" },
            { id: "deceased_name", label: "મૃત્યુ પામેલ વ્યક્તિનું નામ", placeholder: "મૃત્યુ પામેલ વ્યક્તિનું નામ" },
            { id: "date_of_death", label: "મૃત્યુ તારીખ", placeholder: "DD/MM/YYYY" },
            { id: "relationship", label: "અરજદાર અને મૃત્યુ પામેલ વ્યક્તિ વચ્ચેનો સંબંધ", placeholder: "દા.ત. પુત્ર, પુત્રી, પતિ, પત્ની" },
            { id: "address", label: "સરનામું", placeholder: "પૂરું સરનામું" },
            { id: "village", label: "ગામ", placeholder: "ગામનું નામ" },
            { id: "taluka", label: "તાલુકો", placeholder: "તાલુકાનું નામ" },
            { id: "district", label: "જિલ્લો", placeholder: "જિલ્લાનું નામ" },
            { id: "heirs_details", label: "અન્ય ઉત્તરાધિકારીઓની વિગતો", placeholder: "નામ, ઉંમર, સંબંધ વગેરે" },
            { id: "application_date", label: "આવેદન તારીખ", placeholder: "DD/MM/YYYY" },
            { id: "supporting_docs", label: "સમર્થિત દસ્તાવેજો", placeholder: "મૃત્યુ પ્રમાણપત્ર, રેશન કાર્ડ, આધાર કાર્ડ વગેરે" },
            { id: "gram_panchayat", label: "ગ્રામ પંચાયતનું નામ", placeholder: "ગામ પંચાયતનું નામ" }
        ],
        template: `પ્રતિ,
તલાટી કમ મંત્રી સાહેબ,
[gram_panchayat] ગ્રામ પંચાયત,

વિષય: ઉત્તરાધિકારી પ્રમાણપત્ર મેળવવા બાબત.

માનનીય સાહેબ,

સવિનય જણાવવાનું છે કે, મારું નામ [applicant_name] છે. [deceased_name] નું મૃત્યુ [date_of_death] ના રોજ થયું હતું.

અરજદાર અને મૃત્યુ પામેલ વ્યક્તિ વચ્ચેનો સંબંધ: [relationship]

મારું સરનામું: [address], ગામ: [village], તાલુકો: [taluka], જિલ્લો: [district].

અન્ય ઉત્તરાધિકારીઓની વિગતો: [heirs_details]

આથી, હું વિનંતી કરું છું કે મને ઉત્તરાધિકારી પ્રમાણપત્ર આપવા મહેરબાની કરશો.

સમર્થિત દસ્તાવેજો: [supporting_docs]

સ્થળ: [gram_panchayat]
તારીખ: [application_date]

અરજદારની સહી:
[applicant_name]`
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
const languageSelect = document.getElementById('language-select');

// --- Language Selection ---
if (languageSelect) {
    languageSelect.addEventListener('change', (e) => {
        inputLanguage = e.target.value;
        console.log('Input language set to:', inputLanguage);
        // Re-render the form so inputs use the new transliteration mode
        if (activeTemplate) {
            renderForm(activeTemplate);
            updatePreview();
        }
    });
}

// --- Template Selection ---
if (templateSelect) {
    templateSelect.addEventListener('change', (e) => {
        const val = e.target.value;
        console.log('Template selected:', val, templates[val]);
        if (!val) {
            formFields.innerHTML = '<p class="placeholder-text">કૃપા કરીને ઉપરથી એક નમૂનો પસંદ કરો.</p>';
            docPreview.innerHTML = '<div class="empty-preview">દસ્તાવેજ અહીં દેખાશે</div>';
            activeTemplate = null;
            currentDraftId = null; // Reset draft tracking on template change
            return;
        }

        activeTemplate = templates[val];
        currentDraftId = null; // Reset draft tracking for new template
        renderForm(activeTemplate);
        updatePreview();
    });
}

// --- Render Form Fields ---
function renderForm(templateData) {
    if (!formFields) {
        console.error('form-fields element not found');
        return;
    }
    if (!templateData || !templateData.fields) {
        formFields.innerHTML = '<p class="placeholder-text">વૈધ નમૂનો પસંદ કરો.</p>';
        return;
    }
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
        input.addEventListener('input', function () {
            console.log('Attached listener to:', field.id);
            // Transliterate English/Hinglish input to Gujarati if a transliteration mode is active
            if (inputLanguage !== 'gu' && input.value) {
                const transliterated = transliterateToGujarati(input.value, inputLanguage);
                if (transliterated !== input.value) {
                    input.value = transliterated;
                }
            }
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

        if (currentDraftId) {
            // Update existing draft
            updateDraft(currentDraftId, { fields, updatedAt: new Date().toISOString() });
            console.log('[AutoSave] Updated draft:', currentDraftId);
        } else {
            // Create new draft
            const draft = {
                id: Date.now().toString(),
                templateId: activeTemplate.id,
                title: activeTemplate.title,
                fields: fields,
                createdAt: new Date().toISOString()
            };
            addDraft(draft);
            currentDraftId = draft.id;
            console.log('[AutoSave] Created new draft:', draft.id);
        }
    }, 2000); // auto-save after 2 seconds of inactivity
}

// --- Update Live Preview ---
function updatePreview() {
    console.log('updatePreview called, activeTemplate:', activeTemplate?.id);
    if (!activeTemplate) return;

    let content = activeTemplate.template;
    const today = new Date().toLocaleDateString('gu-IN');

    activeTemplate.fields.forEach(field => {
        const input = document.getElementById(`input-${field.id}`);
        const value = (input && input.value) ? input.value : `[${field.label}]`;
        // Use split/join instead of regex to avoid escaping issues
        // Template uses [field_id] format, so construct exact placeholder
        const placeholder = '[' + field.id + ']';
        content = content.split(placeholder).join(value);
    });

    // Replace [date] placeholder with today's date in Gujarati locale
    content = content.split('[date]').join(today);
    docPreview.textContent = content;
}

// --- Print ---
let isPrinting = false;

// Hide UI chrome (review gate + export toolbar) while printing so only
// the document prints. Restore visibility after printing finishes.
window.addEventListener('beforeprint', () => {
    isPrinting = true;
    const gate = document.getElementById('review-gate');
    const toolbar = document.getElementById('export-toolbar');
    if (gate) gate.style.display = 'none';
    if (toolbar) toolbar.style.display = 'none';
});

window.addEventListener('afterprint', () => {
    isPrinting = false;
    const toolbar = document.getElementById('export-toolbar');
    if (toolbar) toolbar.style.display = 'flex';
    // Restore review gate visibility per its normal logic (template + review state)
    updateReviewGate();
});

if (printBtn) {
    printBtn.addEventListener('click', () => {
        if (!activeTemplate) {
            alert('પહેલા દસ્તાવેજ પસંદ કરો!');
            return;
        }
        if (!isReviewed) {
            alert('એક્સપોર્ટ કરવા પહેલા દસ્તાવેજ તપાસો (પરીક્ષણ બોક્સ ટૉપ કરો).\n(Please review the document before exporting PDF.)');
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

        if (currentDraftId) {
            // Update existing draft
            updateDraft(currentDraftId, { fields, updatedAt: new Date().toISOString() });
            alert('દસ્તાવેજ અપડેટ થઈ ગયો છે!');
        } else {
            // Create new draft
            const draft = {
                id: Date.now().toString(),
                templateId: activeTemplate.id,
                title: activeTemplate.title,
                fields: fields,
                createdAt: new Date().toISOString()
            };
            addDraft(draft);
            currentDraftId = draft.id;
            alert('દસ્તાવેજ સેવ થઈ ગયો છે!');
        }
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

    // Fill fields after render completes - use requestAnimationFrame for reliable timing
    requestAnimationFrame(() => {
        Object.entries(draft.fields).forEach(([fieldId, value]) => {
            const input = document.getElementById(`input-${fieldId}`);
            if (input) input.value = value;
        });
        updatePreview();
    });

    // Track this draft for auto-save updates
    currentDraftId = draft.id;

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

// --- Review Gate: mandatory human review before export ---
function updateReviewGate() {
    const gate = document.getElementById('review-gate');
    const checkbox = document.getElementById('review-checkbox');
    const hint = document.getElementById('review-hint');
    const btnTxt = document.getElementById('btn-download');
    const btnDocx = document.getElementById('btn-download-docx');
    const btnPrint = document.getElementById('print-btn');
    const btnSaveFile = document.getElementById('btn-save-file');

    if (!gate || !checkbox || !btnTxt) return;

    const hasTemplate = !!activeTemplate;
    gate.style.display = hasTemplate ? 'block' : 'none';

    const checked = checkbox.checked;
    isReviewed = checked;

    // Enable export buttons only when reviewed
    [btnTxt, btnDocx, btnPrint, btnSaveFile].forEach(b => {
        if (b) b.disabled = !checked || !hasTemplate;
    });

    hint.textContent = checked
        ? 'તપાસ પૂર્ણ થઈ છે. હવે ડાઉનલોડ કરો. (Review complete — you may export.)'
        : 'એક્સપોર્ટ કરવા પહેલા દસ્તાવેજ તપાસો. (Review required before export.)';
}

if (document.getElementById('review-checkbox')) {
    document.getElementById('review-checkbox').addEventListener('change', updateReviewGate);
}

// Also refresh gate whenever template changes or preview updates
const _updatePreviewOrig = updatePreview;
updatePreview = function () {
    _updatePreviewOrig();
    updateReviewGate();
};

const _templateSelectChange = templateSelect && templateSelect.onchange;
if (templateSelect) {
    templateSelect.addEventListener('change', () => {
        updateReviewGate();
    });
}

// --- DOCX Export (zero-dependency, offline) ---
// A .docx is a ZIP archive of XML files. We build a minimal one by hand:
//   [Content_Types].xml, _rels/.rels, word/document.xml, word/_rels/document.xml.rels

function escXml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

function toBytes(str) {
    return new TextEncoder().encode(str);
}

function readUint8(buf) { return new Uint8Array(buf); }

// Build a minimal ZIP (stored entries, no compression — readable by Word & LibreOffice)
function buildZip(files) {
    // files: [{name, data: Uint8Array}]
    let offset = 0;

    const entries = files.map(f => {
        const nameBytes = toBytes(f.name);
        const data = f.data;
        const localSig = 0x04034b50;
        const version = 20;
        const flag = 0;
        const method = 0; // stored
        const time = 0;
        const date = 0;
        const crc = crc32(data);
        const nameLen = nameBytes.length;
        const extraLen = 0;

        // local file header (30 bytes) - does NOT include file name
        const local = new ArrayBuffer(30);
        const lv = new DataView(local);
        lv.setUint32(0, localSig, true);
        lv.setUint16(4, version, true);
        lv.setUint16(6, flag, true);
        lv.setUint16(8, method, true);
        lv.setUint16(10, time, true);
        lv.setUint16(12, date, true);
        lv.setUint32(14, crc, true);
        lv.setUint32(18, data.byteLength, true);
        lv.setUint32(22, data.byteLength, true);
        lv.setUint16(26, nameLen, true);
        lv.setUint16(28, extraLen, true);

        // central directory entry
        const cdh = new ArrayBuffer(46 + nameLen);
        const cv = new DataView(cdh);
        cv.setUint32(0, 0x02014b50, true);
        cv.setUint16(4, 20, true);              // version made by
        cv.setUint16(6, version, true);         // version needed
        cv.setUint16(8, flag, true);
        cv.setUint16(10, method, true);
        cv.setUint16(12, time, true);
        cv.setUint16(14, date, true);
        cv.setUint32(16, crc, true);
        cv.setUint32(20, data.byteLength, true);
        cv.setUint32(24, data.byteLength, true);
        cv.setUint16(28, nameLen, true);
        cv.setUint16(32, 0, true);              // extra len
        cv.setUint16(34, 0, true);              // comment len
        cv.setUint16(36, 0, true);              // disk start
        cv.setUint16(38, 0, true);              // internal attr
        cv.setUint32(40, 0x20, true);           // external attr (normal file)
        cv.setUint32(42, offset, true);         // local header offset

        const entry = {
            local,
            nameBytes,
            data,
            central: readUint8(cdh)
        };
        offset += 30 + nameLen + data.byteLength;
        return entry;
    });

    // end of central directory
    const cdSize = entries.reduce((s, e) => s + 46 + e.nameBytes.length, 0);
    const eocd = new ArrayBuffer(22);
    const ev = new DataView(eocd);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    // concat all: local header + file name + file data for each entry, then central dir + file names, then EOCD
    const total = entries.reduce((s, e) => s + e.local.byteLength + e.nameBytes.byteLength + e.data.byteLength, 0) + cdSize + 22;
    const out = new Uint8Array(total);
    let p = 0;
    for (const e of entries) {
        out.set(new Uint8Array(e.local), p); p += e.local.byteLength;   // local header (30 bytes)
        out.set(e.nameBytes, p); p += e.nameBytes.byteLength;           // file name
        out.set(e.data, p); p += e.data.byteLength;                     // file data
    }
    for (const e of entries) {
        out.set(e.central, p); p += e.central.byteLength;               // central dir entry (46 + nameLen bytes includes name)
        out.set(e.nameBytes, p); p += e.nameBytes.byteLength;           // file name in central dir
    }
    out.set(readUint8(eocd), p);
    return out;
}

// Pre-computed CRC32 table (IEEE) — built once for performance and correctness
const crc32Table = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
        let c = i;
        for (let j = 0; j < 8; j++) {
            c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        }
        table[i] = c;
    }
    return table;
})();

// CRC32 (IEEE) — needed for ZIP local headers
function crc32(bytes) {
    let crc = 0xFFFFFFFF;
    const table = crc32Table;
    for (let i = 0; i < bytes.byteLength; i++) {
        crc = table[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
}

function buildDocx(contentText) {
    const today = new Date().toLocaleDateString('gu-IN');

    const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
${contentText.split('\n').map(line => `    <w:p>
      <w:pPr><w:jc w:val="both"/></w:pPr>
      <w:r><w:rPr><w:rFonts w:ascii="Noto Serif Gujarati" w:hAnsi="Noto Serif Gujarati" w:cs="Noto Serif Gujarati" w:eastAsia="Noto Serif Gujarati"/></w:rPr><w:t xml:space="preserve">${escXml(line)}</w:t></w:r>
    </w:p>`).join('\n')}
  </w:body>
</w:document>`;

    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

    const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

    const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"/>
`;

    const files = [
        { name: '[Content_Types].xml', data: toBytes(contentTypes) },
        { name: '_rels/.rels', data: toBytes(rels) },
        { name: 'word/_rels/document.xml.rels', data: toBytes(docRels) },
        { name: 'word/document.xml', data: toBytes(docXml) }
    ];

    return buildZip(files);
}

function downloadDocx() {
    if (!activeTemplate || !isReviewed) {
        alert('પહેલા દસ્તાવેજ પસંદ કરો અને તપાસો!');
        return;
    }
    const content = docPreview.textContent;
    if (!content || content.trim() === '') {
        alert('દસ્તાવેજ ખાલી છે. કેટલાક માહિતી ભરો.');
        return;
    }
    const zipBytes = buildDocx(content);
    const blob = new Blob([zipBytes], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeTitle = activeTemplate.title.replace(/[^a-zA-Z0-9]/g, '_');
    a.download = `${safeTitle}_${new Date().toISOString().slice(0, 10)}.docx`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// --- Export Drafts to JSON ---
function exportDraftsToJson() {
    const drafts = getDrafts();
    if (drafts.length === 0) {
        alert('કોઈ સેવ કરેલા દસ્તાવેજ નથી. પહેલા કોઈ દસ્તાવેજ સેવ કરો.');
        return;
    }

    const exportData = {
        exportedAt: new Date().toISOString(),
        appName: 'PatraDesk',
        version: '1.0',
        count: drafts.length,
        drafts: drafts
    };

    const jsonStr = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    a.download = `patradesk-drafts-backup_${timestamp}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// --- Wire up export buttons ---
// The DOCX button must be wired here: updateReviewGate() only enables/disables
// it, it never attaches a click handler.
const btnDocx = document.getElementById('btn-download-docx');
if (btnDocx) {
    btnDocx.addEventListener('click', downloadDocx);
}

// --- Save Draft as File (desktop file-system option via Electron) ---
// Saves the previewed document as a .txt file to a location the user picks.
// Works both in Electron (window.electronAPI.saveFile) and as a browser fallback (download).
const btnSaveFile = document.getElementById('btn-save-file');
function saveDraftAsFile() {
    if (!activeTemplate || !isReviewed) {
        alert('પહેલા દસ્તાવેજ પસંદ કરો અને તપાસો!');
        return;
    }
    const content = docPreview.textContent;
    if (!content || content.trim() === '') {
        alert('દસ્તાવેજ ખાલી છે. કેટલાક માહિતી ભરો.');
        return;
    }
    const safeTitle = activeTemplate.title.replace(/[^a-zA-Z0-9]/g, '_');
    const filename = `${safeTitle}_${new Date().toISOString().slice(0, 10)}.txt`;

    if (window.electronAPI && typeof window.electronAPI.saveFile === 'function') {
        // Desktop (Electron): let the user pick a folder and write a real file
        window.electronAPI.saveFile(content, filename).then(result => {
            if (result.success) {
                alert('દસ્તાવેજ ફાઈલમાં સેવ થઈ ગયો છે: ' + (result.filePath || filename));
            } else if (result.error === 'Save cancelled by user') {
                // User cancelled — not an error, just do nothing
            } else {
                alert('ફાઈલ સેવ કરવામાં ભૂલ: ' + (result.error || 'અજાણી ભૂલ'));
            }
        }).catch(err => {
            alert('ફાઈલ સેવ કરવામાં ભૂલ: ' + err.message);
        });
    } else {
        // Browser fallback: download as a file (Electron not available)
        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}
if (btnSaveFile) {
    btnSaveFile.addEventListener('click', saveDraftAsFile);
}

const btnExport = document.getElementById('btn-export-json');
if (btnExport) {
    btnExport.addEventListener('click', exportDraftsToJson);
}

// --- Wire up Clear All Drafts button ---
const btnClearAll = document.getElementById('btn-clear-all');
if (btnClearAll) {
    btnClearAll.addEventListener('click', () => {
        const drafts = getDrafts();
        if (drafts.length === 0) {
            alert('આકા કોઈ સેવ કરેલા દસ્તાવેજ નથી.');
            return;
        }
        if (confirm(`તમામ ${drafts.length} સેવ કરેલા દસ્તાવેજો ઢોલાવવા માંગો છો? આ ક્રિયા પાછી લઈ શકાશે નહીં.`)) {
            const result = clearAllDrafts();
            if (result.success) {
                alert(`${result.count} દસ્તાવેજો ઢોલાવી ગયા છે.`);
                renderDraftsList();
            }
        }
    });
}

// --- Initialize ---
renderDraftsList();
updateReviewGate();
