# Backend Unit - Logical Components

## Overview

Backend Unit의 NFR 패턴을 구현하기 위한 논리적 컴포넌트를 정의합니다. 각 컴포넌트는 특정 NFR 요구사항을 충족하기 위해 설계되었습니다.

---

## 1. JWT Utility Component

### Purpose
JWT 토큰 생성, 검증, 파싱을 담당하는 유틸리티 컴포넌트

### Responsibilities
- JWT Access Token 생성
- JWT Refresh Token 생성
- JWT 토큰 검증 (서명, 만료 시간)
- JWT 토큰에서 사용자 정보 추출
- RS256 알고리즘 사용 (비대칭 키)

### Interface
```java
public interface JwtUtil {
    String generateAccessToken(Admin admin);
    String generateRefreshToken(Admin admin);
    boolean validateToken(String token);
    Authentication getAuthentication(String token);
    UUID getStoreId(String token);
    Long getAdminId(String token);
}
```

### Implementation Details
- Algorithm: RS256 (RSA with SHA-256)
- Access Token Expiration: 8시간
- Refresh Token Expiration: 16시간
- Private Key: 파일 시스템 또는 환경 변수
- Public Key: 파일 시스템 또는 환경 변수

---

## 2. Cache Manager Component

### Purpose
캐시 관리 및 Eviction을 담당하는 컴포넌트

### Responsibilities
- 캐시 데이터 조회
- 캐시 데이터 저장
- 캐시 Eviction (TTL 만료 시)
- 캐시 통계 조회

### Interface
```java
public interface CacheManager {
    <T> T get(String cacheName, String key, Class<T> type);
    void put(String cacheName, String key, Object value);
    void evict(String cacheName, String key);
    void evictAll(String cacheName);
    CacheStatistics getStatistics(String cacheName);
}
```

### Implementation Details
- Cache Provider: Ehcache
- Cache Names: `menus`, `categories`
- TTL: 5분
- Eviction Policy: TTL 만료 시에만 삭제
- Max Entries: 1000 (menus), 100 (categories)

---

## 3. Global Exception Handler Component

### Purpose
전역 에러 처리 및 표준화된 에러 응답 생성

### Responsibilities
- 모든 예외 처리
- 표준화된 에러 응답 생성
- 에러 로깅
- HTTP 상태 코드 매핑

### Interface
```java
@ControllerAdvice
public class GlobalExceptionHandler {
    ResponseEntity<ApiResponse> handleBusinessException(BusinessException e);
    ResponseEntity<ApiResponse> handleValidationException(MethodArgumentNotValidException e);
    ResponseEntity<ApiResponse> handleGenericException(Exception e);
}
```

### Implementation Details
- BusinessException → 400/404 (도메인별)
- ValidationException → 400
- Generic Exception → 500
- 모든 에러 ERROR 레벨 로깅

---

## 4. Audit Logger Component

### Purpose
API 요청/응답 및 중요 이벤트 로깅

### Responsibilities
- API 요청 로깅 (URL, Method, Parameters)
- API 응답 로깅 (Status Code, Response Time)
- 비즈니스 이벤트 로깅 (주문 생성, 메뉴 수정 등)
- 에러 로깅


### Interface
```java
public interface AuditLogger {
    void logRequest(HttpServletRequest request);
    void logResponse(HttpServletResponse response, long responseTime);
    void logBusinessEvent(String eventType, String eventData);
    void logError(Exception e, String context);
}
```

### Implementation Details
- Log Format: `[timestamp] [level] [class] message`
- Log File: `/logs/application-{date}.log`
- Log Rotation: Daily
- Log Retention: 30일

---

## 5. Password Encoder Component

### Purpose
비밀번호 해싱 및 검증

### Responsibilities
- 비밀번호 해싱 (BCrypt)
- 비밀번호 검증
- Salt 자동 생성

### Interface
```java
public interface PasswordEncoder {
    String encode(String rawPassword);
    boolean matches(String rawPassword, String encodedPassword);
}
```

### Implementation Details
- Algorithm: BCrypt
- Strength: 10 (기본값)
- Hashing Time: 약 100ms

---

## 6. API Response Builder Component

### Purpose
표준화된 API 응답 생성

### Responsibilities
- 성공 응답 생성
- 에러 응답 생성
- 페이지네이션 응답 생성

### Interface
```java
public class ApiResponseBuilder {
    public static <T> ApiResponse<T> success(T data);
    public static <T> ApiResponse<T> error(ErrorResponse error);
    public static <T> ApiResponse<Page<T>> page(Page<T> page);
}
```

### Implementation Details
- Success Response: `{success: true, data: {...}, error: null}`
- Error Response: `{success: false, data: null, error: {...}}`

---

## 7. Circuit Breaker Component

### Purpose
데이터베이스 연결 장애 격리

### Responsibilities
- Circuit 상태 관리 (CLOSED, OPEN, HALF_OPEN)
- Failure Rate 계산
- Fallback 실행

### Interface
```java
@CircuitBreaker(name = "database", fallbackMethod = "fallback")
public interface CircuitBreakerService {
    <T> T execute(Supplier<T> supplier);
}
```

### Implementation Details
- Failure Rate Threshold: 50%
- Wait Duration in Open State: 60초
- Sliding Window Size: 10

---

## 8. Validation Component

### Purpose
입력 데이터 검증

### Responsibilities
- Bean Validation 수행
- 커스텀 검증 로직
- 검증 에러 메시지 생성

### Interface
```java
public interface ValidationService {
    void validate(Object object);
    void validateMenuRequest(MenuRequest request);
    void validateOrderRequest(OrderRequest request);
}
```

### Implementation Details
- Framework: Bean Validation (JSR-380)
- Annotations: @NotNull, @NotBlank, @Size, @Min, @Max
- Custom Validators: 비즈니스 규칙 검증

---

## 9. Transaction Manager Component

### Purpose
트랜잭션 관리 및 롤백 처리

### Responsibilities
- 트랜잭션 시작/커밋/롤백
- 트랜잭션 전파 관리
- 읽기 전용 트랜잭션 최적화

### Interface
```java
@Transactional
public interface TransactionService {
    <T> T executeInTransaction(Supplier<T> supplier);
    <T> T executeReadOnly(Supplier<T> supplier);
}
```

### Implementation Details
- Propagation: REQUIRED (기본값)
- Isolation: READ_COMMITTED (기본값)
- Read-only Optimization: 읽기 전용 메서드에 적용

---

## 10. Order Status Scheduler Component

### Purpose
주문 상태 자동 변경 (타이머 기반)

### Responsibilities
- PREPARING → COMPLETED 자동 전이 (5분 후)
- 주문 상태 이력 저장
- 스케줄링 관리

### Interface
```java
@Component
public class OrderStatusScheduler {
    @Scheduled(fixedDelay = 60000)  // 1분마다 실행
    void updateOrderStatus();
}
```

### Implementation Details
- Scheduling: @Scheduled (Spring)
- Interval: 1분마다 실행
- Logic: PREPARING 상태이고 5분 경과한 주문을 COMPLETED로 변경

---

## Component Dependency Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Controller Layer                      │
│  (CustomerController, AdminController)                       │
└────────────┬────────────────────────────────────────────────┘
             │
             ├─> JWT Utility (인증)
             ├─> API Response Builder (응답 생성)
             ├─> Validation Component (입력 검증)
             │
             v
┌─────────────────────────────────────────────────────────────┐
│                        Service Layer                         │
│  (MenuService, OrderService, AuthService, TableService)      │
└────────────┬────────────────────────────────────────────────┘
             │
             ├─> Cache Manager (캐싱)
             ├─> Circuit Breaker (장애 격리)
             ├─> Transaction Manager (트랜잭션)
             ├─> Password Encoder (비밀번호)
             ├─> Audit Logger (로깅)
             │
             v
┌─────────────────────────────────────────────────────────────┐
│                      Repository Layer                        │
│  (MenuRepository, OrderRepository, etc.)                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    Background Components                     │
│  (Order Status Scheduler)                                    │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    Global Components                         │
│  (Global Exception Handler)                                  │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Summary

| Component | Purpose | Technology |
|-----------|---------|------------|
| JWT Utility | JWT 토큰 관리 | JJWT, RS256 |
| Cache Manager | 캐시 관리 | Ehcache |
| Global Exception Handler | 전역 에러 처리 | @ControllerAdvice |
| Audit Logger | 로깅 | Logback, SLF4J |
| Password Encoder | 비밀번호 해싱 | BCrypt |
| API Response Builder | 응답 표준화 | Custom |
| Circuit Breaker | 장애 격리 | Resilience4j |
| Validation Component | 입력 검증 | Bean Validation |
| Transaction Manager | 트랜잭션 관리 | Spring @Transactional |
| Order Status Scheduler | 주문 상태 자동 변경 | Spring @Scheduled |

**Total Components**: 10

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
