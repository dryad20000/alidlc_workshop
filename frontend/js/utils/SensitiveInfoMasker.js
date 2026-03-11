/**
 * Sensitive Information Masker
 * 민감 정보 마스킹 유틸리티
 */

class SensitiveInfoMasker {
    /**
     * 민감 정보 패턴 정의
     */
    static patterns = {
        // 비밀번호 필드
        password: /("password"\s*:\s*")[^"]*(")/gi,
        // JWT 토큰
        token: /("(?:access_token|refresh_token|token|authorization)"\s*:\s*")[^"]*(")/gi,
        // 신용카드 번호 (16자리)
        creditCard: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g,
        // 이메일
        email: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
        // 전화번호 (한국)
        phone: /\b0\d{1,2}[-\s]?\d{3,4}[-\s]?\d{4}\b/g,
        // 주민등록번호
        ssn: /\b\d{6}[-\s]?\d{7}\b/g
    };

    /**
     * 문자열에서 민감 정보 마스킹
     * @param {string} str - 마스킹할 문자열
     * @param {Array<string>} types - 마스킹할 정보 타입 (기본: 모두)
     * @returns {string} 마스킹된 문자열
     */
    static mask(str, types = ['password', 'token', 'creditCard', 'email', 'phone', 'ssn']) {
        if (typeof str !== 'string') {
            return str;
        }

        let masked = str;

        types.forEach(type => {
            if (this.patterns[type]) {
                masked = this.maskByPattern(masked, type);
            }
        });

        return masked;
    }

    /**
     * 특정 패턴으로 마스킹
     * @param {string} str - 마스킹할 문자열
     * @param {string} type - 패턴 타입
     * @returns {string} 마스킹된 문자열
     */
    static maskByPattern(str, type) {
        const pattern = this.patterns[type];

        switch (type) {
            case 'password':
            case 'token':
                // JSON 필드 값 마스킹
                return str.replace(pattern, '$1***MASKED***$2');
            
            case 'creditCard':
                // 신용카드: 앞 4자리만 표시
                return str.replace(pattern, (match) => {
                    const digits = match.replace(/[\s-]/g, '');
                    return digits.substring(0, 4) + '-****-****-****';
                });
            
            case 'email':
                // 이메일: 앞 2자리 + @ 도메인만 표시
                return str.replace(pattern, (match) => {
                    const [local, domain] = match.split('@');
                    return local.substring(0, 2) + '***@' + domain;
                });
            
            case 'phone':
                // 전화번호: 뒷 4자리만 표시
                return str.replace(pattern, (match) => {
                    const digits = match.replace(/[-\s]/g, '');
                    return '***-****-' + digits.slice(-4);
                });
            
            case 'ssn':
                // 주민등록번호: 앞 6자리만 표시
                return str.replace(pattern, (match) => {
                    const digits = match.replace(/[-\s]/g, '');
                    return digits.substring(0, 6) + '-*******';
                });
            
            default:
                return str;
        }
    }

    /**
     * 객체에서 민감 정보 마스킹
     * @param {Object} obj - 마스킹할 객체
     * @param {Array<string>} types - 마스킹할 정보 타입
     * @returns {Object} 마스킹된 객체 (복사본)
     */
    static maskObject(obj, types = ['password', 'token']) {
        if (typeof obj !== 'object' || obj === null) {
            return obj;
        }

        // 깊은 복사
        const masked = JSON.parse(JSON.stringify(obj));

        // 재귀적으로 마스킹
        this.maskObjectRecursive(masked, types);

        return masked;
    }

    /**
     * 객체 재귀 마스킹
     * @param {Object} obj - 마스킹할 객체
     * @param {Array<string>} types - 마스킹할 정보 타입
     */
    static maskObjectRecursive(obj, types) {
        Object.keys(obj).forEach(key => {
            const value = obj[key];

            // 민감 정보 키 확인
            if (this.isSensitiveKey(key)) {
                obj[key] = '***MASKED***';
            } else if (typeof value === 'string') {
                obj[key] = this.mask(value, types);
            } else if (typeof value === 'object' && value !== null) {
                this.maskObjectRecursive(value, types);
            }
        });
    }

    /**
     * 민감 정보 키 확인
     * @param {string} key - 키 이름
     * @returns {boolean} 민감 정보 키 여부
     */
    static isSensitiveKey(key) {
        const sensitiveKeys = [
            'password',
            'pwd',
            'passwd',
            'token',
            'access_token',
            'refresh_token',
            'authorization',
            'secret',
            'api_key',
            'apiKey',
            'private_key',
            'privateKey',
            'credit_card',
            'creditCard',
            'ssn',
            'social_security'
        ];

        return sensitiveKeys.some(sensitiveKey => 
            key.toLowerCase().includes(sensitiveKey.toLowerCase())
        );
    }

    /**
     * URL 쿼리 파라미터 마스킹
     * @param {string} url - URL 문자열
     * @returns {string} 마스킹된 URL
     */
    static maskUrl(url) {
        if (typeof url !== 'string') {
            return url;
        }

        try {
            const urlObj = new URL(url);
            const params = new URLSearchParams(urlObj.search);

            params.forEach((value, key) => {
                if (this.isSensitiveKey(key)) {
                    params.set(key, '***MASKED***');
                }
            });

            urlObj.search = params.toString();
            return urlObj.toString();
        } catch (error) {
            // URL 파싱 실패 시 원본 반환
            return url;
        }
    }
}

export default SensitiveInfoMasker;
