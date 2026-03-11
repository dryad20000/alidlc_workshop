/**
 * LoadingSpinner
 * 로딩 상태 표시 (전체 화면 오버레이)
 */

class LoadingSpinner {
  constructor() {
    this.overlay = null;
    this.isVisible = false;
  }

  /**
   * 로딩 스피너 표시
   * @param {string} message - 로딩 메시지
   */
  show(message = '처리 중...') {
    if (this.isVisible) {
      this._updateMessage(message);
      return;
    }

    this._createOverlay(message);
    document.body.appendChild(this.overlay);
    this.isVisible = true;

    // 접근성: 스크린 리더에 알림
    this._announceToScreenReader(message);
  }

  /**
   * 로딩 스피너 숨김
   */
  hide() {
    if (!this.isVisible || !this.overlay) {
      return;
    }

    document.body.removeChild(this.overlay);
    this.overlay = null;
    this.isVisible = false;
  }

  /**
   * 오버레이 생성
   * @private
   */
  _createOverlay(message) {
    this.overlay = document.createElement('div');
    this.overlay.className = 'loading-overlay';
    this.overlay.setAttribute('role', 'alert');
    this.overlay.setAttribute('aria-live', 'assertive');
    this.overlay.setAttribute('aria-busy', 'true');

    this.overlay.innerHTML = `
      <div class="loading-spinner-container">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="loading-message mt-3">${XSSDefense.escapeHtml(message)}</p>
      </div>
    `;

    // 스타일 적용
    this.overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
    `;
  }

  /**
   * 로딩 메시지 업데이트
   * @private
   */
  _updateMessage(message) {
    if (!this.overlay) {
      return;
    }

    const messageElement = this.overlay.querySelector('.loading-message');
    if (messageElement) {
      messageElement.textContent = message;
    }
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
const loadingSpinner = new LoadingSpinner();

// ES6 모듈로 내보내기
if (typeof module !== 'undefined' && module.exports) {
  module.exports = loadingSpinner;
}
