/**
 * Logger
 * 클라이언트 에러 로깅 (Backend 전송 포함)
 */

import CookieManager from './CookieManager.js';
import config from '../../config.js';

class Logger {
  constructor() {
    this.logQueue = [];
    this.isProcessing = false;
    this.maxQueueSize = 50;
    this.cookieManager = new CookieManager();
  }

  /**
   * 에러 로깅
   * @param {Error} error - 에러 객체
   * @param {object} context - 추가 컨텍스트 정보
   */
  logError(error, context = {}) {
    const logEntry = this._createLogEntry('error', error, context);
    this._addToQueue(logEntry);
    this._processQueue();
  }

  /**
   * 정보 로깅
   * @param {string} message - 로그 메시지
   * @param {object} context - 추가 컨텍스트 정보
   */
  logInfo(message, context = {}) {
    const logEntry = this._createLogEntry('info', message, context);
    this._addToQueue(logEntry);
    this._processQueue();
  }

  /**
   * 경고 로깅
   * @param {string} message - 로그 메시지
   * @param {object} context - 추가 컨텍스트 정보
   */
  logWarn(message, context = {}) {
    const logEntry = this._createLogEntry('warn', message, context);
    this._addToQueue(logEntry);
    this._processQueue();
  }

  /**
   * 로그 엔트리 생성
   * @private
   */
  _createLogEntry(level, errorOrMessage, context) {
    const entry = {
      level,
      timestamp: new Date().toISOString(),
      url: window.location.href,
      userAgent: navigator.userAgent,
      context: this._sanitizeContext(context),
    };

    if (errorOrMessage instanceof Error) {
      entry.errorType = errorOrMessage.name;
      entry.errorMessage = errorOrMessage.message;
      entry.errorStack = errorOrMessage.stack;
    } else {
      entry.message = errorOrMessage;
    }

    // 세션 정보 추가 (있는 경우)
    const sessionId = this.cookieManager.get('sessionId');
    const tableNumber = this.cookieManager.get('tableNumber');

    if (sessionId) {
      entry.sessionId = this._maskSensitiveInfo(sessionId);
    }
    if (tableNumber) {
      entry.tableNumber = tableNumber;
    }

    return entry;
  }

  /**
   * 민감 정보 마스킹
   * @private
   */
  _maskSensitiveInfo(value) {
    if (!value) return value;
    const str = String(value);
    if (str.length <= 8) return '****';
    return str.substring(0, 4) + '****' + str.substring(str.length - 4);
  }

  /**
   * 컨텍스트 정보 정제 (민감 정보 마스킹)
   * @private
   */
  _sanitizeContext(context) {
    const sanitized = { ...context };

    // 민감 정보 키 목록
    const sensitiveKeys = [
      'password',
      'token',
      'jwtToken',
      'sessionId',
      'tableId',
      'storeId',
      'authorization',
    ];

    sensitiveKeys.forEach(key => {
      if (sanitized[key]) {
        sanitized[key] = this._maskSensitiveInfo(sanitized[key]);
      }
    });

    return sanitized;
  }

  /**
   * 큐에 로그 추가
   * @private
   */
  _addToQueue(logEntry) {
    this.logQueue.push(logEntry);

    // 큐 크기 제한
    if (this.logQueue.length > this.maxQueueSize) {
      this.logQueue.shift();
    }

    // 콘솔 출력
    this._logToConsole(logEntry);
  }

  /**
   * 콘솔 출력
   * @private
   */
  _logToConsole(logEntry) {
    const { level, errorMessage, message, timestamp } = logEntry;
    const logMessage = errorMessage || message;

    switch (level) {
      case 'error':
        console.error(`[${timestamp}] ERROR:`, logMessage, logEntry);
        break;
      case 'warn':
        console.warn(`[${timestamp}] WARN:`, logMessage, logEntry);
        break;
      case 'info':
        console.log(`[${timestamp}] INFO:`, logMessage, logEntry);
        break;
      default:
        console.log(`[${timestamp}] ${level.toUpperCase()}:`, logMessage, logEntry);
    }
  }

  /**
   * 큐 처리 (Backend 전송)
   * @private
   */
  async _processQueue() {
    if (this.isProcessing || this.logQueue.length === 0) {
      return;
    }

    this.isProcessing = true;

    try {
      // 큐에서 로그 추출 (최대 10개)
      const logsToSend = this.logQueue.splice(0, 10);

      // Backend로 전송 (에러 로그만)
      const errorLogs = logsToSend.filter(log => log.level === 'error');

      if (errorLogs.length > 0) {
        await this._sendToBackend(errorLogs);
      }
    } catch (error) {
      console.error('Failed to send logs to backend:', error);
      // 전송 실패 시 로그를 다시 큐에 추가하지 않음 (무한 루프 방지)
    } finally {
      this.isProcessing = false;

      // 큐에 남은 로그가 있으면 재처리
      if (this.logQueue.length > 0) {
        setTimeout(() => this._processQueue(), 1000);
      }
    }
  }

  /**
   * Backend로 로그 전송
   * @private
   */
  async _sendToBackend(logs) {
    try {
      // LoadingSpinner를 표시하지 않음 (백그라운드 작업)
      const response = await fetch(`${config.API_BASE_URL}/logs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ logs }),
      });

      if (!response.ok) {
        // 404나 다른 오류는 조용히 무시 (로그 엔드포인트가 구현되지 않을 수 있음)
        return;
      }
    } catch (error) {
      // 전송 실패는 조용히 무시 (콘솔에도 출력하지 않음)
      // 로그 전송 실패로 인한 무한 루프 방지
    }
  }

  /**
   * 큐 비우기
   */
  clearQueue() {
    this.logQueue = [];
  }

  /**
   * 큐 조회
   * @returns {array} 로그 큐
   */
  getQueue() {
    return [...this.logQueue];
  }
}

// 싱글톤 인스턴스
const logger = new Logger();

// 전역 에러 핸들러 등록
window.addEventListener('error', (event) => {
  logger.logError(event.error || new Error(event.message), {
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
  });
});

// Promise rejection 핸들러 등록
window.addEventListener('unhandledrejection', (event) => {
  logger.logError(event.reason || new Error('Unhandled Promise Rejection'), {
    promise: 'unhandled',
  });
});

// ES6 모듈로 내보내기
export default logger;
