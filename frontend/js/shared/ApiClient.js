/**
 * ApiClient
 * Backend API 통신 처리
 */

import LoadingSpinner from './LoadingSpinner.js';
import logger from './Logger.js';
import ErrorTracker from './ErrorTracker.js';
import ToastNotification from './ToastNotification.js';
import CookieManager from './CookieManager.js';
import config from '../../config.js';

class ApiClient {
  constructor() {
    this.baseURL = config.API_BASE_URL;
    this.timeout = config.API_TIMEOUT;
    this.authToken = null;
    
    // 싱글톤 인스턴스 생성
    this.loadingSpinner = new LoadingSpinner();
    this.logger = logger; // Logger는 이미 싱글톤 인스턴스
    this.errorTracker = new ErrorTracker();
    this.toast = new ToastNotification();
    this.cookieManager = new CookieManager();
  }

  /**
   * JWT 토큰 설정
   */
  setAuthToken(token) {
    this.authToken = token;
  }

  /**
   * JWT 토큰 조회
   */
  getAuthToken() {
    return this.authToken;
  }

  /**
   * 기본 헤더 생성
   */
  _getHeaders(isFormData = false) {
    const headers = {};
    
    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    }
    
    if (this.authToken) {
      headers['Authorization'] = `Bearer ${this.authToken}`;
    }
    
    return headers;
  }

  /**
   * 타임아웃 처리를 위한 fetch wrapper
   */
  async _fetchWithTimeout(url, options) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return response;
    } catch (error) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error('Request timeout');
      }
      throw error;
    }
  }

  /**
   * 응답 처리
   */
  async _handleResponse(response) {
    const contentType = response.headers.get('content-type');
    const isJson = contentType && contentType.includes('application/json');

    if (!response.ok) {
      let errorData;
      if (isJson) {
        errorData = await response.json();
      } else {
        errorData = { error: { message: response.statusText } };
      }
      
      const error = new Error(errorData.error?.message || 'API request failed');
      error.status = response.status;
      error.data = errorData;
      throw error;
    }

    if (response.status === 204) {
      return null;
    }

    return isJson ? await response.json() : await response.text();
  }

  /**
   * GET 요청
   */
  async get(endpoint, params = {}) {
    const url = new URL(`${this.baseURL}${endpoint}`);
    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== null) {
        url.searchParams.append(key, params[key]);
      }
    });

    try {
      this.loadingSpinner.show('데이터를 불러오는 중...');
      
      const response = await this._fetchWithTimeout(url.toString(), {
        method: 'GET',
        headers: this._getHeaders(),
      });

      const data = await this._handleResponse(response);
      this.loadingSpinner.hide();
      return data;
    } catch (error) {
      this.loadingSpinner.hide();
      await this._handleError(error, endpoint);
      throw error;
    }
  }

  /**
   * POST 요청
   */
  async post(endpoint, data) {
    try {
      this.loadingSpinner.show('처리 중...');
      
      const response = await this._fetchWithTimeout(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers: this._getHeaders(),
        body: JSON.stringify(data),
      });

      const responseData = await this._handleResponse(response);
      this.loadingSpinner.hide();
      return responseData;
    } catch (error) {
      this.loadingSpinner.hide();
      await this._handleError(error, endpoint);
      throw error;
    }
  }

  /**
   * PUT 요청
   */
  async put(endpoint, data) {
    try {
      this.loadingSpinner.show('업데이트 중...');
      
      const response = await this._fetchWithTimeout(`${this.baseURL}${endpoint}`, {
        method: 'PUT',
        headers: this._getHeaders(),
        body: JSON.stringify(data),
      });

      const responseData = await this._handleResponse(response);
      this.loadingSpinner.hide();
      return responseData;
    } catch (error) {
      this.loadingSpinner.hide();
      await this._handleError(error, endpoint);
      throw error;
    }
  }

  /**
   * DELETE 요청
   */
  async delete(endpoint) {
    try {
      this.loadingSpinner.show('삭제 중...');
      
      const response = await this._fetchWithTimeout(`${this.baseURL}${endpoint}`, {
        method: 'DELETE',
        headers: this._getHeaders(),
      });

      const data = await this._handleResponse(response);
      this.loadingSpinner.hide();
      return data;
    } catch (error) {
      this.loadingSpinner.hide();
      await this._handleError(error, endpoint);
      throw error;
    }
  }

  /**
   * 파일 업로드 (multipart/form-data)
   */
  async upload(endpoint, formData) {
    try {
      this.loadingSpinner.show('파일 업로드 중...');
      
      const response = await this._fetchWithTimeout(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers: this._getHeaders(true),
        body: formData,
      });

      const data = await this._handleResponse(response);
      this.loadingSpinner.hide();
      return data;
    } catch (error) {
      this.loadingSpinner.hide();
      await this._handleError(error, endpoint);
      throw error;
    }
  }

  /**
   * 에러 처리
   */
  async _handleError(error, endpoint) {
    // 에러 로깅
    this.logger.logError(error, { endpoint });

    // 에러 카운트 증가
    this.errorTracker.incrementErrorCount(endpoint);

    // 401 Unauthorized - 관리자 자동 로그아웃
    if (error.status === 401 && this.authToken) {
      this.toast.show('세션이 만료되었습니다. 다시 로그인해주세요.', 'error');
      this.cookieManager.delete('adminToken');
      this.authToken = null;
      setTimeout(() => {
        window.location.href = '/admin.html';
      }, 2000);
      return;
    }

    // 에러 메시지 표시
    const errorMessage = error.data?.error?.message || error.message || '요청 처리 중 오류가 발생했습니다.';
    this.toast.show(errorMessage, 'error');

    // 3회 이상 실패 시 관리자 알림
    if (this.errorTracker.getErrorCount(endpoint) >= 3) {
      await this.errorTracker.notifyAdmin(endpoint, error);
    }
  }
}

// ES6 모듈로 내보내기
export default ApiClient;
