# Backend Unit - NFR Design Patterns

## Overview

Backend Unit의 NFR 요구사항을 충족하기 위한 디자인 패턴을 정의합니다. 성능, 보안, 복원력, 데이터 접근, 에러 처리 측면의 패턴을 포함합니다.

---

## 1. Performance Patterns (성능 패턴)

### 1.1 Caching Pattern (캐싱 패턴)

**Pattern**: Spring Cache Abstraction + Ehcache

**Purpose**: 메뉴 및 카테고리 데이터 조회 성능 향상

**Implementation**:
```java
@Service
public class MenuService {
    
    @Cacheable(value = "menus", key = "#storeId + ':' + #categoryId")
    public List<Menu> getMenusByCategory(UUID storeId, Long categoryId) {
        return menuRepository.findByStoreIdAndCategoryId(storeId, categoryId);
    }
    
    @CacheEvict(value = "menus", allEntries = true)
    public Menu createMenu(MenuRequest request) {
        // 메뉴 생성 로직
    }
}
```

**Configuration**:
- Cache Name: `menus`, `categories`
- TTL: 5분
- Eviction Policy: TTL 만료 시에만 삭제
- Max Entries: 1000 (menus), 100 (categories)

---

### 1.2 N+1 Problem Resolution Pattern

**Pattern**: Fetch Join + Entity Graph + Batch Size

**Purpose**: N+1 쿼리 문제 해결

**Implementation**:

**Fetch Join**:
```java
@Query("SELECT o FROM Order o JOIN FETCH o.orderItems WHERE o.orderId = :orderId")
Optional<Order> findByIdWithItems(@Param("orderId") Long orderId);
```

**Entity Graph**:
```java
@EntityGraph(attributePaths = {"category", "category.parent"})
List<Menu> findByStoreId(UUID storeId);
```

**Batch Size**:
```java
@Entity
public class Order {
    @OneToMany(mappedBy = "order")
    @BatchSize(size = 10)
    private List<OrderItem> orderItems;
}
```

---

### 1.3 Connection Pool Optimization Pattern

**Pattern**: HikariCP Default Configuration

**Purpose**: 데이터베이스 연결 최적화

**Configuration**:
```yaml
spring:
  datasource:
    hikari:
      maximum-pool-size: 10
      minimum-idle: 10
      connection-timeout: 30000
      idle-timeout: 600000
      max-lifetime: 1800000
```

**Rationale**: HikariCP 기본값 사용으로 자동 최적화

---

### 1.4 Synchronous Processing Pattern

**Pattern**: 모든 작업을 동기 처리

**Purpose**: 단순성 유지, 복잡도 감소

**Rationale**:
- 소규모 서비스로 비동기 처리 불필요
- 주문 상태 변경은 타이머 기반이지만 동기 처리
- 향후 확장 시 @Async 도입 고려

---

## 2. Security Patterns (보안 패턴)

### 2.1 JWT Authentication Pattern

**Pattern**: JWT Token + Spring Security Filter

**Purpose**: 관리자 인증 및 인가

**Implementation**:
```java
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    
    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                    HttpServletResponse response, 
                                    FilterChain filterChain) {
        String token = extractToken(request);
        
        if (token != null && jwtUtil.validateToken(token)) {
            Authentication auth = jwtUtil.getAuthentication(token);
            SecurityContextHolder.getContext().setAuthentication(auth);
        }
        
        filterChain.doFilter(request, response);
    }
}
```

**Token Storage**: Cookie (HttpOnly, Secure, SameSite=Strict)

**Token Structure**:
- Access Token: 8시간 유효
- Refresh Token: 16시간 유효
- Algorithm: RS256 (RSA with SHA-256)

---

### 2.2 Password Hashing Pattern

**Pattern**: BCrypt with Spring Security

**Purpose**: 비밀번호 안전 저장

**Implementation**:
```java
@Service
public class AuthService {
    
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    
    public void createAdmin(AdminRequest request) {
        String hashedPassword = passwordEncoder.encode(request.getPassword());
        Admin admin = Admin.builder()
            .username(request.getUsername())
            .passwordHash(hashedPassword)
            .build();
        adminRepository.save(admin);
    }
    
    public boolean verifyPassword(String rawPassword, String hashedPassword) {
        return passwordEncoder.matches(rawPassword, hashedPassword);
    }
}
```

**Configuration**: BCrypt strength 10 (기본값)

---

### 2.3 CORS Configuration Pattern

**Pattern**: Spring Web CORS Configuration

**Purpose**: Cross-Origin 요청 제어

**Implementation**:
```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("https://yourdomain.com")
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowedHeaders("Authorization", "Content-Type")
                .allowCredentials(true)
                .maxAge(3600);
    }
}
```

**Configuration**: 특정 Origin만 허용 (프로덕션 환경)

---

### 2.4 Input Validation Pattern

**Pattern**: Bean Validation (JSR-380)

**Purpose**: 입력 데이터 검증

**Implementation**:
```java
@RestController
@RequestMapping("/api/admin/menus")
public class MenuController {
    
    @PostMapping
    public ResponseEntity<ApiResponse> createMenu(@Valid @RequestBody MenuRequest request) {
        Menu menu = menuService.createMenu(request);
        return ResponseEntity.ok(ApiResponse.success(menu));
    }
}

public class MenuRequest {
    @NotBlank(message = "메뉴 이름은 필수입니다")
    @Size(max = 50, message = "메뉴 이름은 50자 이내여야 합니다")
    private String menuName;
    
    @NotNull(message = "가격은 필수입니다")
    @Min(value = 0, message = "가격은 0 이상이어야 합니다")
    private Integer price;
}
```

---

## 3. Resilience Patterns (복원력 패턴)

### 3.1 Circuit Breaker Pattern

**Pattern**: Resilience4j Circuit Breaker

**Purpose**: 데이터베이스 연결 장애 격리

**Implementation**:
```java
@Service
public class MenuService {
    
    @CircuitBreaker(name = "database", fallbackMethod = "getMenusFallback")
    public List<Menu> getMenus(UUID storeId) {
        return menuRepository.findByStoreId(storeId);
    }
    
    private List<Menu> getMenusFallback(UUID storeId, Exception e) {
        log.error("Database circuit breaker opened", e);
        throw new ServiceUnavailableException("서비스를 일시적으로 사용할 수 없습니다");
    }
}
```

**Configuration**:
```yaml
resilience4j:
  circuitbreaker:
    instances:
      database:
        failure-rate-threshold: 50
        wait-duration-in-open-state: 60s
        sliding-window-size: 10
        permitted-number-of-calls-in-half-open-state: 3
```

**Scope**: 데이터베이스 연결에만 적용

---

### 3.2 No Retry Pattern

**Pattern**: 재시도 없음

**Purpose**: 단순성 유지

**Rationale**:
- 대부분의 에러는 재시도로 해결되지 않음
- 클라이언트에서 수동 재시도 제공
- 불필요한 부하 방지

---

### 3.3 Timeout Pattern

**Pattern**: Spring Boot Default Timeout

**Purpose**: 무한 대기 방지

**Configuration**:
```yaml
spring:
  datasource:
    hikari:
      connection-timeout: 30000  # 30초
  mvc:
    async:
      request-timeout: 60000  # 60초
```

---

### 3.4 Fallback Pattern

**Pattern**: Circuit Breaker Fallback

**Purpose**: 장애 시 대체 응답 제공

**Implementation**: Circuit Breaker 패턴의 fallbackMethod 사용

---

## 4. Data Access Patterns (데이터 접근 패턴)

### 4.1 Repository Pattern

**Pattern**: Spring Data JPA Repository

**Purpose**: 데이터 접근 추상화

**Implementation**:
```java
@Repository
public interface MenuRepository extends JpaRepository<Menu, Long> {
    
    List<Menu> findByStoreIdAndCategoryId(UUID storeId, Long categoryId);
    
    @Query("SELECT m FROM Menu m WHERE m.storeId = :storeId AND m.isSoldOut = false")
    List<Menu> findAvailableMenus(@Param("storeId") UUID storeId);
    
    @EntityGraph(attributePaths = {"category"})
    List<Menu> findByStoreId(UUID storeId);
}
```

**Features**:
- Query Methods (자동 쿼리 생성)
- @Query (JPQL)
- @EntityGraph (N+1 해결)

---

### 4.2 Direct Entity Return Pattern

**Pattern**: Entity 직접 반환 (DTO 변환 없음)

**Purpose**: 개발 속도 향상, 복잡도 감소

**Implementation**:
```java
@RestController
@RequestMapping("/api/customer/menus")
public class MenuController {
    
    @GetMapping
    public ResponseEntity<ApiResponse> getMenus(@RequestParam UUID storeId) {
        List<Menu> menus = menuService.getMenus(storeId);
        return ResponseEntity.ok(ApiResponse.success(menus));
    }
}

@Entity
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Menu {
    // 필드 정의
    
    @JsonIgnore
    private String internalField;  // 민감 정보 제외
}
```

**Rationale**: 소규모 프로젝트로 DTO 오버헤드 불필요

---

### 4.3 Transaction Management Pattern

**Pattern**: @Transactional with REQUIRED Propagation

**Purpose**: 트랜잭션 일관성 보장

**Implementation**:
```java
@Service
@Transactional(readOnly = true)
public class OrderService {
    
    @Transactional
    public Order createOrder(OrderRequest request) {
        // 주문 생성 로직 (쓰기 작업)
        Order order = orderRepository.save(newOrder);
        orderItemRepository.saveAll(orderItems);
        return order;
    }
    
    public List<Order> getOrders(UUID sessionId) {
        // 읽기 전용 트랜잭션
        return orderRepository.findBySessionId(sessionId);
    }
}
```

**Configuration**:
- Default Propagation: REQUIRED
- Read-only: 읽기 전용 메서드에 적용

---

### 4.4 Pagination Pattern

**Pattern**: Spring Data Pageable

**Purpose**: 대량 데이터 조회 최적화

**Implementation**:
```java
@RestController
@RequestMapping("/api/admin/orders")
public class OrderController {
    
    @GetMapping("/history")
    public ResponseEntity<ApiResponse> getOrderHistory(
            @RequestParam Long tableId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        
        Pageable pageable = PageRequest.of(page, size, Sort.by("completedAt").descending());
        Page<Order> orders = orderService.getOrderHistory(tableId, pageable);
        
        return ResponseEntity.ok(ApiResponse.success(orders));
    }
}
```

---

### 4.5 Eager Fetch Strategy Pattern

**Pattern**: EAGER Fetch as Default

**Purpose**: 단순성 유지, N+1 문제 회피

**Implementation**:
```java
@Entity
public class Order {
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "table_id")
    private Table table;
    
    @OneToMany(mappedBy = "order", fetch = FetchType.EAGER)
    private List<OrderItem> orderItems;
}
```

**Rationale**: 소규모 데이터로 EAGER 사용 가능

---

## 5. Error Handling Patterns (에러 처리 패턴)

### 5.1 Global Exception Handler Pattern

**Pattern**: @ControllerAdvice + @ExceptionHandler

**Purpose**: 전역 에러 처리 및 표준화된 응답

**Implementation**:
```java
@ControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(MenuNotFoundException.class)
    public ResponseEntity<ApiResponse> handleMenuNotFound(MenuNotFoundException e) {
        ErrorResponse error = ErrorResponse.builder()
            .code("MENU_NOT_FOUND")
            .message(e.getMessage())
            .details("요청한 메뉴를 찾을 수 없습니다")
            .build();
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(ApiResponse.error(error));
    }
    
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse> handleGenericException(Exception e) {
        log.error("Unexpected error", e);
        ErrorResponse error = ErrorResponse.builder()
            .code("INTERNAL_SERVER_ERROR")
            .message("서버 내부 오류가 발생했습니다")
            .details(e.getMessage())
            .build();
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(ApiResponse.error(error));
    }
}
```

---

### 5.2 Domain-Specific Exception Pattern

**Pattern**: 도메인별 커스텀 예외 클래스

**Purpose**: 명확한 에러 구분 및 처리

**Implementation**:
```java
// Base Exception
public abstract class BusinessException extends RuntimeException {
    private final String errorCode;
    
    public BusinessException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }
}

// Domain Exceptions
public class MenuNotFoundException extends BusinessException {
    public MenuNotFoundException(Long menuId) {
        super("MENU_NOT_FOUND", "메뉴를 찾을 수 없습니다: " + menuId);
    }
}

public class OrderNotFoundException extends BusinessException {
    public OrderNotFoundException(Long orderId) {
        super("ORDER_NOT_FOUND", "주문을 찾을 수 없습니다: " + orderId);
    }
}

public class InvalidSessionException extends BusinessException {
    public InvalidSessionException(UUID sessionId) {
        super("INVALID_SESSION", "유효하지 않은 세션입니다: " + sessionId);
    }
}
```

**Exception Hierarchy**:
- BusinessException (Base)
  - MenuException
    - MenuNotFoundException
    - MenuSoldOutException
  - OrderException
    - OrderNotFoundException
    - InvalidOrderStatusException
  - AuthException
    - InvalidCredentialsException
    - ExpiredTokenException

---

### 5.3 Standardized Error Response Pattern

**Pattern**: 일관된 에러 응답 형식

**Purpose**: 클라이언트 에러 처리 단순화

**Implementation**:
```java
@Getter
@Builder
public class ApiResponse<T> {
    private boolean success;
    private T data;
    private ErrorResponse error;
    
    public static <T> ApiResponse<T> success(T data) {
        return ApiResponse.<T>builder()
            .success(true)
            .data(data)
            .error(null)
            .build();
    }
    
    public static <T> ApiResponse<T> error(ErrorResponse error) {
        return ApiResponse.<T>builder()
            .success(false)
            .data(null)
            .error(error)
            .build();
    }
}

@Getter
@Builder
public class ErrorResponse {
    private String code;
    private String message;
    private String details;
}
```

**Response Format**:
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "MENU_NOT_FOUND",
    "message": "메뉴를 찾을 수 없습니다",
    "details": "요청한 메뉴 ID: 123"
  }
}
```

---

### 5.4 Error Logging Pattern

**Pattern**: 모든 에러를 ERROR 레벨로 로깅

**Purpose**: 에러 추적 및 모니터링

**Implementation**:
```java
@ControllerAdvice
@Slf4j
public class GlobalExceptionHandler {
    
    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ApiResponse> handleBusinessException(BusinessException e) {
        log.error("Business exception: code={}, message={}", e.getErrorCode(), e.getMessage());
        // 에러 응답 반환
    }
    
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse> handleGenericException(Exception e) {
        log.error("Unexpected error", e);  // 스택 트레이스 포함
        // 에러 응답 반환
    }
}
```

**Log Format**:
```
[2026-03-11 10:30:45] [ERROR] [GlobalExceptionHandler] Business exception: code=MENU_NOT_FOUND, message=메뉴를 찾을 수 없습니다: 123
```

---

## Pattern Summary

### Performance Patterns (4)
1. Caching Pattern (Ehcache, TTL 5분)
2. N+1 Resolution Pattern (Fetch Join, Entity Graph, Batch Size)
3. Connection Pool Optimization (HikariCP 기본값)
4. Synchronous Processing (비동기 불필요)

### Security Patterns (4)
1. JWT Authentication Pattern (RS256, Cookie 저장)
2. Password Hashing Pattern (BCrypt strength 10)
3. CORS Configuration Pattern (특정 Origin만 허용)
4. Input Validation Pattern (Bean Validation)

### Resilience Patterns (4)
1. Circuit Breaker Pattern (데이터베이스 연결)
2. No Retry Pattern (재시도 없음)
3. Timeout Pattern (30초 연결 타임아웃)
4. Fallback Pattern (Circuit Breaker fallback)

### Data Access Patterns (5)
1. Repository Pattern (Spring Data JPA)
2. Direct Entity Return Pattern (DTO 없음)
3. Transaction Management Pattern (REQUIRED 전파)
4. Pagination Pattern (Spring Data Pageable)
5. Eager Fetch Strategy Pattern (EAGER 기본)

### Error Handling Patterns (4)
1. Global Exception Handler Pattern (@ControllerAdvice)
2. Domain-Specific Exception Pattern (도메인별 예외)
3. Standardized Error Response Pattern (일관된 형식)
4. Error Logging Pattern (모든 에러 ERROR 레벨)

**Total Patterns**: 21

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
