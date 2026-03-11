/**
 * FileUploadService
 * 파일 업로드 처리 (검증 포함)
 */

import config from '../../config.js';

class FileUploadService {
  /**
   * 파일 업로드
   * @param {File} file - 업로드할 파일
   * @param {string} url - 업로드 URL
   * @param {object} additionalData - 추가 데이터
   * @returns {Promise<object>} 업로드 결과
   */
  async upload(file, url, additionalData = {}) {
    // 파일 검증
    const validation = this.validateFile(file);
    if (!validation.isValid) {
      throw new Error(validation.error);
    }

    // FormData 생성
    const formData = this.createFormData(file, additionalData);

    // API 호출
    return await apiClient.upload(url, formData);
  }

  /**
   * 파일 검증
   * @param {File} file - 검증할 파일
   * @returns {object} { isValid: boolean, error: string }
   */
  validateFile(file) {
    if (!file) {
      return { isValid: false, error: '파일이 선택되지 않았습니다.' };
    }

    // 파일 형식 검증
    if (!config.FILE_UPLOAD.ALLOWED_TYPES.includes(file.type)) {
      return {
        isValid: false,
        error: `지원하지 않는 파일 형식입니다. (${config.FILE_UPLOAD.ALLOWED_EXTENSIONS.join(', ')})`,
      };
    }

    // 파일 크기 검증
    if (file.size > config.FILE_UPLOAD.MAX_SIZE) {
      const maxSizeMB = config.FILE_UPLOAD.MAX_SIZE / (1024 * 1024);
      return {
        isValid: false,
        error: `파일 크기가 너무 큽니다. (최대 ${maxSizeMB}MB)`,
      };
    }

    return { isValid: true };
  }

  /**
   * FormData 생성
   * @param {File} file - 파일
   * @param {object} additionalData - 추가 데이터
   * @returns {FormData} FormData 객체
   */
  createFormData(file, additionalData = {}) {
    const formData = new FormData();
    formData.append('file', file);

    // 추가 데이터 추가
    Object.keys(additionalData).forEach(key => {
      formData.append(key, additionalData[key]);
    });

    return formData;
  }

  /**
   * 파일 미리보기 URL 생성
   * @param {File} file - 파일
   * @returns {string} 미리보기 URL
   */
  createPreviewUrl(file) {
    if (!file || !file.type.startsWith('image/')) {
      return null;
    }

    return URL.createObjectURL(file);
  }

  /**
   * 미리보기 URL 해제
   * @param {string} url - 미리보기 URL
   */
  revokePreviewUrl(url) {
    if (url) {
      URL.revokeObjectURL(url);
    }
  }

  /**
   * 파일 크기 포맷팅
   * @param {number} bytes - 바이트 크기
   * @returns {string} 포맷된 크기 (예: "2.5 MB")
   */
  formatFileSize(bytes) {
    if (bytes === 0) {
      return '0 Bytes';
    }

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  }
}

// 싱글톤 인스턴스
const fileUploadService = new FileUploadService();

// ES6 모듈로 내보내기
if (typeof module !== 'undefined' && module.exports) {
  module.exports = fileUploadService;
}
