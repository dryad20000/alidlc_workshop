/**
 * CookieManager
 * Cookie 관리 (보안 속성 자동 설정)
 */

class CookieManager {
  /**
   * Cookie 저장
   * @param {string} name - Cookie 이름
   * @param {string} value - Cookie 값
   * @param {object} options - Cookie 옵션
   */
  set(name, value, options = {}) {
    const defaults = {
      path: '/',
      sameSite: 'Strict',
      secure: window.location.protocol === 'https:',
    };

    const cookieOptions = { ...defaults, ...options };
    let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

    // Path
    if (cookieOptions.path) {
      cookieString += `; path=${cookieOptions.path}`;
    }

    // Expires (Date 객체 또는 밀리초)
    if (cookieOptions.expires) {
      let expiresDate;
      if (cookieOptions.expires instanceof Date) {
        expiresDate = cookieOptions.expires;
      } else if (typeof cookieOptions.expires === 'number') {
        expiresDate = new Date(Date.now() + cookieOptions.expires);
      }
      if (expiresDate) {
        cookieString += `; expires=${expiresDate.toUTCString()}`;
      }
    }

    // Max-Age (초 단위)
    if (cookieOptions.maxAge) {
      cookieString += `; max-age=${cookieOptions.maxAge}`;
    }

    // SameSite
    if (cookieOptions.sameSite) {
      cookieString += `; samesite=${cookieOptions.sameSite}`;
    }

    // Secure
    if (cookieOptions.secure) {
      cookieString += '; secure';
    }

    // HttpOnly (JavaScript에서는 설정 불가, 서버에서만 가능)
    // 여기서는 주석으로만 표시
    if (cookieOptions.httpOnly) {
      console.warn('HttpOnly flag can only be set by the server');
    }

    document.cookie = cookieString;
  }

  /**
   * Cookie 조회
   * @param {string} name - Cookie 이름
   * @returns {string|null} Cookie 값 (없으면 null)
   */
  get(name) {
    const nameEQ = encodeURIComponent(name) + '=';
    const cookies = document.cookie.split(';');

    for (let cookie of cookies) {
      cookie = cookie.trim();
      if (cookie.indexOf(nameEQ) === 0) {
        return decodeURIComponent(cookie.substring(nameEQ.length));
      }
    }

    return null;
  }

  /**
   * Cookie 삭제
   * @param {string} name - Cookie 이름
   * @param {object} options - Cookie 옵션 (path 등)
   */
  delete(name, options = {}) {
    this.set(name, '', {
      ...options,
      expires: new Date(0),
      maxAge: -1,
    });
  }

  /**
   * 모든 Cookie 조회
   * @returns {object} Cookie 객체 { name: value, ... }
   */
  getAll() {
    const cookies = {};
    const cookieArray = document.cookie.split(';');

    for (let cookie of cookieArray) {
      cookie = cookie.trim();
      const [name, value] = cookie.split('=');
      if (name && value) {
        cookies[decodeURIComponent(name)] = decodeURIComponent(value);
      }
    }

    return cookies;
  }

  /**
   * Cookie 존재 여부 확인
   * @param {string} name - Cookie 이름
   * @returns {boolean} 존재 여부
   */
  has(name) {
    return this.get(name) !== null;
  }

  /**
   * 모든 Cookie 삭제
   */
  clear() {
    const cookies = this.getAll();
    Object.keys(cookies).forEach(name => {
      this.delete(name);
    });
  }
}

// 싱글톤 인스턴스
const cookieManager = new CookieManager();

// ES6 모듈로 내보내기
if (typeof module !== 'undefined' && module.exports) {
  module.exports = cookieManager;
}
