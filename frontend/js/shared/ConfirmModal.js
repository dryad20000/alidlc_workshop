/**
 * ConfirmModal
 * 확인 모달 표시
 */

class ConfirmModal {
  constructor() {
    this.modal = null;
    this.isVisible = false;
    this.onConfirmCallback = null;
    this.onCancelCallback = null;
  }

  /**
   * 확인 모달 표시
   * @param {string} message - 확인 메시지
   * @param {function} onConfirm - 확인 콜백
   * @param {function} onCancel - 취소 콜백
   * @param {object} options - 옵션 { title, confirmText, cancelText }
   */
  show(message, onConfirm, onCancel, options = {}) {
    if (this.isVisible) {
      this.hide();
    }

    const defaults = {
      title: '확인',
      confirmText: '확인',
      cancelText: '취소',
    };

    const config = { ...defaults, ...options };

    this.onConfirmCallback = onConfirm;
    this.onCancelCallback = onCancel;

    this._createModal(message, config);
    document.body.appendChild(this.modal);
    this.isVisible = true;

    // 포커스 설정
    setTimeout(() => {
      const confirmButton = this.modal.querySelector('.confirm-button');
      if (confirmButton) {
        confirmButton.focus();
      }
    }, 100);
  }

  /**
   * 모달 숨김
   */
  hide() {
    if (!this.isVisible || !this.modal) {
      return;
    }

    document.body.removeChild(this.modal);
    this.modal = null;
    this.isVisible = false;
    this.onConfirmCallback = null;
    this.onCancelCallback = null;
  }

  /**
   * 모달 생성
   * @private
   */
  _createModal(message, config) {
    this.modal = document.createElement('div');
    this.modal.className = 'confirm-modal-overlay';
    this.modal.setAttribute('role', 'dialog');
    this.modal.setAttribute('aria-modal', 'true');
    this.modal.setAttribute('aria-labelledby', 'confirm-modal-title');

    this.modal.innerHTML = `
      <div class="confirm-modal">
        <div class="confirm-modal-header">
          <h5 id="confirm-modal-title" class="confirm-modal-title">${XSSDefense.escapeHtml(config.title)}</h5>
        </div>
        <div class="confirm-modal-body">
          <p>${XSSDefense.escapeHtml(message)}</p>
        </div>
        <div class="confirm-modal-footer">
          <button class="btn btn-secondary cancel-button" data-testid="confirm-modal-cancel-button">
            ${XSSDefense.escapeHtml(config.cancelText)}
          </button>
          <button class="btn btn-primary confirm-button" data-testid="confirm-modal-confirm-button">
            ${XSSDefense.escapeHtml(config.confirmText)}
          </button>
        </div>
      </div>
    `;

    // 스타일 적용
    this.modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10001;
    `;

    // 이벤트 리스너 등록
    this._attachEventListeners();
  }

  /**
   * 이벤트 리스너 등록
   * @private
   */
  _attachEventListeners() {
    const confirmButton = this.modal.querySelector('.confirm-button');
    const cancelButton = this.modal.querySelector('.cancel-button');
    const overlay = this.modal;

    // 확인 버튼
    confirmButton.addEventListener('click', () => {
      if (this.onConfirmCallback) {
        this.onConfirmCallback();
      }
      this.hide();
    });

    // 취소 버튼
    cancelButton.addEventListener('click', () => {
      if (this.onCancelCallback) {
        this.onCancelCallback();
      }
      this.hide();
    });

    // 오버레이 클릭 (모달 외부)
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        if (this.onCancelCallback) {
          this.onCancelCallback();
        }
        this.hide();
      }
    });

    // ESC 키
    const escapeHandler = (e) => {
      if (e.key === 'Escape') {
        if (this.onCancelCallback) {
          this.onCancelCallback();
        }
        this.hide();
        document.removeEventListener('keydown', escapeHandler);
      }
    };

    document.addEventListener('keydown', escapeHandler);
  }
}

// 싱글톤 인스턴스
const confirmModal = new ConfirmModal();

// ES6 모듈로 내보내기
if (typeof module !== 'undefined' && module.exports) {
  module.exports = confirmModal;
}
