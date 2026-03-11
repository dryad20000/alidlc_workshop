package com.tableorder.service;

import com.tableorder.domain.Menu;
import com.tableorder.domain.Order;
import com.tableorder.domain.OrderItem;
import com.tableorder.domain.TableSession;
import com.tableorder.repository.MenuRepository;
import com.tableorder.repository.OrderRepository;
import com.tableorder.repository.TableSessionRepository;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final MenuRepository menuRepository;
    private final TableSessionRepository tableSessionRepository;
    
    /**
     * 주문 생성
     */
    @Transactional
    @CircuitBreaker(name = "orderService", fallbackMethod = "createOrderFallback")
    public Order createOrder(String sessionId, List<OrderItemRequest> itemRequests) {
        log.info("Creating order for session: {}", sessionId);
        
        // 세션 조회
        TableSession session = tableSessionRepository.findBySessionToken(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Invalid session"));
        
        if (!session.getIsActive()) {
            throw new IllegalStateException("Session is not active");
        }
        
        // 주문 생성
        Order order = new Order();
        order.setOrderNumber(generateOrderNumber());
        order.setTableNumber(session.getTableNumber());
        order.setSessionId(sessionId);
        order.setStatus(Order.OrderStatus.PENDING);
        
        // 주문 아이템 추가
        for (OrderItemRequest itemReq : itemRequests) {
            Menu menu = menuRepository.findById(itemReq.getMenuId())
                    .orElseThrow(() -> new IllegalArgumentException("Menu not found: " + itemReq.getMenuId()));
            
            if (menu.getIsSoldOut()) {
                throw new IllegalStateException("Menu is sold out: " + menu.getMenuName());
            }
            
            OrderItem item = new OrderItem();
            item.setMenu(menu);
            item.setMenuName(menu.getMenuName());
            item.setQuantity(itemReq.getQuantity());
            item.setUnitPrice(itemReq.getUnitPrice());
            item.calculateSubtotal();
            
            order.addItem(item);
        }
        
        order.calculateTotalAmount();
        
        Order savedOrder = orderRepository.save(order);
        log.info("Order created: {}", savedOrder.getOrderNumber());
        
        return savedOrder;
    }
    
    /**
     * 주문 목록 조회 (세션별)
     */
    @Transactional(readOnly = true)
    @CircuitBreaker(name = "orderService", fallbackMethod = "getOrdersFallback")
    public List<Order> getOrdersBySession(String sessionId) {
        return orderRepository.findBySessionIdOrderByCreatedAtDesc(sessionId);
    }
    
    /**
     * 주문 목록 조회 (테이블별)
     */
    @Transactional(readOnly = true)
    public List<Order> getOrdersByTable(String tableNumber) {
        return orderRepository.findByTableNumberOrderByCreatedAtDesc(tableNumber);
    }
    
    /**
     * 주문 상세 조회
     */
    @Transactional(readOnly = true)
    public Order getOrderById(Long orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Order not found"));
    }
    
    /**
     * 주문 번호 생성
     */
    private String generateOrderNumber() {
        String date = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        String uuid = UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        return String.format("ORD-%s-%s", date, uuid);
    }
    
    // Fallback methods
    private Order createOrderFallback(String sessionId, List<OrderItemRequest> itemRequests, Exception ex) {
        log.error("Failed to create order, fallback triggered", ex);
        throw new RuntimeException("Order service is temporarily unavailable");
    }
    
    private List<Order> getOrdersFallback(String sessionId, Exception ex) {
        log.error("Failed to get orders, fallback triggered", ex);
        return List.of();
    }
    
    // DTO
    @lombok.Data
    public static class OrderItemRequest {
        private Long menuId;
        private Integer quantity;
        private Integer unitPrice;
    }
}
