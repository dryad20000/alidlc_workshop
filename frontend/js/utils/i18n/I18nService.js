/**
 * Internationalization Service
 * 다국어 지원 서비스
 */

class I18nService {
    constructor() {
        this.currentLocale = 'ko'; // 기본 언어: 한국어
        this.translations = {};
        this.fallbackLocale = 'ko';
    }

    /**
     * 언어 파일 로드
     * @param {string} locale - 언어 코드 (ko, en)
     * @returns {Promise<void>}
     */
    async loadTranslations(locale) {
        try {
            const response = await fetch(`/frontend/js/utils/i18n/locales/${locale}.json`);
            if (!response.ok) {
                throw new Error(`Failed to load translations for ${locale}`);
            }
            this.translations[locale] = await response.json();
            console.log(`Translations loaded for ${locale}`);
        } catch (error) {
            console.error(`Error loading translations for ${locale}:`, error);
            // Fallback to default locale
            if (locale !== this.fallbackLocale) {
                await this.loadTranslations(this.fallbackLocale);
            }
        }
    }

    /**
     * 현재 언어 설정
     * @param {string} locale - 언어 코드
     * @returns {Promise<void>}
     */
    async setLocale(locale) {
        if (!this.translations[locale]) {
            await this.loadTranslations(locale);
        }
        this.currentLocale = locale;
        localStorage.setItem('locale', locale);
        this.updatePageLanguage();
    }

    /**
     * 현재 언어 가져오기
     * @returns {string} 현재 언어 코드
     */
    getLocale() {
        return this.currentLocale;
    }

    /**
     * 번역 텍스트 가져오기
     * @param {string} key - 번역 키 (예: 'menu.title')
     * @param {Object} params - 치환할 파라미터
     * @returns {string} 번역된 텍스트
     */
    t(key, params = {}) {
        const keys = key.split('.');
        let translation = this.translations[this.currentLocale];

        // Nested key 탐색
        for (const k of keys) {
            if (translation && translation[k]) {
                translation = translation[k];
            } else {
                // Fallback to default locale
                translation = this.translations[this.fallbackLocale];
                for (const fk of keys) {
                    if (translation && translation[fk]) {
                        translation = translation[fk];
                    } else {
                        return key; // 번역 없으면 키 반환
                    }
                }
                break;
            }
        }

        // 파라미터 치환
        if (typeof translation === 'string' && Object.keys(params).length > 0) {
            return this.interpolate(translation, params);
        }

        return translation || key;
    }

    /**
     * 파라미터 치환
     * @param {string} template - 템플릿 문자열
     * @param {Object} params - 치환할 파라미터
     * @returns {string} 치환된 문자열
     */
    interpolate(template, params) {
        return template.replace(/\{(\w+)\}/g, (match, key) => {
            return params[key] !== undefined ? params[key] : match;
        });
    }

    /**
     * 페이지 언어 속성 업데이트
     */
    updatePageLanguage() {
        document.documentElement.lang = this.currentLocale;
        
        // data-i18n 속성을 가진 모든 요소 업데이트
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            element.textContent = this.t(key);
        });

        // data-i18n-placeholder 속성을 가진 모든 요소 업데이트
        const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
        placeholderElements.forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            element.placeholder = this.t(key);
        });
    }

    /**
     * 초기화
     * @returns {Promise<void>}
     */
    async init() {
        // 저장된 언어 설정 로드
        const savedLocale = localStorage.getItem('locale') || this.fallbackLocale;
        await this.setLocale(savedLocale);
    }

    /**
     * 지원 언어 목록
     * @returns {Array<Object>} 언어 목록
     */
    getSupportedLocales() {
        return [
            { code: 'ko', name: '한국어' },
            { code: 'en', name: 'English' }
        ];
    }
}

// Singleton instance
const i18nService = new I18nService();

export default i18nService;
