package com.tableorder.controller;

import com.tableorder.domain.Menu;
import com.tableorder.domain.Order;
import com.tableorder.domain.TableSession;
import com.tableorder.service.MenuService;
import com.tableorder.service.OrderService;
import com.tableorder.service.TableSessionService;
import com.tableorder.util.ApiResponse;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customer")
@RequiredArgsConstructor
@Slf4j
public class CustomerController {
    
    private final MenuService menuService;
    private final OrderService orderService;
    private final TableSessionService tableSessionService;
    
    /**
     * 자동 로그인
     */
    @PostMapping("/auto-login")
    public ResponseEntity<ApiResponse<AutoLoginResponse>> autoLogin(@RequestBody AutoLoginRequest request) {
        log.info("POST /api/customer/auto-login - table: {}", request.getTableNumber());
        
        TableSession session = tableSessionService.autoLogin(
            request.getTableNumber(),
            request.getSessionId()
        );
        
        AutoLoginResponse response = new AutoLoginResponse();
        response.setSessionId(session.getSessionToken());
        response.setTableNumber(session.getTableNumber());
        
        return ResponseEntity.ok(ApiResponse.success(response));
    }
    
    /**
     * 메뉴 목록 조회
     */
    @GetMapping("/menus")
    public ResponseEntity<ApiResponse<List<Menu>>> getMenus() {
        log.info("GET /api/customer/menus");
        List<Menu> menus = menuService.getAllMenus();
        return ResponseEntity.ok(ApiResponse.success(menus));
    }
    
    /**
     * 메뉴 상세 조회
     */
    @GetMapping("/menus/{menuId}")
    public ResponseEntity<ApiResponse<Menu>> getMenu(@PathVariable Long menuId) {
        log.info("GET /api/customer/menus/{}", menuId);
        Menu menu = menuService.getMenuById(menuId);
        return ResponseEntity.ok(ApiResponse.success(menu));
    }
    
    /**
     * 메뉴 일괄 조회 (장바구니용)
     */
    @PostMapping("/menus/batch")
    public ResponseEntity<ApiResponse<List<Menu>>> getMenusBatch(@RequestBody MenuBatchRequest request) {
        log.info("POST /api/customer/menus/batch - count: {}", request.getMenuIds().size());
        List<Menu> menus = menuService.getMenusByIds(request.getMenuIds());
        return ResponseEntity.ok(ApiResponse.success(menus));
    }
    
    /**
     * 주문 생성
     */
    @PostMapping("/orders")
    public ResponseEntity<ApiResponse<OrderResponse>> createOrder(
            @RequestHeader("X-Session-Id") String sessionId,
            @RequestBody CreateOrderRequest request) {
        
        log.info("POST /api/customer/orders - session: {}, items: {}", sessionId, request.getItems().size());
        
        Order order = orderService.createOrder(sessionId, request.getItems());
        
        OrderResponse response = OrderResponse.from(order);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(response));
    }
    
    /**
     * 주문 내역 조회
     */
    @GetMapping("/orders")
    public ResponseEntity<ApiResponse<List<OrderResponse>>> getOrders(
            @RequestHeader("X-Session-Id") String sessionId) {
        
        log.info("GET /api/customer/orders - session: {}", sessionId);
        
        List<Order> orders = orderService.getOrdersBySession(sessionId);
        List<OrderResponse> responses = orders.stream()
                .map(OrderResponse::from)
                .toList();
        
        return ResponseEntity.ok(ApiResponse.success(responses));
    }
    
    /**
     * 주문 상세 조회
     */
    @GetMapping("/orders/{orderId}")
    public ResponseEntity<ApiResponse<OrderResponse>> getOrder(@PathVariable Long orderId) {
        log.info("GET /api/customer/orders/{}", orderId);
        Order order = orderService.getOrderById(orderId);
        OrderResponse response = OrderResponse.from(order);
        return ResponseEntity.ok(ApiResponse.success(response));
    }
    
    // DTOs
    @Data
    public static class AutoLoginRequest {
        private String tableNumber;
        private String sessionId;
    }
    
    @Data
    public static class AutoLoginResponse {
        private String sessionId;
        private String tableNumber;
    }
    
    @Data
    public static class MenuBatchRequest {
        private List<Long> menuIds;
    }
    
    @Data
    public static class CreateOrderRequest {
        private List<OrderService.OrderItemRequest> items;
    }
    
    @Data
    public static class OrderResponse {
        private Long orderId;
        private String orderNumber;
        private String tableNumber;
        private String status;
        private Integer totalAmount;
        private List<OrderItemResponse> items;
        private String createdAt;
        
        public static OrderResponse from(Order order) {
            OrderResponse response = new OrderResponse();
            response.setOrderId(order.getOrderId());
            response.setOrderNumber(order.getOrderNumber());
            response.setTableNumber(order.getTableNumber());
            response.setStatus(order.getStatus().name());
            response.setTotalAmount(order.getTotalAmount());
            response.setItems(order.getItems().stream()
                    .map(OrderItemResponse::from)
                    .toList());
            response.setCreatedAt(order.getCreatedAt().toString());
            return response;
        }
    }
    
    @Data
    public static class OrderItemResponse {
        private Long orderItemId;
        private String menuName;
        private Integer quantity;
        private Integer unitPrice;
        private Integer subtotal;
        
        public static OrderItemResponse from(com.tableorder.domain.OrderItem item) {
            OrderItemResponse response = new OrderItemResponse();
            response.setOrderItemId(item.getOrderItemId());
            response.setMenuName(item.getMenuName());
            response.setQuantity(item.getQuantity());
            response.setUnitPrice(item.getUnitPrice());
            response.setSubtotal(item.getSubtotal());
            return response;
        }
    }
}
