/**
 * TableManagementComponent
 * 테이블 관리
 */

import ApiClient from '../shared/ApiClient.js';
import logger from '../shared/Logger.js';
import ToastNotification from '../shared/ToastNotification.js';
import ConfirmModal from '../shared/ConfirmModal.js';
import XSSDefense from '../utils/XSSDefense.js';
import i18nService from '../utils/i18n/I18nService.js';

class TableManagementComponent {
  constructor() {
    this.apiClient = new ApiClient();
    this.logger = logger;
    this.toast = new ToastNotification();
    this.confirmModal = new ConfirmModal();
    this.xss = new XSSDefense();
    
    this.tables = [];
  }

  /**
   * 테이블 목록 조회
   * @returns {Promise<Array>} 테이블 목록
   */
  async loadTables() {
    try {
      const response = await this.apiClient.get('/admin/tables');
      
      if (response.success) {
        this.tables = response.data;
        return this.tables;
      }
      
      throw new Error('Failed to load tables');
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to load tables' });
      this.toast.show(i18nService.t('admin.tableLoadFailed'), 'error');
      return [];
    }
  }

  /**
   * 주문 삭제
   * @param {string} orderId 주문 ID
   */
  async deleteOrder(orderId) {
    try {
      const confirmed = await this.confirmModal.show(
        i18nService.t('admin.confirmDeleteOrder'),
        i18nService.t('admin.confirmDeleteOrderMessage')
      );

      if (!confirmed) return false;

      const response = await this.apiClient.delete(`/api/admin/orders/${orderId}`);

      if (response.success) {
        this.toast.show(i18nService.t('admin.orderDeleted'), 'success');
        await this.loadTables();
        this.render(document.querySelector('.main-content'));
        return true;
      }

      throw new Error('Failed to delete order');
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to delete order' });
      this.toast.show(i18nService.t('admin.orderDeleteFailed'), 'error');
      return false;
    }
  }

  /**
   * 테이블 세션 종료
   * @param {string} tableNumber 테이블 번호
   */
  async endTableSession(tableNumber) {
    try {
      const confirmed = await this.confirmModal.show(
        i18nService.t('admin.confirmEndSession'),
        i18nService.t('admin.confirmEndSessionMessage', { table: tableNumber })
      );

      if (!confirmed) return false;

      const response = await this.apiClient.post(`/api/admin/tables/${tableNumber}/end-session`);

      if (response.success) {
        this.toast.show(i18nService.t('admin.sessionEnded'), 'success');
        await this.loadTables();
        this.render(document.querySelector('.main-content'));
        return true;
      }

      throw new Error('Failed to end session');
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to end session' });
      this.toast.show(i18nService.t('admin.sessionEndFailed'), 'error');
      return false;
    }
  }

  /**
   * 과거 주문 내역 조회
   * @param {string} tableNumber 테이블 번호
   * @param {string} startDate 시작 날짜
   * @param {string} endDate 종료 날짜
   */
  async loadOrderHistory(tableNumber, startDate, endDate) {
    try {
      const response = await this.apiClient.get('/admin/orders/history', {
        params: {
          tableNumber,
          startDate,
          endDate
        }
      });

      if (response.success) {
        return response.data;
      }

      throw new Error('Failed to load order history');
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to load order history' });
      this.toast.show(i18nService.t('admin.historyLoadFailed'), 'error');
      return [];
    }
  }

  /**
   * 과거 주문 내역 모달 표시
   * @param {string} tableNumber 테이블 번호
   */
  async showOrderHistory(tableNumber) {
    // 기본값: 최근 30일
    const endDate = new Date().toISOString().split('T')[0];
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    const history = await this.loadOrderHistory(tableNumber, startDate, endDate);
    
    // 모달 구현
    const modalHtml = `
      <div class="order-history-modal">
        <h3>${i18nService.t('admin.orderHistory')} - ${i18nService.t('admin.table')} ${tableNumber}</h3>
        <div class="date-filter">
          <label>
            ${i18nService.t('admin.startDate')}:
            <input type="date" class="filter-start-date" value="${startDate}">
          </label>
          <label>
            ${i18nService.t('admin.endDate')}:
            <input type="date" class="filter-end-date" value="${endDate}">
          </label>
          <button class="btn-filter">${i18nService.t('admin.filter')}</button>
        </div>
        <ul class="history-list">
          ${history.map(order => `
            <li class="history-item">
              <div class="order-header">
                <span class="order-number">#${this.xss.escape(order.orderNumber)}</span>
                <span class="order-date">${new Date(order.createdAt).toLocaleString()}</span>
              </div>
              <div class="order-details">
                <ul class="order-items">
                  ${order.items.map(item => `
                    <li>${this.xss.escape(item.menuName)} x ${item.quantity}</li>
                  `).join('')}
                </ul>
                <p class="order-total">
                  ${i18nService.t('order.total')}: ${order.totalAmount.toLocaleString()}${i18nService.t('common.currency')}
                </p>
              </div>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
    
    // 모달 표시 로직 (ConfirmModal 확장 필요)
    this.logger.info('Order history modal', { tableNumber, history });
  }

  /**
   * 테이블 관리 화면 렌더링
   * @param {HTMLElement} container 컨테이너 요소
   */
  async render(container) {
    const tables = await this.loadTables();

    const tableHtml = `
      <div class="table-management-container">
        <h2>${i18nService.t('admin.tableManagement')}</h2>
        <div class="table-list" role="list">
          ${tables.map(table => `
            <div class="table-item" role="listitem" data-table="${table.tableNumber}">
              <h3>${i18nService.t('admin.table')} ${table.tableNumber}</h3>
              <div class="table-info">
                <p class="table-status ${table.isActive ? 'active' : 'inactive'}">
                  ${table.isActive ? i18nService.t('admin.active') : i18nService.t('admin.inactive')}
                </p>
                ${table.currentOrders && table.currentOrders.length > 0 ? `
                  <ul class="current-orders">
                    ${table.currentOrders.map(order => `
                      <li>
                        #${this.xss.escape(order.orderNumber)} - 
                        ${i18nService.t(`order.status.${order.status.toLowerCase()}`)}
                        <button class="btn-delete-order" data-order-id="${order.orderId}">
                          ${i18nService.t('admin.delete')}
                        </button>
                      </li>
                    `).join('')}
                  </ul>
                ` : ''}
              </div>
              <div class="table-actions">
                ${table.isActive ? `
                  <button class="btn-end-session" data-table="${table.tableNumber}">
                    ${i18nService.t('admin.endSession')}
                  </button>
                ` : ''}
                <button class="btn-view-history" data-table="${table.tableNumber}">
                  ${i18nService.t('admin.viewHistory')}
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    container.innerHTML = tableHtml;

    // 이벤트 리스너 등록
    this.attachEventListeners(container);
  }

  /**
   * 이벤트 리스너 등록
   * @param {HTMLElement} container 컨테이너 요소
   */
  attachEventListeners(container) {
    // 주문 삭제
    container.querySelectorAll('.btn-delete-order').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const orderId = e.target.dataset.orderId;
        await this.deleteOrder(orderId);
      });
    });

    // 세션 종료
    container.querySelectorAll('.btn-end-session').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const tableNumber = e.target.dataset.table;
        await this.endTableSession(tableNumber);
      });
    });

    // 과거 내역 보기
    container.querySelectorAll('.btn-view-history').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const tableNumber = e.target.dataset.table;
        await this.showOrderHistory(tableNumber);
      });
    });
  }
}

export default TableManagementComponent;
