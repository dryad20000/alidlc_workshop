/**
 * StorageManager
 * LocalStorage 관리 (에러 처리 포함)
 */

class StorageManager {
  /**
   * LocalStorage에 저장
   * @param {string} key - 저장 키
   * @param {*} value - 저장할 값 (객체는 자동으로 JSON 변환)
   * @returns {boolean} 저장 성공 여부
   */
  save(key, value) {
    try {
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(key, serializedValue);
      return true;
    } catch (error) {
      if (error.name === 'QuotaExceededError') {
        console.error('LocalStorage quota exceeded');
        ToastNotification.show('저장 공간이 부족합니다.', 'error');
      } else {
        console.error('Error saving to LocalStorage:', error);
        ToastNotification.show('데이터 저장 중 오류가 발생했습니다.', 'error');
      }
      return false;
    }
  }

  /**
   * LocalStorage에서 조회
   * @param {string} key - 조회 키
   * @param {*} defaultValue - 기본값 (키가 없을 때 반환)
   * @returns {*} 저장된 값 (없으면 defaultValue)
   */
  restore(key, defaultValue = null) {
    try {
      const serializedValue = localStorage.getItem(key);
      if (serializedValue === null) {
        return defaultValue;
      }
      return JSON.parse(serializedValue);
    } catch (error) {
      console.error('Error restoring from LocalStorage:', error);
      return defaultValue;
    }
  }

  /**
   * LocalStorage에서 삭제
   * @param {string} key - 삭제 키
   * @returns {boolean} 삭제 성공 여부
   */
  clear(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error clearing from LocalStorage:', error);
      return false;
    }
  }

  /**
   * LocalStorage 키 존재 여부 확인
   * @param {string} key - 확인 키
   * @returns {boolean} 존재 여부
   */
  has(key) {
    return localStorage.getItem(key) !== null;
  }

  /**
   * 모든 LocalStorage 데이터 삭제
   * @returns {boolean} 삭제 성공 여부
   */
  clearAll() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing all LocalStorage:', error);
      return false;
    }
  }

  /**
   * LocalStorage 사용 가능 여부 확인
   * @returns {boolean} 사용 가능 여부
   */
  isAvailable() {
    try {
      const testKey = '__storage_test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * LocalStorage 사용량 조회 (근사값)
   * @returns {object} { used: number, total: number, percentage: number }
   */
  getUsage() {
    try {
      let totalSize = 0;
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          totalSize += localStorage[key].length + key.length;
        }
      }

      // 대부분의 브라우저는 5MB ~ 10MB 제한
      const estimatedTotal = 5 * 1024 * 1024; // 5MB (bytes)
      const percentage = (totalSize / estimatedTotal) * 100;

      return {
        used: totalSize,
        total: estimatedTotal,
        percentage: Math.min(percentage, 100),
      };
    } catch (error) {
      console.error('Error getting LocalStorage usage:', error);
      return { used: 0, total: 0, percentage: 0 };
    }
  }
}

// 싱글톤 인스턴스
const storageManager = new StorageManager();

// ES6 모듈로 내보내기
if (typeof module !== 'undefined' && module.exports) {
  module.exports = storageManager;
}
