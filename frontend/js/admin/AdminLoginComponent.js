/**
 * AdminLoginComponent
 * 관리자 인증
 */

import CookieManager from '../shared/CookieManager.js';
import ApiClient from '../shared/ApiClient.js';
import logger from '../shared/Logger.js';
import ToastNotification from '../shared/ToastNotification.js';
import ValidationHelper from '../utils/ValidationHelper.js';
import i18nService from '../utils/i18n/I18nService.js';

class AdminLoginComponent {
  constructor() {
    this.cookieManager = new CookieManager();
    this.apiClient = new ApiClient();
    this.logger = logger;
    this.toast = new ToastNotification();
    this.validator = new ValidationHelper();
  }

  /**
   * 로그인
   * @param {string} username 사용자명
   * @param {string} password 비밀번호
   * @returns {Promise<boolean>} 로그인 성공 여부
   */
  async login(username, password) {
    try {
      // 입력 검증
      const usernameValidation = this.validator.validateRequired(username, 'username');
      const passwordValidation = this.validator.validateRequired(password, 'password');

      if (!usernameValidation.isValid) {
        this.toast.show(usernameValidation.message, 'error');
        return false;
      }

      if (!passwordValidation.isValid) {
        this.toast.show(passwordValidation.message, 'error');
        return false;
      }

      // 로그인 API 호출
      const response = await this.apiClient.post('/admin/login', {
        username,
        password
      });

      if (response.success) {
        // JWT 토큰 Cookie 저장 (16시간)
        this.cookieManager.set('adminToken', response.data.token, 16);
        this.cookieManager.set('adminUsername', username, 16);
        
        this.toast.show(i18nService.t('admin.loginSuccess'), 'success');
        return true;
      }

      this.toast.show(i18nService.t('admin.loginFailed'), 'error');
      return false;
    } catch (error) {
      this.logger.logError(error, { context: 'Admin login failed' });
      this.toast.show(i18nService.t('admin.loginError'), 'error');
      return false;
    }
  }

  /**
   * 로그아웃
   */
  logout() {
    this.cookieManager.delete('adminToken');
    this.cookieManager.delete('adminUsername');
    this.toast.show(i18nService.t('admin.logoutSuccess'), 'info');
  }

  /**
   * 로그인 상태 확인
   * @returns {boolean} 로그인 여부
   */
  isLoggedIn() {
    return !!this.cookieManager.get('adminToken');
  }

  /**
   * 로그인 폼 렌더링
   * @param {HTMLElement} container 컨테이너 요소
   */
  render(container) {
    const loginHtml = `
      <div class="admin-login-container">
        <h2>${i18nService.t('admin.login')}</h2>
        <form class="admin-login-form" role="form">
          <div class="form-group">
            <label for="username">${i18nService.t('admin.username')}</label>
            <input type="text" 
                   id="username" 
                   name="username" 
                   class="form-control"
                   required
                   autocomplete="username"
                   aria-required="true">
          </div>
          <div class="form-group">
            <label for="password">${i18nService.t('admin.password')}</label>
            <input type="password" 
                   id="password" 
                   name="password" 
                   class="form-control"
                   required
                   autocomplete="current-password"
                   aria-required="true">
          </div>
          <button type="submit" class="btn-login">
            ${i18nService.t('admin.loginButton')}
          </button>
        </form>
      </div>
    `;

    container.innerHTML = loginHtml;

    // 폼 제출 이벤트
    const form = container.querySelector('.admin-login-form');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const username = form.username.value.trim();
      const password = form.password.value;
      
      const success = await this.login(username, password);
      
      if (success) {
        // 로그인 성공 시 대시보드로 이동
        window.dispatchEvent(new CustomEvent('admin:loggedIn'));
      }
    });
  }
}

export default AdminLoginComponent;
