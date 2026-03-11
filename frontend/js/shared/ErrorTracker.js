/**
 * ErrorTracker
 * API endpoint별 에러 발생 횟수 추적
 */

class ErrorTracker {
  constructor() {
    this.errorCounts = new Map();
    this.notifiedEndpoints = new Set();
  }

  /**
   * 에러 카운트 증가
   * @param {string} endpoint - API endpoint
   */
  incrementErrorCount(endpoint) {
    const currentCount = this.errorCounts.get(endpoint) || 0;
    this.errorCounts.set(endpoint, currentCount + 1);
  }

  /**
   * 에러 카운트 조회
   * @param {string} endpoint - API endpoint
   * @returns {number} 에러 카운트
   */
  getErrorCount(endpoint) {
    return this.errorCounts.get(endpoint) || 0;
  }

  /**
   * 에러 카운트 리셋
   * @param {string} endpoint - API endpoint
   */
  resetErrorCount(endpoint) {
    this.errorCounts.delete(endpoint);
    this.notifiedEndpoints.delete(endpoint);
  }

  /**
   * 모든 에러 카운트 리셋
   */
  resetAll() {
    this.errorCounts.clear();
    this.notifiedEndpoints.clear();
  }

  /**
   * 관리자 알림 전송
   * @param {string} endpoint - API endpoint
   * @param {Error} error - 에러 객체
   */
  async notifyAdmin(endpoint, error) {
    // 이미 알림을 보낸 endpoint는 중복 알림 방지
    if (this.notifiedEndpoints.has(endpoint)) {
      return;
    }

    try {
      const notification = {
        type: 'API_ERROR',
        message: `API 요청이 ${CONFIG.RETRY.NOTIFY_ADMIN_THRESHOLD}회 이상 실패했습니다.`,
        endpoint,
        errorMessage: error.message,
        errorCount: this.getErrorCount(endpoint),
        timestamp: new Date().toISOString(),
      };

      // Backend로 알림 전송
      await fetch(`${CONFIG.API_BASE_URL}/admin/notifications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(notification),
      });

      this.notifiedEndpoints.add(endpoint);
    } catch (notifyError) {
      console.error('Failed to notify admin:', notifyError);
    }
  }

  /**
   * 에러 통계 조회
   * @returns {object} 에러 통계
   */
  getStatistics() {
    const stats = {
      totalEndpoints: this.errorCounts.size,
      totalErrors: 0,
      endpointStats: [],
    };

    this.errorCounts.forEach((count, endpoint) => {
      stats.totalErrors += count;
      stats.endpointStats.push({
        endpoint,
        errorCount: count,
        notified: this.notifiedEndpoints.has(endpoint),
      });
    });

    // 에러 카운트 내림차순 정렬
    stats.endpointStats.sort((a, b) => b.errorCount - a.errorCount);

    return stats;
  }
}

// 싱글톤 인스턴스
const errorTracker = new ErrorTracker();

// ES6 모듈로 내보내기
if (typeof module !== 'undefined' && module.exports) {
  module.exports = errorTracker;
}
