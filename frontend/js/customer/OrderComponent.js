/**
 * OrderComponent
 * 주문 생성 및 주문 내역 조회
 */

import ApiClient from '../shared/ApiClient.js';
import PollingService from '../shared/PollingService.js';
import logger from '../shared/Logger.js';
import Store from '../shared/Store.js';
import ToastNotification from '../shared/ToastNotification.js';
import XSSDefense from '../utils/XSSDefense.js';
import i18nService from '../utils/i18n/I18nService.js';

class OrderComponent {
  constructor() {
    this.apiClient = new ApiClient();
    this.pollingService = new PollingService();
    this.logger = logger;
    this.store = new Store();
    this.toast = new ToastNotification();
    this.xss = new XSSDefense();
    
    this.currentOrders = [];
  }

  /**
   * 주문 생성
   * @param {Array} cartItems 장바구니 아이템
   * @returns {Promise<Object>} 주문 정보
   */
  async createOrder(cartItems) {
    try {
      const response = await this.apiClient.post('/customer/orders', {
        items: cartItems.map(item => ({
          menuId: item.menuId,
          quantity: item.quantity,
          unitPrice: item.unitPrice
        }))
      });

      if (response.success) {
        this.toast.show(i18nService.t('order.createSuccess'), 'success');
        
        // 3초 후 주문 내역으로 리다이렉트
        setTimeout(() => {
          this.showOrderHistory();
        }, 3000);
        
        return response.data;
      }

      throw new Error('Failed to create order');
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to create order' });
      this.toast.show(i18nService.t('order.createFailed'), 'error');
      throw error;
    }
  }

  /**
   * 주문 내역 조회
   * @returns {Promise<Array>} 주문 목록
   */
  async loadOrders() {
    try {
      const response = await this.apiClient.get('/customer/orders');
      
      if (response.success) {
        this.currentOrders = response.data;
        this.store.set('orders', this.currentOrders);
        return this.currentOrders;
      }
      
      throw new Error('Failed to load orders');
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to load orders' });
      this.toast.show(i18nService.t('order.loadFailed'), 'error');
      return [];
    }
  }

  /**
   * Polling으로 주문 상태 업데이트
   */
  startOrderPolling() {
    this.pollingService.start(
      async () => {
        const orders = await this.loadOrders();
        return orders;
      },
      (newOrders) => {
        // 상태 변경 감지
        const hasChanges = JSON.stringify(newOrders) !== JSON.stringify(this.currentOrders);
        
        if (hasChanges) {
          this.currentOrders = newOrders;
          this.renderOrders();
        }
        
        return hasChanges;
      },
      2000, // 최소 간격 2초
      5000  // 최대 간격 5초
    );
  }

  /**
   * Polling 중지
   */
  stopOrderPolling() {
    this.pollingService.stop();
  }

  /**
   * 주문 내역 화면 표시
   */
  showOrderHistory() {
    const container = document.querySelector('.main-content');
    if (container) {
      this.render(container);
      this.startOrderPolling();
    }
  }

  /**
   * 주문 내역 렌더링
   * @param {HTMLElement} container 컨테이너 요소
   */
  async render(container) {
    const orders = await this.loadOrders();

    const ordersHtml = `
      <div class="order-history-container">
        <h2>${i18nService.t('order.history')}</h2>
        ${orders.length === 0 ? 
          `<p class="no-orders">${i18nService.t('order.noOrders')}</p>` :
          `
          <ul class="order-list" role="list">
            ${orders.map(order => `
              <li class="order-item" role="listitem" data-order-id="${order.orderId}">
                <div class="order-header">
                  <h3>${i18nService.t('order.orderNumber')}: ${this.xss.escape(order.orderNumber)}</h3>
                  <span class="order-status status-${order.status.toLowerCase()}">
                    ${i18nService.t(`order.status.${order.status.toLowerCase()}`)}
                  </span>
                </div>
                <div class="order-details">
                  <p class="order-time">${new Date(order.createdAt).toLocaleString()}</p>
                  <ul class="order-items">
                    ${order.items.map(item => `
                      <li>
                        ${this.xss.escape(item.menuName)} x ${item.quantity} 
                        (${item.unitPrice.toLocaleString()}${i18nService.t('common.currency')})
                      </li>
                    `).join('')}
                  </ul>
                  <p class="order-total">
                    ${i18nService.t('order.total')}: ${order.totalAmount.toLocaleString()}${i18nService.t('common.currency')}
                  </p>
                </div>
              </li>
            `).join('')}
          </ul>
          <button class="btn-back-to-menu">${i18nService.t('order.backToMenu')}</button>
          `
        }
      </div>
    `;

    container.innerHTML = ordersHtml;

    // 메뉴로 돌아가기 버튼
    const backBtn = container.querySelector('.btn-back-to-menu');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        this.stopOrderPolling();
        window.dispatchEvent(new CustomEvent('navigate:menu'));
      });
    }
  }

  /**
   * 주문 내역만 다시 렌더링 (Polling용)
   */
  renderOrders() {
    const orderList = document.querySelector('.order-list');
    if (!orderList) return;

    const ordersHtml = this.currentOrders.map(order => `
      <li class="order-item" role="listitem" data-order-id="${order.orderId}">
        <div class="order-header">
          <h3>${i18nService.t('order.orderNumber')}: ${this.xss.escape(order.orderNumber)}</h3>
          <span class="order-status status-${order.status.toLowerCase()}">
            ${i18nService.t(`order.status.${order.status.toLowerCase()}`)}
          </span>
        </div>
        <div class="order-details">
          <p class="order-time">${new Date(order.createdAt).toLocaleString()}</p>
          <ul class="order-items">
            ${order.items.map(item => `
              <li>
                ${this.xss.escape(item.menuName)} x ${item.quantity} 
                (${item.unitPrice.toLocaleString()}${i18nService.t('common.currency')})
              </li>
            `).join('')}
          </ul>
          <p class="order-total">
            ${i18nService.t('order.total')}: ${order.totalAmount.toLocaleString()}${i18nService.t('common.currency')}
          </p>
        </div>
      </li>
    `).join('');

    orderList.innerHTML = ordersHtml;
  }
}

export default OrderComponent;
