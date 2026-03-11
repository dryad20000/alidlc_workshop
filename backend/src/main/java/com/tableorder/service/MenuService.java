package com.tableorder.service;

import com.tableorder.domain.Menu;
import com.tableorder.repository.MenuRepository;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
@Slf4j
public class MenuService {

    private final MenuRepository menuRepository;

    /**
     * 모든 메뉴 조회
     */
    @Cacheable(value = "menus", key = "'all'")
    @CircuitBreaker(name = "database", fallbackMethod = "getAllMenusFallback")
    public List<Menu> getAllMenus() {
        log.debug("Fetching all menus");
        return menuRepository.findAll();
    }

    /**
     * 메뉴 ID로 조회
     */
    @Cacheable(value = "menus", key = "#menuId")
    @CircuitBreaker(name = "database", fallbackMethod = "getMenuByIdFallback")
    public Menu getMenuById(Long menuId) {
        log.debug("Fetching menu: {}", menuId);
        return menuRepository.findById(menuId)
                .orElseThrow(() -> new IllegalArgumentException("Menu not found: " + menuId));
    }

    /**
     * 메뉴 일괄 조회 (장바구니용)
     */
    @CircuitBreaker(name = "database", fallbackMethod = "getMenusByIdsFallback")
    public List<Menu> getMenusByIds(List<Long> menuIds) {
        log.debug("Fetching menus by IDs: {}", menuIds);
        return menuRepository.findAllById(menuIds);
    }

    /**
     * 메뉴 생성
     */
    @Transactional
    @CacheEvict(value = "menus", allEntries = true)
    public Menu createMenu(Menu menu) {
        log.info("Creating new menu: {}", menu.getMenuName());
        return menuRepository.save(menu);
    }

    /**
     * 메뉴 수정
     */
    @Transactional
    @CacheEvict(value = "menus", allEntries = true)
    public Menu updateMenu(Long menuId, Menu menuData) {
        log.info("Updating menu: {}", menuId);
        Menu menu = menuRepository.findById(menuId)
            .orElseThrow(() -> new IllegalArgumentException("Menu not found: " + menuId));
        
        menu.setMenuName(menuData.getMenuName());
        menu.setDescription(menuData.getDescription());
        menu.setPrice(menuData.getPrice());
        menu.setImagePath(menuData.getImagePath());
        menu.setMinQuantity(menuData.getMinQuantity());
        menu.setMaxQuantity(menuData.getMaxQuantity());
        
        return menuRepository.save(menu);
    }

    /**
     * 메뉴 삭제
     */
    @Transactional
    @CacheEvict(value = "menus", allEntries = true)
    public void deleteMenu(Long menuId) {
        log.info("Deleting menu: {}", menuId);
        menuRepository.deleteById(menuId);
    }

    /**
     * 품절 상태 토글
     */
    @Transactional
    @CacheEvict(value = "menus", allEntries = true)
    public Menu toggleSoldOut(Long menuId) {
        log.info("Toggling sold out status for menu: {}", menuId);
        Menu menu = menuRepository.findById(menuId)
            .orElseThrow(() -> new IllegalArgumentException("Menu not found: " + menuId));
        
        menu.setIsSoldOut(!menu.getIsSoldOut());
        return menuRepository.save(menu);
    }

    // Fallback methods for Circuit Breaker
    private List<Menu> getAllMenusFallback(Exception e) {
        log.error("Circuit breaker opened for getAllMenus", e);
        throw new RuntimeException("Menu service temporarily unavailable");
    }

    private Menu getMenuByIdFallback(Long menuId, Exception e) {
        log.error("Circuit breaker opened for getMenuById", e);
        throw new RuntimeException("Menu service temporarily unavailable");
    }

    private List<Menu> getMenusByIdsFallback(List<Long> menuIds, Exception e) {
        log.error("Circuit breaker opened for getMenusByIds", e);
        throw new RuntimeException("Menu service temporarily unavailable");
    }
}
