/**
 * Frontend Configuration
 * 환경 설정 및 상수 정의
 */

const CONFIG = {
  // API Base URL
  API_BASE_URL: window.location.hostname === 'localhost' 
    ? 'http://localhost:8080/api'
    : '/api',

  // Polling 설정
  POLLING: {
    INITIAL_INTERVAL: 3000,      // 초기 간격 (3초)
    MIN_INTERVAL: 2000,          // 최소 간격 (2초)
    MAX_INTERVAL: 5000,          // 최대 간격 (5초)
  },

  // API 타임아웃 설정
  API_TIMEOUT: 10000,            // 10초

  // 파일 업로드 제한
  FILE_UPLOAD: {
    MAX_SIZE: 5 * 1024 * 1024,   // 5MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif'],
    ALLOWED_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.gif'],
  },

  // 재시도 설정
  RETRY: {
    MAX_ATTEMPTS: 3,             // 최대 재시도 횟수
    NOTIFY_ADMIN_THRESHOLD: 3,   // 관리자 알림 임계값
  },

  // 세션 설정
  SESSION: {
    ADMIN_TOKEN_EXPIRY: 16 * 60 * 60 * 1000,  // 16시간 (밀리초)
  },

  // UI 설정
  UI: {
    TOAST_DURATION: 3000,        // 토스트 표시 시간 (3초)
    ORDER_SUCCESS_DURATION: 3000, // 주문 완료 메시지 표시 시간 (3초)
    MIN_TOUCH_TARGET: 44,        // 최소 터치 영역 (44px)
  },

  // 로컬 스토리지 키
  STORAGE_KEYS: {
    CART: 'cart',
    APP_STATE: 'appState',
    THEME: 'theme',
    LANGUAGE: 'language',
  },

  // 쿠키 이름
  COOKIE_NAMES: {
    STORE_ID: 'storeId',
    TABLE_NUMBER: 'tableNumber',
    PASSWORD: 'password',
    SESSION_ID: 'sessionId',
    JWT_TOKEN: 'jwtToken',
  },

  // 기본 언어
  DEFAULT_LANGUAGE: 'ko',

  // 기본 테마
  DEFAULT_THEME: 'light',
};

// ES6 모듈로 내보내기
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
