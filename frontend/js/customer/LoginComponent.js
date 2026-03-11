/**
 * LoginComponent
 * 테이블 자동 로그인 및 세션 관리
 */

import CookieManager from '../shared/CookieManager.js';
import ApiClient from '../shared/ApiClient.js';
import Logger from '../shared/Logger.js';
import ToastNotification from '../shared/ToastNotification.js';
import { i18n } from '../utils/i18n/I18nService.js';

class LoginComponent {
  constructor() {
    this.cookieManager = new CookieManager();
    this.apiClient = new ApiClient();
    this.logger = new Logger();
    this.toast = new ToastNotification();
  }

  /**
   * 자동 로그인 시도
   * @returns {Promise<Object|null>} 로그인 성공 시 세션 정보, 실패 시 null
   */
  async autoLogin() {
    try {
      // Cookie에서 테이블 정보 읽기
      const tableNumber = this.cookieManager.get('tableNumber');
      const sessionId = this.cookieManager.get('sessionId');

      if (!tableNumber) {
        // 초기 설정 필요
        return null;
      }

      // 자동 로그인 API 호출
      const response = await this.apiClient.post('/api/customer/auto-login', {
        tableNumber,
        sessionId
      });

      if (response.success) {
        // 세션 정보 Cookie 저장
        this.cookieManager.set('sessionId', response.data.sessionId, 16); // 16시간
        this.cookieManager.set('tableNumber', response.data.tableNumber, 16);
        
        this.toast.show(i18n.t('login.autoLoginSuccess'), 'success');
        return response.data;
      }

      return null;
    } catch (error) {
      this.logger.error('Auto login failed', error);
      
      // 자동 로그인 실패 시 관리자에게 알림
      await this.notifyAdminLoginFailure(tableNumber);
      
      // 사용자에게 메시지 표시
      this.toast.show(i18n.t('login.autoLoginFailed'), 'error');
      
      return null;
    }
  }

  /**
   * 관리자에게 로그인 실패 알림
   * @param {string} tableNumber 테이블 번호
   */
  async notifyAdminLoginFailure(tableNumber) {
    try {
      await this.apiClient.post('/api/admin/notifications', {
        type: 'LOGIN_FAILURE',
        tableNumber,
        message: `Table ${tableNumber} auto-login failed`
      });
    } catch (error) {
      this.logger.error('Failed to notify admin', error);
    }
  }

  /**
   * 초기 설정 화면 표시
   * @param {HTMLElement} container 컨테이너 요소
   */
  renderInitialSetup(container) {
    container.innerHTML = `
      <div class="initial-setup">
        <h2>${i18n.t('login.initialSetup')}</h2>
        <p>${i18n.t('login.contactAdmin')}</p>
        <div class="setup-instructions">
          <p>${i18n.t('login.setupInstructions')}</p>
        </div>
      </div>
    `;
  }

  /**
   * 로그아웃
   */
  logout() {
    this.cookieManager.delete('sessionId');
    this.cookieManager.delete('tableNumber');
    this.toast.show(i18n.t('login.logoutSuccess'), 'info');
  }
}

export default LoginComponent;
