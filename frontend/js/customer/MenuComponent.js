/**
 * MenuComponent
 * 메뉴 조회 및 탐색
 */

import ApiClient from '../shared/ApiClient.js';
import logger from '../shared/Logger.js';
import Store from '../shared/Store.js';
import ToastNotification from '../shared/ToastNotification.js';
import XSSDefense from '../utils/XSSDefense.js';
import i18nService from '../utils/i18n/I18nService.js';

class MenuComponent {
  constructor() {
    this.apiClient = new ApiClient();
    this.logger = logger;
    this.store = new Store();
    this.toast = new ToastNotification();
    
    this.currentCategory = null;
    this.menus = [];
  }

  /**
   * 메뉴 목록 조회
   * @returns {Promise<Array>} 메뉴 목록
   */
  async loadMenus() {
    try {
      const response = await this.apiClient.get('/customer/menus');
      
      if (response.success) {
        this.menus = response.data;
        this.store.setState('menu.menus', this.menus);
        return this.menus;
      }
      
      throw new Error('Failed to load menus');
    } catch (error) {
      this.logger.logError(error, { context: 'Failed to load menus' });
      this.toast.show(i18nService.t('menu.loadFailed'), 'error');
      return [];
    }
  }

  /**
   * Nested 구조로 변환
   * @param {Array} menus 메뉴 목록
   * @returns {Object} 카테고리별 메뉴
   */
  buildCategoryTree(menus) {
    const tree = {};
    
    menus.forEach(menu => {
      const category1 = menu.category1 || i18nService.t('menu.uncategorized');
      const category2 = menu.category2 || i18nService.t('menu.all');
      
      if (!tree[category1]) {
        tree[category1] = {};
      }
      
      if (!tree[category1][category2]) {
        tree[category1][category2] = [];
      }
      
      tree[category1][category2].push(menu);
    });
    
    return tree;
  }

  /**
   * 카테고리 네비게이션 렌더링
   * @param {HTMLElement} container 컨테이너 요소
   * @param {Object} categoryTree 카테고리 트리
   */
  renderCategoryNav(container, categoryTree) {
    const categories = Object.keys(categoryTree);
    
    const navHtml = `
      <nav class="category-nav" role="navigation" aria-label="${i18nService.t('menu.categoryNav')}">
        <ul class="category-list">
          ${categories.map(cat1 => `
            <li>
              <button class="category-btn" data-category="${XSSDefense.escapeHtml(cat1)}">
                ${XSSDefense.escapeHtml(cat1)}
              </button>
              <ul class="subcategory-list">
                ${Object.keys(categoryTree[cat1]).map(cat2 => `
                  <li>
                    <button class="subcategory-btn" 
                            data-category1="${XSSDefense.escapeHtml(cat1)}"
                            data-category2="${XSSDefense.escapeHtml(cat2)}">
                      ${XSSDefense.escapeHtml(cat2)}
                    </button>
                  </li>
                `).join('')}
              </ul>
            </li>
          `).join('')}
        </ul>
      </nav>
    `;
    
    container.innerHTML = navHtml;
    
    // 이벤트 리스너 등록
    container.querySelectorAll('.subcategory-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const cat1 = e.target.dataset.category1;
        const cat2 = e.target.dataset.category2;
        this.filterMenus(cat1, cat2);
      });
    });
  }

  /**
   * 메뉴 카드 그리드 렌더링
   * @param {HTMLElement} container 컨테이너 요소
   * @param {Array} menus 메뉴 목록
   */
  renderMenuGrid(container, menus) {
    const gridHtml = `
      <div class="menu-grid" role="list">
        ${menus.map(menu => {
          const hasImage = menu.imagePath && menu.imagePath.trim() !== '';
          const imageHtml = hasImage 
            ? `<img src="${XSSDefense.escapeHtml(menu.imagePath)}" 
                 alt="${XSSDefense.escapeHtml(menu.menuName)}"
                 class="menu-image"
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`
            : '';
          const placeholderHtml = `
            <div class="menu-image-placeholder" style="${hasImage ? 'display:none;' : 'display:flex;'}">
              <span class="menu-name-text">${XSSDefense.escapeHtml(menu.menuName)}</span>
            </div>
          `;
          
          return `
            <div class="menu-card ${menu.isSoldOut ? 'sold-out' : ''}" 
                 role="listitem"
                 data-menu-id="${menu.menuId}">
              ${imageHtml}
              ${placeholderHtml}
              <div class="menu-info">
                <h3 class="menu-name">${XSSDefense.escapeHtml(menu.menuName)}</h3>
                <p class="menu-description">${XSSDefense.escapeHtml(menu.description || '')}</p>
                <p class="menu-price">${menu.price.toLocaleString()}${i18nService.t('common.currency')}</p>
                ${menu.isSoldOut ? 
                  `<span class="sold-out-badge">${i18nService.t('menu.soldOut')}</span>` : 
                  `<button class="btn-add-cart" data-menu-id="${menu.menuId}">
                    ${i18nService.t('menu.addToCart')}
                  </button>`
                }
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    
    container.innerHTML = gridHtml;
    
    // 장바구니 추가 버튼 이벤트
    container.querySelectorAll('.btn-add-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const menuId = e.target.dataset.menuId;
        this.showMenuDetail(menuId);
      });
    });
  }

  /**
   * 메뉴 필터링
   * @param {string} category1 대분류
   * @param {string} category2 소분류
   */
  filterMenus(category1, category2) {
    const filtered = this.menus.filter(menu => 
      menu.category1 === category1 && 
      (category2 === i18nService.t('menu.all') || menu.category2 === category2)
    );
    
    const gridContainer = document.querySelector('.menu-grid-container');
    if (gridContainer) {
      this.renderMenuGrid(gridContainer, filtered);
    }
  }

  /**
   * 메뉴 상세 모달 표시
   * @param {string} menuId 메뉴 ID
   */
  showMenuDetail(menuId) {
    const menu = this.menus.find(m => m.menuId === menuId);
    if (!menu) return;
    
    // 모달 구현은 ConfirmModal을 확장하여 사용
    // 수량 선택 및 장바구니 추가 기능 포함
    this.store.setState('menu.selectedMenu', menu);
    
    // CartComponent에서 처리하도록 이벤트 발생
    window.dispatchEvent(new CustomEvent('menu:selected', { detail: menu }));
  }

  /**
   * 전체 메뉴 화면 렌더링
   * @param {HTMLElement} container 컨테이너 요소 (선택사항)
   */
  render(container) {
    const targetContainer = container || document.querySelector('.menu-container');
    if (!targetContainer) {
      console.error('Menu container not found');
      return;
    }

    // 카테고리 트리 생성
    const categoryTree = this.buildCategoryTree(this.menus);
    
    // 컨테이너 구조 생성
    targetContainer.innerHTML = `
      <div class="menu-layout">
        <div class="category-nav-container"></div>
        <div class="menu-grid-container"></div>
      </div>
    `;
    
    // 카테고리 네비게이션 렌더링
    const navContainer = targetContainer.querySelector('.category-nav-container');
    if (navContainer) {
      this.renderCategoryNav(navContainer, categoryTree);
    }
    
    // 전체 메뉴 그리드 렌더링
    const gridContainer = targetContainer.querySelector('.menu-grid-container');
    if (gridContainer) {
      this.renderMenuGrid(gridContainer, this.menus);
    }
  }
}

export default MenuComponent;
