/**
 * MenuManagementComponent
 * 메뉴 관리
 */

import ApiClient from '../shared/ApiClient.js';
import Logger from '../shared/Logger.js';
import ToastNotification from '../shared/ToastNotification.js';
import ConfirmModal from '../shared/ConfirmModal.js';
import FileUploadService from '../shared/FileUploadService.js';
import ValidationHelper from '../utils/ValidationHelper.js';
import XSSDefense from '../utils/XSSDefense.js';
import { i18n } from '../utils/i18n/I18nService.js';

class MenuManagementComponent {
  constructor() {
    this.apiClient = new ApiClient();
    this.logger = new Logger();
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
      const response = await this.apiClient.get('/api/admin/menus');
      
      if (response.success) {
        this.menus = response.data;
        return this.menus;
      }
      
      throw new Error('Failed to load menus');
    } catch (error) {
      this.logger.error('Failed to load menus', error);
      this.toast.show(i18n.t('admin.menuLoadFailed'), 'error');
      return [];
    }
  }

  /**
   * 메뉴 생성
   */
  async createMenu(menuData) {
    try {
      const response = await this.apiClient.post('/api/admin/menus', menuData);

      if (response.success) {
        this.toast.show(i18n.t('admin.menuCreated'), 'success');
        await this.loadMenus();
        this.render(document.querySelector('.main-content'));
        return true;
      }

      throw new Error('Failed to create menu');
    } catch (error) {
      this.logger.error('Failed to create menu', error);
      this.toast.show(i18n.t('admin.menuCreateFailed'), 'error');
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
        this.toast.show(i18n.t('admin.menuUpdated'), 'success');
        await this.loadMenus();
        this.render(document.querySelector('.main-content'));
        return true;
      }

      throw new Error('Failed to update menu');
    } catch (error) {
      this.logger.error('Failed to update menu', error);
      this.toast.show(i18n.t('admin.menuUpdateFailed'), 'error');
      return false;
    }
  }
}

export default MenuManagementComponent;
