/**
 * Accessibility Helper
 * 접근성 지원 유틸리티
 */

class AccessibilityHelper {
    static setAriaLabel(element, label) {
        element.setAttribute('aria-label', label);
    }

    static setAriaDescribedBy(element, id) {
        element.setAttribute('aria-describedby', id);
    }

    static setAriaLive(element, value = 'polite') {
        element.setAttribute('aria-live', value);
    }

    static setAriaHidden(element, hidden = true) {
        element.setAttribute('aria-hidden', hidden.toString());
    }

    static setRole(element, role) {
        element.setAttribute('role', role);
    }

    static setTabIndex(element, index) {
        element.setAttribute('tabindex', index.toString());
    }

    static announceToScreenReader(message, priority = 'polite') {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', priority);
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }

    static trapFocus(element) {
        const focusableElements = element.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];
        
        element.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                if (e.shiftKey && document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                } else if (!e.shiftKey && document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        });
        
        firstFocusable?.focus();
    }
}

export default AccessibilityHelper;
