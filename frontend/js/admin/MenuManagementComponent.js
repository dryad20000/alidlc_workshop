/**
 * MenuManagementComponent
 * 메뉴 관리
 */

import ApiClient from '../shared/ApiClient.js';
import logger from '../shared/Logger.js';
import ToastNotification from '../shared/ToastNotification.js';
import ConfirmModal from '../shared/ConfirmModal.js';
import FileUploadService from '../shared/FileUploadService.js';
import ValidationHelper from '../utils/ValidationHelper.js';
import XSSDefense from '../utils/XSSDefense.js';
import i18nService from '../utils/i18n/I18nService.js';

class MenuManagementComponent {
  constructor() {
    this.apiClient = new ApiClient();
    this.logger = logger;
    this.toast = new ToastNotification();
    this.confirmModal = new ConfirmModal();
    this.fileUpload = new FileUploadService();
    this.validator = new ValidationHelper();
    this.xss = new XSSDefense();
    
    this.menus = [];
  }

  /**
   * 메뉴 목록 조회
   */
  async loadMenus() {
    try {
      const response = await this.apiClient.get('/admin/menus');
      
      if (response.success) {
        this.menus = response.data;
        return this.menus;
      }
      
      throw new Error('Failed to load menus');
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to load menus' });
      this.toast.show(i18nService.t('admin.menuLoadFailed'), 'error');
      return [];
    }
  }

  /**
   * 메뉴 생성
   */
  async createMenu(menuData) {
    try {
      const response = await this.apiClient.post('/admin/menus', menuData);

      if (response.success) {
        this.toast.show(i18nService.t('admin.menuCreated'), 'success');
        await this.loadMenus();
        this.render(document.querySelector('.main-content'));
        return true;
      }

      throw new Error('Failed to create menu');
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to create menu' });
      this.toast.show(i18nService.t('admin.menuCreateFailed'), 'error');
      return false;
    }
  }

  /**
   * 메뉴 수정
   */
  async updateMenu(menuId, menuData) {
    try {
      const response = await this.apiClient.put(`/api/admin/menus/${menuId}`, menuData);

      if (response.success) {
        this.toast.show(i18nService.t('admin.menuUpdated'), 'success');
        await this.loadMenus();
        this.render(document.querySelector('.main-content'));
        return true;
      }

      throw new Error('Failed to update menu');
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to update menu' });
      this.toast.show(i18nService.t('admin.menuUpdateFailed'), 'error');
      return false;
    }
  }
}

export default MenuManagementComponent;
