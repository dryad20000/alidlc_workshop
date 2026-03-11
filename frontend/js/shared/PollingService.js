/**
 * PollingService
 * 주문 상태 실시간 업데이트 (동적 Polling)
 */

class PollingService {
  constructor() {
    this.intervalId = null;
    this.isRunning = false;
    this.currentInterval = CONFIG.POLLING.INITIAL_INTERVAL;
    this.callback = null;
    this.lastData = null;
  }

  /**
   * Polling 시작
   * @param {function} callback - 데이터 조회 콜백 함수 (async)
   * @param {number} initialInterval - 초기 간격 (밀리초)
   */
  start(callback, initialInterval = CONFIG.POLLING.INITIAL_INTERVAL) {
    if (this.isRunning) {
      console.warn('PollingService is already running');
      return;
    }

    this.callback = callback;
    this.currentInterval = initialInterval;
    this.isRunning = true;

    // 즉시 첫 번째 호출
    this._poll();

    // 주기적 호출 시작
    this._scheduleNext();
  }

  /**
   * Polling 중지
   */
  stop() {
    if (!this.isRunning) {
      return;
    }

    if (this.intervalId) {
      clearTimeout(this.intervalId);
      this.intervalId = null;
    }

    this.isRunning = false;
    this.callback = null;
    this.lastData = null;
  }

  /**
   * Polling 간격 변경
   * @param {number} newInterval - 새로운 간격 (밀리초)
   */
  updateInterval(newInterval) {
    if (newInterval < CONFIG.POLLING.MIN_INTERVAL) {
      newInterval = CONFIG.POLLING.MIN_INTERVAL;
    } else if (newInterval > CONFIG.POLLING.MAX_INTERVAL) {
      newInterval = CONFIG.POLLING.MAX_INTERVAL;
    }

    this.currentInterval = newInterval;

    // 실행 중이면 재스케줄링
    if (this.isRunning && this.intervalId) {
      clearTimeout(this.intervalId);
      this._scheduleNext();
    }
  }

  /**
   * 현재 Polling 간격 조회
   * @returns {number} 현재 간격 (밀리초)
   */
  getCurrentInterval() {
    return this.currentInterval;
  }

  /**
   * Polling 실행 여부 확인
   * @returns {boolean} 실행 여부
   */
  isPolling() {
    return this.isRunning;
  }

  /**
   * 데이터 변경 감지
   * @param {*} oldData - 이전 데이터
   * @param {*} newData - 새로운 데이터
   * @returns {object} { hasChanges: boolean, newItems: array, changedItems: array }
   */
  detectChanges(oldData, newData) {
    if (!oldData || !Array.isArray(oldData)) {
      return {
        hasChanges: true,
        newItems: newData || [],
        changedItems: [],
      };
    }

    if (!newData || !Array.isArray(newData)) {
      return {
        hasChanges: false,
        newItems: [],
        changedItems: [],
      };
    }

    // ID 기반 변경 감지 (orderId 또는 id 속성 사용)
    const oldIds = new Set(oldData.map(item => item.orderId || item.id));
    const newItems = newData.filter(item => !oldIds.has(item.orderId || item.id));

    // 상태 변경 감지
    const changedItems = [];
    const oldDataMap = new Map(oldData.map(item => [item.orderId || item.id, item]));

    newData.forEach(newItem => {
      const itemId = newItem.orderId || newItem.id;
      const oldItem = oldDataMap.get(itemId);

      if (oldItem && this._hasStatusChanged(oldItem, newItem)) {
        changedItems.push(newItem);
      }
    });

    return {
      hasChanges: newItems.length > 0 || changedItems.length > 0,
      newItems,
      changedItems,
    };
  }

  /**
   * Polling 실행
   * @private
   */
  async _poll() {
    if (!this.isRunning || !this.callback) {
      return;
    }

    try {
      const newData = await this.callback();

      // 변경 감지
      const changes = this.detectChanges(this.lastData, newData);

      // 신규 항목이 있으면 간격 단축
      if (changes.newItems.length > 0) {
        this.updateInterval(CONFIG.POLLING.MIN_INTERVAL);
      } else {
        // 신규 항목이 없으면 간격 연장
        this.updateInterval(CONFIG.POLLING.MAX_INTERVAL);
      }

      this.lastData = newData;
    } catch (error) {
      // Polling 에러는 무시하고 계속 진행
      console.warn('Polling error (continuing):', error);
      // 에러 발생 시 간격 연장
      this.updateInterval(CONFIG.POLLING.MAX_INTERVAL);
    }
  }

  /**
   * 다음 Polling 스케줄링
   * @private
   */
  _scheduleNext() {
    if (!this.isRunning) {
      return;
    }

    this.intervalId = setTimeout(() => {
      this._poll();
      this._scheduleNext();
    }, this.currentInterval);
  }

  /**
   * 상태 변경 확인
   * @private
   */
  _hasStatusChanged(oldItem, newItem) {
    // orderStatus 또는 status 속성 비교
    const oldStatus = oldItem.orderStatus || oldItem.status;
    const newStatus = newItem.orderStatus || newItem.status;

    return oldStatus !== newStatus;
  }
}

// 싱글톤 인스턴스
const pollingService = new PollingService();

// ES6 모듈로 내보내기
if (typeof module !== 'undefined' && module.exports) {
  module.exports = pollingService;
}
