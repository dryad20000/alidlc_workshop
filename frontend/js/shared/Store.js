/**
 * Store
 * 전역 상태 관리 (간단한 Store 패턴)
 */

class Store {
  constructor() {
    this.state = {
      // 로그인 정보
      auth: {
        isLoggedIn: false,
        sessionId: null,
        tableId: null,
        tableNumber: null,
        jwtToken: null,
      },
      
      // 장바구니
      cart: {
        items: [],
        totalAmount: 0,
      },
      
      // 메뉴
      menu: {
        categories: [],
        selectedCategoryId: null,
        menus: [],
      },
      
      // 주문
      orders: {
        currentOrders: [],
        isPolling: false,
        pollingInterval: CONFIG.POLLING.INITIAL_INTERVAL,
      },
      
      // UI 상태
      ui: {
        isLoading: false,
        loadingMessage: '',
        toastMessage: '',
        toastType: 'info',
      },
    };

    this.listeners = {};
  }

  /**
   * 상태 설정
   * @param {string} key - 상태 키 (예: 'cart.items', 'auth.isLoggedIn')
   * @param {*} value - 설정할 값
   */
  setState(key, value) {
    const keys = key.split('.');
    let current = this.state;

    // 중첩된 객체 탐색
    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) {
        current[keys[i]] = {};
      }
      current = current[keys[i]];
    }

    // 값 설정
    const lastKey = keys[keys.length - 1];
    const oldValue = current[lastKey];
    current[lastKey] = value;

    // 리스너 실행
    this._notifyListeners(key, value, oldValue);
  }

  /**
   * 상태 조회
   * @param {string} key - 상태 키 (예: 'cart.items', 'auth.isLoggedIn')
   * @returns {*} 상태 값
   */
  getState(key) {
    const keys = key.split('.');
    let current = this.state;

    for (const k of keys) {
      if (current === undefined || current === null) {
        return undefined;
      }
      current = current[k];
    }

    return current;
  }

  /**
   * 전체 상태 조회
   * @returns {object} 전체 상태 객체
   */
  getAllState() {
    return JSON.parse(JSON.stringify(this.state));
  }

  /**
   * 상태 변경 리스너 등록
   * @param {string} key - 상태 키
   * @param {function} callback - 콜백 함수 (newValue, oldValue) => void
   */
  subscribe(key, callback) {
    if (!this.listeners[key]) {
      this.listeners[key] = [];
    }
    this.listeners[key].push(callback);
  }

  /**
   * 상태 변경 리스너 해제
   * @param {string} key - 상태 키
   * @param {function} callback - 등록된 콜백 함수
   */
  unsubscribe(key, callback) {
    if (!this.listeners[key]) {
      return;
    }
    this.listeners[key] = this.listeners[key].filter(cb => cb !== callback);
  }

  /**
   * 리스너 알림
   * @private
   */
  _notifyListeners(key, newValue, oldValue) {
    if (!this.listeners[key]) {
      return;
    }

    this.listeners[key].forEach(callback => {
      try {
        callback(newValue, oldValue);
      } catch (error) {
        console.error(`Error in listener for key "${key}":`, error);
      }
    });
  }

  /**
   * 상태 초기화
   * @param {string} key - 초기화할 상태 키 (선택 사항, 없으면 전체 초기화)
   */
  reset(key) {
    if (key) {
      const defaultValue = this._getDefaultValue(key);
      this.setState(key, defaultValue);
    } else {
      // 전체 초기화
      this.state = {
        auth: {
          isLoggedIn: false,
          sessionId: null,
          tableId: null,
          tableNumber: null,
          jwtToken: null,
        },
        cart: {
          items: [],
          totalAmount: 0,
        },
        menu: {
          categories: [],
          selectedCategoryId: null,
          menus: [],
        },
        orders: {
          currentOrders: [],
          isPolling: false,
          pollingInterval: CONFIG.POLLING.INITIAL_INTERVAL,
        },
        ui: {
          isLoading: false,
          loadingMessage: '',
          toastMessage: '',
          toastType: 'info',
        },
      };

      // 모든 리스너에게 알림
      Object.keys(this.listeners).forEach(key => {
        const newValue = this.getState(key);
        this._notifyListeners(key, newValue, undefined);
      });
    }
  }

  /**
   * 기본값 조회
   * @private
   */
  _getDefaultValue(key) {
    const defaults = {
      'auth.isLoggedIn': false,
      'auth.sessionId': null,
      'auth.tableId': null,
      'auth.tableNumber': null,
      'auth.jwtToken': null,
      'cart.items': [],
      'cart.totalAmount': 0,
      'menu.categories': [],
      'menu.selectedCategoryId': null,
      'menu.menus': [],
      'orders.currentOrders': [],
      'orders.isPolling': false,
      'orders.pollingInterval': CONFIG.POLLING.INITIAL_INTERVAL,
      'ui.isLoading': false,
      'ui.loadingMessage': '',
      'ui.toastMessage': '',
      'ui.toastType': 'info',
    };

    return defaults[key];
  }
}

// 싱글톤 인스턴스
const store = new Store();

// ES6 모듈로 내보내기
if (typeof module !== 'undefined' && module.exports) {
  module.exports = store;
}
