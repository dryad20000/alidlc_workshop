/**
 * CartComponent
 * 장바구니 관리
 */

import StorageManager from '../shared/StorageManager.js';
import ApiClient from '../shared/ApiClient.js';
import logger from '../shared/Logger.js';
import Store from '../shared/Store.js';
import ToastNotification from '../shared/ToastNotification.js';
import ValidationHelper from '../utils/ValidationHelper.js';
import XSSDefense from '../utils/XSSDefense.js';
import i18nService from '../utils/i18n/I18nService.js';

class CartComponent {
  constructor() {
    this.storage = new StorageManager();
    this.apiClient = new ApiClient();
    this.logger = logger;
    this.store = new Store();
    this.toast = new ToastNotification();
    this.validator = new ValidationHelper();
    this.xss = new XSSDefense();
    
    this.cart = this.loadCart();
  }

  /**
   * LocalStorage에서 장바구니 로드
   * @returns {Array} 장바구니 아이템
   */
  loadCart() {
    return this.storage.restore('cart', []);
  }

  /**
   * 장바구니 저장
   */
  saveCart() {
    this.storage.save('cart', this.cart);
    this.store.set('cart', this.cart);
  }

  /**
   * 메뉴 추가
   * @param {string} menuId 메뉴 ID
   * @param {number} quantity 수량
   * @param {number} unitPrice 단가
   */
  addItem(menuId, quantity, unitPrice) {
    try {
      // 수량 검증
      const validation = this.validator.validateQuantity(quantity);
      if (!validation.isValid) {
        this.toast.show(validation.message, 'error');
        return false;
      }

      // 기존 아이템 확인
      const existingItem = this.cart.find(item => item.menuId === menuId);
      
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        this.cart.push({
          menuId,
          quantity,
          unitPrice
        });
      }
      
      this.saveCart();
      this.toast.show(i18nService.t('cart.itemAdded'), 'success');
      return true;
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to add item to cart' });
      this.toast.show(i18nService.t('cart.addFailed'), 'error');
      return false;
    }
  }

  /**
   * 수량 변경
   * @param {string} menuId 메뉴 ID
   * @param {number} newQuantity 새 수량
   */
  updateQuantity(menuId, newQuantity) {
    try {
      const item = this.cart.find(item => item.menuId === menuId);
      if (!item) return false;

      // 수량 검증
      const validation = this.validator.validateQuantity(newQuantity);
      if (!validation.isValid) {
        this.toast.show(validation.message, 'error');
        return false;
      }

      item.quantity = newQuantity;
      this.saveCart();
      return true;
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to update quantity' });
      return false;
    }
  }

  /**
   * 메뉴 제거
   * @param {string} menuId 메뉴 ID
   */
  removeItem(menuId) {
    try {
      this.cart = this.cart.filter(item => item.menuId !== menuId);
      this.saveCart();
      this.toast.show(i18nService.t('cart.itemRemoved'), 'info');
      return true;
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to remove item' });
      return false;
    }
  }

  /**
   * 장바구니 비우기
   */
  clear() {
    this.cart = [];
    this.saveCart();
    this.toast.show(i18nService.t('cart.cleared'), 'info');
  }

  /**
   * 총 금액 계산
   * @returns {number} 총 금액
   */
  calculateTotal() {
    return this.cart.reduce((total, item) => {
      return total + (item.quantity * item.unitPrice);
    }, 0);
  }

  /**
   * 메뉴 정보 재조회
   * @returns {Promise<Array>} 메뉴 정보가 포함된 장바구니 아이템
   */
  async enrichCartItems() {
    try {
      if (this.cart.length === 0) return [];

      const menuIds = this.cart.map(item => item.menuId);
      const response = await this.apiClient.post('/customer/menus/batch', {
        menuIds
      });

      if (response.success) {
        return this.cart.map(item => {
          const menu = response.data.find(m => m.menuId === item.menuId);
          return {
            ...item,
            menuName: menu?.menuName || 'Unknown',
            imageUrl: menu?.imageUrl || '/assets/images/no-image.png',
            isSoldOut: menu?.isSoldOut || false
          };
        });
      }

      return this.cart;
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to enrich cart items' });
      return this.cart;
    }
  }

  /**
   * 장바구니 렌더링
   * @param {HTMLElement} container 컨테이너 요소
   */
  async render(container) {
    const enrichedCart = await this.enrichCartItems();
    const total = this.calculateTotal();

    const cartHtml = `
      <div class="cart-container">
        <h2>${i18nService.t('cart.title')}</h2>
        ${enrichedCart.length === 0 ? 
          `<p class="cart-empty">${i18nService.t('cart.empty')}</p>` :
          `
          <ul class="cart-items" role="list">
            ${enrichedCart.map(item => `
              <li class="cart-item ${item.isSoldOut ? 'sold-out' : ''}" role="listitem">
                <img src="${this.xss.escape(item.imageUrl)}" 
                     alt="${this.xss.escape(item.menuName)}"
                     class="cart-item-image">
                <div class="cart-item-info">
                  <h3>${this.xss.escape(item.menuName)}</h3>
                  <p class="cart-item-price">${item.unitPrice.toLocaleString()}${i18nService.t('common.currency')}</p>
                  ${item.isSoldOut ? 
                    `<span class="sold-out-badge">${i18nService.t('menu.soldOut')}</span>` : 
                    `
                    <div class="quantity-controls">
                      <button class="btn-quantity-decrease" data-menu-id="${item.menuId}">-</button>
                      <span class="quantity">${item.quantity}</span>
                      <button class="btn-quantity-increase" data-menu-id="${item.menuId}">+</button>
                    </div>
                    `
                  }
                </div>
                <button class="btn-remove" data-menu-id="${item.menuId}">
                  ${i18nService.t('cart.remove')}
                </button>
              </li>
            `).join('')}
          </ul>
          <div class="cart-summary">
            <p class="cart-total">${i18nService.t('cart.total')}: ${total.toLocaleString()}${i18nService.t('common.currency')}</p>
            <button class="btn-checkout">${i18nService.t('cart.checkout')}</button>
          </div>
          `
        }
      </div>
    `;

    container.innerHTML = cartHtml;

    // 이벤트 리스너 등록
    this.attachEventListeners(container);
  }

  /**
   * 이벤트 리스너 등록
   * @param {HTMLElement} container 컨테이너 요소
   */
  attachEventListeners(container) {
    // 수량 증가
    container.querySelectorAll('.btn-quantity-increase').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const menuId = e.target.dataset.menuId;
        const item = this.cart.find(i => i.menuId === menuId);
        if (item) {
          this.updateQuantity(menuId, item.quantity + 1);
          this.render(container);
        }
      });
    });

    // 수량 감소
    container.querySelectorAll('.btn-quantity-decrease').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const menuId = e.target.dataset.menuId;
        const item = this.cart.find(i => i.menuId === menuId);
        if (item && item.quantity > 1) {
          this.updateQuantity(menuId, item.quantity - 1);
          this.render(container);
        }
      });
    });

    // 제거
    container.querySelectorAll('.btn-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const menuId = e.target.dataset.menuId;
        this.removeItem(menuId);
        this.render(container);
      });
    });

    // 주문하기
    const checkoutBtn = container.querySelector('.btn-checkout');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('cart:checkout'));
      });
    }
  }
}

export default CartComponent;
