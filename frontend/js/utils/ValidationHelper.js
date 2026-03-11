/**
 * Validation Helper
 * 입력 검증 유틸리티
 */

class ValidationHelper {
    static isRequired(value) {
        return value !== null && value !== undefined && value !== '';
    }

    static isNumber(value) {
        return !isNaN(value) && isFinite(value);
    }

    static isPositiveNumber(value) {
        return this.isNumber(value) && Number(value) > 0;
    }

    static isInRange(value, min, max) {
        const num = Number(value);
        return this.isNumber(num) && num >= min && num <= max;
    }

    static isEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    static isPhone(phone) {
        const phoneRegex = /^0\d{1,2}-?\d{3,4}-?\d{4}$/;
        return phoneRegex.test(phone);
    }

    static minLength(value, length) {
        return value && value.length >= length;
    }

    static maxLength(value, length) {
        return value && value.length <= length;
    }

    static validate(value, rules) {
        const errors = [];
        
        if (rules.required && !this.isRequired(value)) {
            errors.push('This field is required');
        }
        
        if (rules.number && !this.isNumber(value)) {
            errors.push('Must be a number');
        }
        
        if (rules.min !== undefined && !this.isInRange(value, rules.min, Infinity)) {
            errors.push(`Must be at least ${rules.min}`);
        }
        
        if (rules.max !== undefined && !this.isInRange(value, -Infinity, rules.max)) {
            errors.push(`Must be at most ${rules.max}`);
        }
        
        if (rules.minLength && !this.minLength(value, rules.minLength)) {
            errors.push(`Must be at least ${rules.minLength} characters`);
        }
        
        if (rules.maxLength && !this.maxLength(value, rules.maxLength)) {
            errors.push(`Must be at most ${rules.maxLength} characters`);
        }
        
        return { valid: errors.length === 0, errors };
    }
}

export default ValidationHelper;
