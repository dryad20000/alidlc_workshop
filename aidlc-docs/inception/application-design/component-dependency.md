# Component Dependencies

## Dependency Overview

이 문서는 컴포넌트 간 의존성 관계와 통신 패턴을 정의합니다.

---

## Dependency Matrix

### Backend Component Dependencies

| Component | Depends On | Dependency Type |
|-----------|-----------|-----------------|
| CustomerController | OrderService, MenuService, AuthService | Direct |
| AdminController | OrderService, MenuService, TableService, AuthService | Direct |
| AuthService | TableRepository, AdminRepository, JwtUtil | Direct |
| MenuService | MenuRepository, CategoryRepository, FileStorageService | Direct |
| OrderService | OrderRepository, OrderItemRepository, MenuRepository, TableRepository | Direct |
| TableService | TableRepository, OrderRepository, OrderHistoryRepository | Direct |
| OrderRepository | Order (Entity) | Direct |
| OrderItemRepository | OrderItem (Entity) | Direct |
| MenuRepository | Menu (Entity) | Direct |
| CategoryRepository | Category (Entity) | Direct |
| TableRepository | Table (Entity) | Direct |
| StoreRepository | Store (Entity) | Direct |
| AdminRepository | Admin (Entity) | Direct |
| OrderHistoryRepository | OrderHistory (Entity) | Direct |

---

### Frontend Component Dependencies

| Component | Depends On | Dependency Type |
|-----------|-----------|-----------------|
| LoginComponent | API Client (fetch) | Direct |
| MenuComponent | API Client, CartComponent | Direct |
| CartComponent | LocalStorage API | Direct |
| OrderComponent | API Client, CartComponent | Direct |
| AdminLoginComponent | API Client | Direct |
| OrderMonitorComponent | API Client, Polling Service | Direct |
| TableManagementComponent | API Client | Direct |
| MenuManagementComponent | API Client, FileUpload Service | Direct |

---

## Communication Patterns

### 1. Frontend to Backend Communication

**Pattern**: RESTful API over HTTP

**Request Flow**:
```
Frontend Component
  ↓ (HTTP Request)
Backend Controller
  ↓ (Method Call)
Service Layer
  ↓ (Method Call)
Repository Layer
  ↓ (JPA Query)
Database
```

**Response Flow**:
```
Database
  ↓ (Query Result)
Repository Layer
  ↓ (Entity)
Service Layer
  ↓ (DTO)
Backend Controller
  ↓ (HTTP Response)
Frontend Component
```

---

### 2. Controller to Service Communication

**Pattern**: Direct Method Invocation

**Characteristics**:
- Controller는 Service 인터페이스를 통해 호출
- Dependency Injection으로 Service 주입
- DTO를 통한 데이터 전달

**Example**:
```java
@RestController
public class CustomerController {
  private final OrderService orderService;
  
  @Autowired
  public CustomerController(OrderService orderService) {
    this.orderService = orderService;
  }
  
  @PostMapping("/api/customer/orders")
  public ResponseEntity<OrderResponse> createOrder(@RequestBody CreateOrderRequest request) {
    Order order = orderService.createOrder(request);
    return ResponseEntity.ok(OrderResponse.from(order));
  }
}
```

---

### 3. Service to Repository Communication

**Pattern**: Spring Data JPA

**Characteristics**:
- Service는 Repository 인터페이스를 통해 호출
- JPA가 자동으로 쿼리 생성
- Entity를 통한 데이터 전달

**Example**:
```java
@Service
public class OrderService {
  private final OrderRepository orderRepository;
  
  @Autowired
  public OrderService(OrderRepository orderRepository) {
    this.orderRepository = orderRepository;
  }
  
  public Order getOrder(String orderId) {
    return orderRepository.findById(orderId)
      .orElseThrow(() -> new EntityNotFoundException("Order not found"));
  }
}
```

---

### 4. Frontend Component Communication

**Pattern**: Event-Driven

**Characteristics**:
- 컴포넌트 간 직접 호출 또는 이벤트 발행
- LocalStorage를 통한 데이터 공유 (장바구니)
- Custom Events로 컴포넌트 간 통신

**Example**:
```javascript
// CartComponent에서 이벤트 발행
class CartComponent {
  addToCart(menuId, quantity) {
    // 장바구니에 추가
    this.saveToLocalStorage();
    
    // 이벤트 발행
    window.dispatchEvent(new CustomEvent('cartUpdated', {
      detail: { itemCount: this.getItemCount() }
    }));
  }
}

// MenuComponent에서 이벤트 수신
class MenuComponent {
  constructor() {
    window.addEventListener('cartUpdated', (e) => {
      this.updateCartBadge(e.detail.itemCount);
    });
  }
}
```

---

## Data Flow Diagrams

### Customer Order Creation Flow

```
Customer UI (OrderComponent)
  ↓ POST /api/customer/orders
CustomerController.createOrder()
  ↓
OrderService.createOrder()
  ↓
├─ MenuRepository.findById() (메뉴 검증)
├─ TableRepository.findById() (테이블 검증)
├─ OrderRepository.save() (주문 저장)
└─ OrderItemRepository.saveAll() (주문 항목 저장)
  ↓
Return Order Entity
  ↓
Convert to OrderResponse DTO
  ↓ HTTP Response
Customer UI (OrderComponent)
  ↓
Display Success Message
  ↓
Clear Cart (CartComponent)
  ↓
Redirect to Menu Screen
```

---

### Admin Order Monitoring Flow

```
Admin UI (OrderMonitorComponent)
  ↓ Polling: GET /api/admin/orders
AdminController.getOrders()
  ↓
OrderService.getOrdersByStore()
  ↓
OrderRepository.findByStoreIdOrderByCreatedAtDesc()
  ↓
Return List<Order>
  ↓
Convert to List<OrderResponse>
  ↓ HTTP Response
Admin UI (OrderMonitorComponent)
  ↓
Render Table Grid
  ↓
Highlight New Orders
```

---

### Menu Management Flow

```
Admin UI (MenuManagementComponent)
  ↓ POST /api/admin/menus
AdminController.createMenu()
  ↓
MenuService.createMenu()
  ↓
├─ CategoryRepository.findById() (카테고리 검증)
├─ FileStorageService.saveFile() (이미지 저장)
└─ MenuRepository.save() (메뉴 저장)
  ↓
Return Menu Entity
  ↓
Convert to MenuResponse DTO
  ↓ HTTP Response
Admin UI (MenuManagementComponent)
  ↓
Refresh Menu List
```

---

### Table Session Completion Flow

```
Admin UI (TableManagementComponent)
  ↓ POST /api/admin/tables/{tableId}/complete
AdminController.completeTableSession()
  ↓
TableService.completeTableSession()
  ↓
├─ OrderRepository.findByTableIdAndSessionId() (현재 주문 조회)
├─ OrderHistoryRepository.saveAll() (주문 이력 저장)
├─ OrderRepository.deleteAll() (현재 주문 삭제)
└─ TableRepository.updateSessionId() (새 세션 ID 생성)
  ↓ HTTP Response
Admin UI (TableManagementComponent)
  ↓
Refresh Order Monitor
```

---

## Dependency Injection Configuration

### Spring Boot Configuration

```java
@Configuration
public class AppConfig {
  
  @Bean
  public PasswordEncoder passwordEncoder() {
    return new BCryptPasswordEncoder();
  }
  
  @Bean
  public JwtUtil jwtUtil() {
    return new JwtUtil();
  }
  
  @Bean
  public FileStorageService fileStorageService() {
    return new FileStorageService();
  }
}
```

---

## Cross-Cutting Dependencies

### 1. Authentication & Authorization

**JWT Filter**:
```
HTTP Request
  ↓
JwtAuthenticationFilter
  ↓ (Extract & Validate Token)
AuthService.validateToken()
  ↓ (Set Authentication)
SecurityContext
  ↓
Controller
```

**Dependency**:
- All Admin endpoints depend on JwtAuthenticationFilter
- JwtAuthenticationFilter depends on AuthService

---

### 2. Exception Handling

**Global Exception Handler**:
```
Controller
  ↓ (Exception Thrown)
@ControllerAdvice
  ↓ (Handle Exception)
ErrorResponse DTO
  ↓ (HTTP Response)
Frontend
```

**Dependency**:
- All Controllers depend on GlobalExceptionHandler
- GlobalExceptionHandler depends on ErrorResponse DTO

---

### 3. Logging

**Logging Aspect**:
```
Service Method Call
  ↓
@Aspect LoggingAspect
  ↓ (Log Method Entry)
Service Method Execution
  ↓
@Aspect LoggingAspect
  ↓ (Log Method Exit)
```

**Dependency**:
- All Services depend on LoggingAspect (AOP)
- LoggingAspect depends on Logback

---

### 4. File Storage

**File Upload Flow**:
```
Admin UI (MenuManagementComponent)
  ↓ POST /api/admin/menus (with file)
AdminController.createMenu()
  ↓
MenuService.createMenu()
  ↓
FileStorageService.saveFile()
  ↓ (Save to disk)
Return file path
  ↓
MenuRepository.save() (with file path)
```

**Dependency**:
- MenuService depends on FileStorageService
- FileStorageService depends on File System

---

## Circular Dependency Prevention

### Rules to Avoid Circular Dependencies

1. **Layered Architecture**: 상위 계층은 하위 계층에만 의존
   - Controller → Service → Repository → Entity
   - 역방향 의존성 금지

2. **Service Layer**: Service 간 순환 의존성 방지
   - 필요 시 공통 Service 추출
   - 또는 이벤트 기반 통신 사용

3. **Frontend Components**: 컴포넌트 간 직접 의존성 최소화
   - 이벤트 기반 통신 사용
   - 공유 데이터는 LocalStorage 또는 전역 상태 관리

---

## Dependency Graph

### Backend Dependency Graph

```
Controllers
  ↓
Services
  ↓
Repositories
  ↓
Entities
  ↓
Database
```

### Frontend Dependency Graph

```
UI Components
  ↓
API Client
  ↓
Backend API
```

---

## Testing Dependencies

### Unit Test Dependencies

**Service Layer Tests**:
- Service under test
- Mocked Repositories
- Test fixtures

**Repository Layer Tests**:
- Repository under test
- In-memory H2 database
- Test data

**Controller Layer Tests**:
- Controller under test
- Mocked Services
- MockMvc

---

## Summary

### Key Dependency Principles

1. **Dependency Inversion**: 상위 모듈은 하위 모듈에 의존하지 않고 추상화에 의존
2. **Single Responsibility**: 각 컴포넌트는 단일 책임만 가짐
3. **Loose Coupling**: 컴포넌트 간 결합도 최소화
4. **High Cohesion**: 관련된 기능은 같은 컴포넌트에 배치

### Dependency Management Tools

- **Backend**: Spring Framework Dependency Injection
- **Frontend**: ES6 Modules, Custom Events
- **Build**: Maven (Backend), npm (Frontend)

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11
