/**
 * Language Management System
 * Supports English (LTR) and Urdu (RTL)
 */

const translations = {
    en: {
        // Index page
        title: 'BCA Violation Report System',
        subtitle: 'Select your language / اپنی زبان منتخب کریں',
        'language-info-text': 'Click the button above to continue / آگے بڑھنے کے لیے اوپر کا بٹن دبائیں',

        // Form page
        'page-title': 'BCA Violation Report',

        // Section I: General Information
        'section-general': 'I. General Information',
        'label-file-plot': 'File / Plot No',
        'label-owner': 'Owner Name / Tenant / Leaseholder',
        'label-location': 'Location',
        'label-latitude': 'Latitude',
        'label-longitude': 'Longitude',
        'label-officer': 'Inspecting Officer Name',
        'label-primary-photo': '📸 Official Photo Upload (Primary Stamped Photo)',
        'file-label-primary': 'Choose Photo',
        'file-label-text': 'Choose Photo',

        // Section II: Visual Documentation
        'section-visual': 'II. Visual Documentation (Images)',
        'visual-desc': 'Upload 4 site images',
        'label-site-1': 'Site Image 1',
        'label-site-2': 'Site Image 2',
        'label-site-3': 'Site Image 3',
        'label-site-4': 'Site Image 4',
        'file-label-text-1': 'Choose Image',
        'file-label-text-2': 'Choose Image',
        'file-label-text-3': 'Choose Image',
        'file-label-text-4': 'Choose Image',

        // Section III: Detail of Work
        'section-work': 'III. Detail of Work',
        'label-work-1': 'Work Detail 1',
        'label-work-2': 'Work Detail 2',
        'label-work-3': 'Work Detail 3',

        // Section IV: Remarks
        'section-remarks': 'IV. Remarks / Violations',
        'label-remark-1': 'Remark 1',
        'label-remark-2': 'Remark 2',
        'label-remark-3': 'Remark 3',

        // Section V: Additional Information
        'section-additional': 'V. Additional Information',
        'label-info-1': 'Additional Information 1',
        'label-info-2': 'Additional Information 2',
        'label-info-3': 'Additional Information 3',

        // Section VI: Final Details
        'section-final': 'VI. Final Details',
        'label-date': 'Date',
        'label-official-name': 'Name of Official',

        // Buttons
        'btn-reset': 'Clear Form',
        'btn-submit': 'Submit Report',
        'btn-pdf': 'Download PDF',
        'btn-print': 'Print',
        'btn-back': 'Back to Admin',
        'btn-refresh': 'Refresh',
        'btn-new-report': 'New Report',
        'btn-view': 'View Report',
        'btn-logout': 'Logout',

        // Admin page
        'admin-title': 'Admin Dashboard - Violation Reports',
        'label-filter-sort': 'Sort By:',
        'label-search': 'Search by File No / Owner Name:',

        // Preview page
        'preview-title': 'Violation Report Preview',

        // Status messages
        'success-submit': 'Report submitted successfully!',
        'error-submit': 'Error submitting report. Please try again.',
        'error-validation': 'Please fill all required fields.',
        'error-image': 'Please upload all required images.',
        'error-coordinates': 'Please enter valid coordinates (Latitude: -90 to 90, Longitude: -180 to 180)',

        // Document preview
        'document-title': 'BCA VIOLATION REPORT',
        'general-info': 'General Information',
        'visual-documentation': 'Visual Documentation',
        'detail-of-work': 'Detail of Work',
        'remarks-violations': 'Remarks / Violations',
        'additional-info': 'Additional Information',
        'final-details': 'Final Details',
        'submitted-on': 'Submitted On',
        'status': 'Status',

        // Table headers
        'file-no': 'File No',
        'owner-name': 'Owner Name',
        'date': 'Date',
        'status-header': 'Status',
    },
    ur: {
        // Index page
        title: 'بی سی اے وائلیشن رپورٹ سسٹم',
        subtitle: 'اپنی زبان منتخب کریں / Select your language',
        'language-info-text': 'آگے بڑھنے کے لیے اوپر کا بٹن دبائیں / Click the button above to continue',

        // Form page
        'page-title': 'بی سی اے وائلیشن رپورٹ',

        // Section I: General Information
        'section-general': 'I۔ عام معلومات',
        'label-file-plot': 'فائل / پلاٹ نمبر',
        'label-owner': 'مالک کا نام / کرائے دار / لیز دار',
        'label-location': 'مقام',
        'label-latitude': 'عرض البلد',
        'label-longitude': 'طول البلد',
        'label-officer': 'معائنہ کار کا نام',
        'label-primary-photo': '📸 سرکاری فوٹو اپ لوڈ کریں (بنیادی مہر والی فوٹو)',
        'file-label-primary': 'فوٹو منتخب کریں',
        'file-label-text': 'فوٹو منتخب کریں',

        // Section II: Visual Documentation
        'section-visual': 'II۔ بصری دستاویزات (تصاویر)',
        'visual-desc': '4 سائٹ تصاویر اپ لوڈ کریں',
        'label-site-1': 'سائٹ تصویر 1',
        'label-site-2': 'سائٹ تصویر 2',
        'label-site-3': 'سائٹ تصویر 3',
        'label-site-4': 'سائٹ تصویر 4',
        'file-label-text-1': 'تصویر منتخب کریں',
        'file-label-text-2': 'تصویر منتخب کریں',
        'file-label-text-3': 'تصویر منتخب کریں',
        'file-label-text-4': 'تصویر منتخب کریں',

        // Section III: Detail of Work
        'section-work': 'III۔ کام کی تفصیل',
        'label-work-1': 'کام کی تفصیل 1',
        'label-work-2': 'کام کی تفصیل 2',
        'label-work-3': 'کام کی تفصیل 3',

        // Section IV: Remarks
        'section-remarks': 'IV۔ تبصرے / خلاف ورزیاں',
        'label-remark-1': 'تبصرہ 1',
        'label-remark-2': 'تبصرہ 2',
        'label-remark-3': 'تبصرہ 3',

        // Section V: Additional Information
        'section-additional': 'V۔ اضافی معلومات',
        'label-info-1': 'اضافی معلومات 1',
        'label-info-2': 'اضافی معلومات 2',
        'label-info-3': 'اضافی معلومات 3',

        // Section VI: Final Details
        'section-final': 'VI۔ حتمی تفصیلات',
        'label-date': 'تاریخ',
        'label-official-name': 'اہلکار کا نام',

        // Buttons
        'btn-reset': 'فارم صاف کریں',
        'btn-submit': 'رپورٹ جمع کریں',
        'btn-pdf': 'PDF ڈاؤن لوڈ کریں',
        'btn-print': 'پرنٹ کریں',
        'btn-back': 'ایڈمن میں واپس جائیں',
        'btn-refresh': 'تازہ کریں',
        'btn-new-report': 'نئی رپورٹ',
        'btn-view': 'رپورٹ دیکھیں',
        'btn-logout': 'لاگ آؤٹ',

        // Admin page
        'admin-title': 'ایڈمن ڈیش بورڈ - وائلیشن رپورٹیں',
        'label-filter-sort': 'ترتیب دیں:',
        'label-search': 'فائل نمبر / مالک کے نام سے تلاش کریں:',

        // Preview page
        'preview-title': 'وائلیشن رپورٹ کا نمونہ',

        // Status messages
        'success-submit': 'رپورٹ کامیابی سے جمع ہو گئی!',
        'error-submit': 'رپورٹ جمع کرنے میں خرابی۔ براہ کرم دوبارہ کوشش کریں۔',
        'error-validation': 'براہ کرم تمام ضروری فیلڈز پر کریں۔',
        'error-image': 'براہ کرم تمام ضروری تصاویر اپ لوڈ کریں۔',
        'error-coordinates': 'براہ کرم درست نقاط درج کریں (عرض البلد: -90 سے 90، طول البلد: -180 سے 180)',

        // Document preview
        'document-title': 'بی سی اے وائلیشن رپورٹ',
        'general-info': 'عام معلومات',
        'visual-documentation': 'بصری دستاویزات',
        'detail-of-work': 'کام کی تفصیل',
        'remarks-violations': 'تبصرے / خلاف ورزیاں',
        'additional-info': 'اضافی معلومات',
        'final-details': 'حتمی تفصیلات',
        'submitted-on': 'جمع کیا گیا',
        'status': 'حالت',

        // Table headers
        'file-no': 'فائل نمبر',
        'owner-name': 'مالک کا نام',
        'date': 'تاریخ',
        'status-header': 'حالت',
    }
};

/**
 * Language Manager Class
 */
class LanguageManager {
    constructor() {
        this.currentLanguage = this.getStoredLanguage() || 'en';
        this.applyLanguage();
    }

    /**
     * Get stored language preference
     */
    getStoredLanguage() {
        return localStorage.getItem('selectedLanguage');
    }

    /**
     * Set language
     */
    setLanguage(lang) {
        if (['en', 'ur'].includes(lang)) {
            this.currentLanguage = lang;
            localStorage.setItem('selectedLanguage', lang);
            this.applyLanguage();
            window.location.reload();
        }
    }

    /**
     * Apply language to DOM
     */
    applyLanguage() {
        const lang = this.currentLanguage;
        const dir = lang === 'ur' ? 'rtl' : 'ltr';
        
        document.documentElement.lang = lang;
        document.documentElement.dir = dir;
        document.body.setAttribute('dir', dir);
        document.body.setAttribute('lang', lang);

        // Update all translatable elements
        const elements = document.querySelectorAll('[id]');
        elements.forEach(element => {
            const key = element.id;
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });
    }

    /**
     * Get translation
     */
    t(key) {
        return translations[this.currentLanguage][key] || translations['en'][key] || key;
    }

    /**
     * Toggle language
     */
    toggleLanguage() {
        const newLang = this.currentLanguage === 'en' ? 'ur' : 'en';
        this.setLanguage(newLang);
    }
}

// Initialize language manager globally
const languageManager = new LanguageManager();

// Add language toggle button functionality
document.addEventListener('DOMContentLoaded', () => {
    const langToggleButtons = document.querySelectorAll('#lang-toggle');
    langToggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            languageManager.toggleLanguage();
        });
    });
});

/**
 * Utility function to get translation in any component
 */
function translate(key) {
    return languageManager.t(key);
}
