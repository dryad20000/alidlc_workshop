/**
 * XSS Defense Utility
 * XSS 공격 방어를 위한 유틸리티
 */

class XSSDefense {
    /**
     * HTML 특수 문자를 이스케이프
     * @param {string} str - 이스케이프할 문자열
     * @returns {string} 이스케이프된 문자열
     */
    static escapeHtml(str) {
        if (typeof str !== 'string') {
            return str;
        }

        const htmlEscapeMap = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#x27;',
            '/': '&#x2F;'
        };

        return str.replace(/[&<>"'/]/g, (char) => htmlEscapeMap[char]);
    }

    /**
     * 안전한 HTML 생성 (textContent 사용)
     * @param {string} tagName - HTML 태그 이름
     * @param {string} content - 텍스트 내용
     * @param {Object} attributes - 속성 객체
     * @returns {HTMLElement} 생성된 HTML 요소
     */
    static createSafeElement(tagName, content = '', attributes = {}) {
        const element = document.createElement(tagName);
        
        // textContent 사용 (innerHTML 대신)
        if (content) {
            element.textContent = content;
        }

        // 속성 설정
        Object.keys(attributes).forEach(key => {
            if (key === 'class') {
                element.className = attributes[key];
            } else if (key === 'style') {
                Object.assign(element.style, attributes[key]);
            } else {
                element.setAttribute(key, attributes[key]);
            }
        });

        return element;
    }

    /**
     * URL 검증 (XSS 방지)
     * @param {string} url - 검증할 URL
     * @returns {boolean} 안전한 URL 여부
     */
    static isValidUrl(url) {
        if (!url || typeof url !== 'string') {
            return false;
        }

        // javascript:, data:, vbscript: 등 위험한 프로토콜 차단
        const dangerousProtocols = /^(javascript|data|vbscript|file):/i;
        if (dangerousProtocols.test(url)) {
            return false;
        }

        // http, https, / (상대 경로)만 허용
        const safeProtocols = /^(https?:\/\/|\/)/i;
        return safeProtocols.test(url);
    }

    /**
     * 안전한 링크 생성
     * @param {string} url - URL
     * @param {string} text - 링크 텍스트
     * @param {Object} attributes - 추가 속성
     * @returns {HTMLAnchorElement|null} 안전한 링크 요소 또는 null
     */
    static createSafeLink(url, text, attributes = {}) {
        if (!this.isValidUrl(url)) {
            console.warn('Invalid URL blocked:', url);
            return null;
        }

        const link = document.createElement('a');
        link.href = url;
        link.textContent = text;
        
        // 외부 링크인 경우 rel="noopener noreferrer" 추가
        if (url.startsWith('http')) {
            link.rel = 'noopener noreferrer';
            link.target = '_blank';
        }

        Object.keys(attributes).forEach(key => {
            link.setAttribute(key, attributes[key]);
        });

        return link;
    }

    /**
     * 안전한 이미지 생성
     * @param {string} src - 이미지 URL
     * @param {string} alt - 대체 텍스트
     * @param {Object} attributes - 추가 속성
     * @returns {HTMLImageElement|null} 안전한 이미지 요소 또는 null
     */
    static createSafeImage(src, alt, attributes = {}) {
        if (!this.isValidUrl(src)) {
            console.warn('Invalid image URL blocked:', src);
            return null;
        }

        const img = document.createElement('img');
        img.src = src;
        img.alt = this.escapeHtml(alt);

        Object.keys(attributes).forEach(key => {
            img.setAttribute(key, attributes[key]);
        });

        return img;
    }

    /**
     * JSON 데이터 안전하게 파싱
     * @param {string} jsonString - JSON 문자열
     * @returns {Object|null} 파싱된 객체 또는 null
     */
    static safeJsonParse(jsonString) {
        try {
            return JSON.parse(jsonString);
        } catch (error) {
            console.error('JSON parse error:', error);
            return null;
        }
    }

    /**
     * 입력 값 검증 (스크립트 태그 제거)
     * @param {string} input - 입력 값
     * @returns {string} 정제된 입력 값
     */
    static sanitizeInput(input) {
        if (typeof input !== 'string') {
            return input;
        }

        // <script> 태그 제거
        let sanitized = input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
        
        // 이벤트 핸들러 속성 제거 (onclick, onerror 등)
        sanitized = sanitized.replace(/on\w+\s*=\s*["'][^"']*["']/gi, '');
        
        return sanitized;
    }
}

export default XSSDefense;
