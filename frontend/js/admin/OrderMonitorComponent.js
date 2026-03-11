/**
 * OrderMonitorComponent
 * 실시간 주문 모니터링
 */

import ApiClient from '../shared/ApiClient.js';
import PollingService from '../shared/PollingService.js';
import logger from '../shared/Logger.js';
import Store from '../shared/Store.js';
import ToastNotification from '../shared/ToastNotification.js';
import XSSDefense from '../utils/XSSDefense.js';
import i18nService from '../utils/i18n/I18nService.js';

class OrderMonitorComponent {
  constructor() {
    this.apiClient = new ApiClient();
    this.pollingService = new PollingService();
    this.logger = logger;
    this.store = new Store();
    this.toast = new ToastNotification();
    this.xss = new XSSDefense();
    
    this.currentOrders = [];
    this.newOrderIds = new Set();
  }

  /**
   * 주문 목록 조회
   * @returns {Promise<Array>} 주문 목록
   */
  async loadOrders() {
    try {
      const response = await this.apiClient.get('/admin/orders');
      
      if (response.success) {
        // 신규 주문 감지
        const newOrders = response.data.filter(order => 
          !this.currentOrders.find(o => o.orderId === order.orderId)
        );
        
        newOrders.forEach(order => {
          this.newOrderIds.add(order.orderId);
          this.toast.show(i18nService.t('admin.newOrder', { table: order.tableNumber }), 'info');
        });
        
        this.currentOrders = response.data;
        this.store.set('orders', this.currentOrders);
        return this.currentOrders;
      }
      
      throw new Error('Failed to load orders');
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to load orders' });
      return [];
    }
  }

  /**
   * Polling으로 주문 업데이트
   */
  startOrderPolling() {
    this.pollingService.start(
      async () => {
        const orders = await this.loadOrders();
        return orders;
      },
      (newOrders) => {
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
   * 주문 상태 변경
   * @param {string} orderId 주문 ID
   * @param {string} newStatus 새 상태
   */
  async updateOrderStatus(orderId, newStatus) {
    try {
      const response = await this.apiClient.put(`/api/admin/orders/${orderId}/status`, {
        status: newStatus
      });

      if (response.success) {
        this.toast.show(i18nService.t('admin.orderStatusUpdated'), 'success');
        await this.loadOrders();
        this.renderOrders();
        return true;
      }

      throw new Error('Failed to update order status');
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to update order status' });
      this.toast.show(i18nService.t('admin.orderStatusUpdateFailed'), 'error');
      return false;
    }
  }

  /**
   * 테이블 그리드 렌더링
   * @param {HTMLElement} container 컨테이너 요소
   */
  async render(container) {
    const orders = await this.loadOrders();
    
    // 테이블별로 그룹화
    const ordersByTable = {};
    orders.forEach(order => {
      if (!ordersByTable[order.tableNumber]) {
        ordersByTable[order.tableNumber] = [];
      }
      ordersByTable[order.tableNumber].push(order);
    });

    const gridHtml = `
      <div class="order-monitor-container">
        <h2>${i18nService.t('admin.orderMonitor')}</h2>
        <div class="table-grid" role="list">
          ${Object.keys(ordersByTable).map(tableNumber => {
            const tableOrders = ordersByTable[tableNumber];
            const hasNewOrder = tableOrders.some(o => this.newOrderIds.has(o.orderId));
            
            return `
              <div class="table-card ${hasNewOrder ? 'has-new-order' : ''}" 
                   role="listitem"
                   data-table="${tableNumber}">
                <h3>${i18nService.t('admin.table')} ${tableNumber}</h3>
                <ul class="table-orders">
                  ${tableOrders.map(order => `
                    <li class="order-item ${this.newOrderIds.has(order.orderId) ? 'new-order' : ''}"
                        data-order-id="${order.orderId}">
                      <div class="order-header">
                        <span class="order-number">#${this.xss.escape(order.orderNumber)}</span>
                        <span class="order-status status-${order.status.toLowerCase()}">
                          ${i18nService.t(`order.status.${order.status.toLowerCase()}`)}
                        </span>
                      </div>
                      <div class="order-actions">
                        ${order.status === 'PENDING' ? 
                          `<button class="btn-accept" data-order-id="${order.orderId}">
                            ${i18nService.t('admin.acceptOrder')}
                          </button>` : ''
                        }
                        ${order.status === 'ACCEPTED' ? 
                          `<button class="btn-complete" data-order-id="${order.orderId}">
                            ${i18nService.t('admin.completeOrder')}
                          </button>` : ''
                        }
                        <button class="btn-view-detail" data-order-id="${order.orderId}">
                          ${i18nService.t('admin.viewDetail')}
                        </button>
                      </div>
                    </li>
                  `).join('')}
                </ul>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.innerHTML = gridHtml;

    // 이벤트 리스너 등록
    this.attachEventListeners(container);

    // Polling 시작
    this.startOrderPolling();
  }

  /**
   * 주문 목록만 다시 렌더링 (Polling용)
   */
  renderOrders() {
    const tableGrid = document.querySelector('.table-grid');
    if (!tableGrid) return;

    // 테이블별로 그룹화
    const ordersByTable = {};
    this.currentOrders.forEach(order => {
      if (!ordersByTable[order.tableNumber]) {
        ordersByTable[order.tableNumber] = [];
      }
      ordersByTable[order.tableNumber].push(order);
    });

    tableGrid.innerHTML = Object.keys(ordersByTable).map(tableNumber => {
      const tableOrders = ordersByTable[tableNumber];
      const hasNewOrder = tableOrders.some(o => this.newOrderIds.has(o.orderId));
      
      return `
        <div class="table-card ${hasNewOrder ? 'has-new-order' : ''}" 
             role="listitem"
             data-table="${tableNumber}">
          <h3>${i18nService.t('admin.table')} ${tableNumber}</h3>
          <ul class="table-orders">
            ${tableOrders.map(order => `
              <li class="order-item ${this.newOrderIds.has(order.orderId) ? 'new-order' : ''}"
                  data-order-id="${order.orderId}">
                <div class="order-header">
                  <span class="order-number">#${this.xss.escape(order.orderNumber)}</span>
                  <span class="order-status status-${order.status.toLowerCase()}">
                    ${i18nService.t(`order.status.${order.status.toLowerCase()}`)}
                  </span>
                </div>
                <div class="order-actions">
                  ${order.status === 'PENDING' ? 
                    `<button class="btn-accept" data-order-id="${order.orderId}">
                      ${i18nService.t('admin.acceptOrder')}
                    </button>` : ''
                  }
                  ${order.status === 'ACCEPTED' ? 
                    `<button class="btn-complete" data-order-id="${order.orderId}">
                      ${i18nService.t('admin.completeOrder')}
                    </button>` : ''
                  }
                  <button class="btn-view-detail" data-order-id="${order.orderId}">
                    ${i18nService.t('admin.viewDetail')}
                  </button>
                </div>
              </li>
            `).join('')}
          </ul>
        </div>
      `;
    }).join('');

    // 이벤트 리스너 재등록
    this.attachEventListeners(tableGrid.parentElement);
  }

  /**
   * 이벤트 리스너 등록
   * @param {HTMLElement} container 컨테이너 요소
   */
  attachEventListeners(container) {
    // 주문 수락
    container.querySelectorAll('.btn-accept').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const orderId = e.target.dataset.orderId;
        await this.updateOrderStatus(orderId, 'ACCEPTED');
        this.newOrderIds.delete(orderId);
      });
    });

    // 주문 완료
    container.querySelectorAll('.btn-complete').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const orderId = e.target.dataset.orderId;
        await this.updateOrderStatus(orderId, 'COMPLETED');
      });
    });

    // 상세 보기
    container.querySelectorAll('.btn-view-detail').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const orderId = e.target.dataset.orderId;
        this.showOrderDetail(orderId);
      });
    });
  }

  /**
   * 주문 상세 모달 표시
   * @param {string} orderId 주문 ID
   */
  showOrderDetail(orderId) {
    const order = this.currentOrders.find(o => o.orderId === orderId);
    if (!order) return;
    
    // 모달 구현은 ConfirmModal을 확장하여 사용
    this.store.set('selectedOrder', order);
    window.dispatchEvent(new CustomEvent('order:detail', { detail: order }));
  }
}

export default OrderMonitorComponent;
