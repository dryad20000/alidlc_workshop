/**
 * ToastNotification
 * 사용자 피드백 메시지 표시 (화면 상단 중앙)
 */

class ToastNotification {
  constructor() {
    this.container = null;
    this.currentToast = null;
    this.hideTimeout = null;
    this._createContainer();
  }

  /**
   * 토스트 표시
   * @param {string} message - 메시지
   * @param {string} type - 타입 (success, error, info, warning)
   * @param {number} duration - 표시 시간 (밀리초)
   */
  show(message, type = 'info', duration = CONFIG.UI.TOAST_DURATION) {
    // 기존 토스트 숨김
    if (this.currentToast) {
      this.hide();
    }

    // 토스트 생성
    this.currentToast = this._createToast(message, type);
    this.container.appendChild(this.currentToast);

    // 애니메이션 트리거
    setTimeout(() => {
      this.currentToast.classList.add('show');
    }, 10);

    // 자동 숨김
    if (duration > 0) {
      this.hideTimeout = setTimeout(() => {
        this.hide();
      }, duration);
    }

    // 접근성: 스크린 리더에 알림
    this._announceToScreenReader(message);
  }

  /**
   * 토스트 숨김
   */
  hide() {
    if (!this.currentToast) {
      return;
    }

    // 애니메이션
    this.currentToast.classList.remove('show');

    // DOM에서 제거
    setTimeout(() => {
      if (this.currentToast && this.currentToast.parentNode) {
        this.container.removeChild(this.currentToast);
      }
      this.currentToast = null;
    }, 300);

    // 타임아웃 클리어
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = null;
    }
  }

  /**
   * 컨테이너 생성
   * @private
   */
  _createContainer() {
    this.container = document.createElement('div');
    this.container.className = 'toast-container';
    this.container.setAttribute('aria-live', 'polite');
    this.container.setAttribute('aria-atomic', 'true');

    // 스타일 적용
    this.container.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 10000;
      pointer-events: none;
    `;

    document.body.appendChild(this.container);
  }

  /**
   * 토스트 생성
   * @private
   */
  _createToast(message, type) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'alert');

    // 아이콘 선택
    const icon = this._getIcon(type);

    toast.innerHTML = `
      <div class="toast-content">
        <span class="toast-icon">${icon}</span>
        <span class="toast-message">${XSSDefense.escapeHtml(message)}</span>
        <button class="toast-close" aria-label="닫기">&times;</button>
      </div>
    `;

    // 닫기 버튼 이벤트
    const closeButton = toast.querySelector('.toast-close');
    closeButton.addEventListener('click', () => {
      this.hide();
    });

    // 스타일 적용
    toast.style.cssText = `
      background-color: var(--toast-bg-${type}, #fff);
      color: var(--toast-text-${type}, #000);
      padding: 12px 16px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      min-width: 300px;
      max-width: 500px;
      opacity: 0;
      transform: translateY(-20px);
      transition: opacity 0.3s, transform 0.3s;
      pointer-events: auto;
    `;

    return toast;
  }

  /**
   * 타입별 아이콘 조회
   * @private
   */
  _getIcon(type) {
    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ',
    };

    return icons[type] || icons.info;
  }

  /**
   * 스크린 리더에 알림
   * @private
   */
  _announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'visually-hidden';
    announcement.textContent = message;

    document.body.appendChild(announcement);

    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  }
}

// 싱글톤 인스턴스
const toastNotification = new ToastNotification();

// ES6 모듈로 내보내기
if (typeof module !== 'undefined' && module.exports) {
  module.exports = toastNotification;
}
