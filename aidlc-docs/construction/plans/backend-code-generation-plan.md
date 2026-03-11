# Backend Unit - Code Generation Plan

## Plan Overview

Backend Unit의 코드 생성 계획입니다. Spring Boot 3.2.x + MySQL 기반의 RESTful API 서버를 구축합니다.

**Approach**: Standard (Non-TDD)
**Technology Stack**: Java 17, Spring Boot 3.2.x, MySQL 8.0+, Maven

---

## Project Structure

```
backend/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── tableorder/
│   │   │           ├── TableOrderApplication.java
│   │   │           ├── domain/
│   │   │           │   ├── Store.java
│   │   │           │   ├── Table.java
│   │   │           │   ├── Category.java
│   │   │           │   ├── Menu.java
│   │   │           │   ├── Order.java
│   │   │           │   ├── OrderItem.java
│   │   │           │   ├── OrderStatusHistory.java
│   │   │           │   └── Admin.java
│   │   │           ├── repository/
│   │   │           │   ├── StoreRepository.java
│   │   │           │   ├── TableRepository.java
│   │   │           │   ├── CategoryRepository.java
│   │   │           │   ├── MenuRepository.java
│   │   │           │   ├── OrderRepository.java
│   │   │           │   ├── OrderItemRepository.java
│   │   │           │   ├── OrderStatusHistoryRepository.java
│   │   │           │   └── AdminRepository.java
│   │   │           ├── service/
│   │   │           │   ├── AuthService.java
│   │   │           │   ├── MenuService.java
│   │   │           │   ├── OrderService.java
│   │   │           │   └── TableService.java
│   │   │           ├── controller/
│   │   │           │   ├── CustomerController.java
│   │   │           │   └── AdminController.java
│   │   │           ├── dto/
│   │   │           │   ├── request/
│   │   │           │   └── response/
│   │   │           ├── security/
│   │   │           │   ├── JwtUtil.java
│   │   │           │   ├── JwtAuthenticationFilter.java
│   │   │           │   └── SecurityConfig.java
│   │   │           ├── exception/
│   │   │           │   ├── BusinessException.java
│   │   │           │   ├── GlobalExceptionHandler.java
│   │   │           │   └── domain/
│   │   │           ├── config/
│   │   │           │   ├── CacheConfig.java
│   │   │           │   ├── WebConfig.java
│   │   │           │   └── JpaConfig.java
│   │   │           ├── util/
│   │   │           │   ├── ApiResponse.java
│   │   │           │   └── ErrorResponse.java
│   │   │           └── scheduler/
│   │   │               └── OrderStatusScheduler.java
│   │   └── resources/
│   │       ├── application.yml
│   │       ├── application-dev.yml
│   │       ├── application-prod.yml
│   │       ├── ehcache.xml
│   │       └── logback-spring.xml
│   └── test/
│       └── java/
│           └── com/
│               └── tableorder/
├── pom.xml
└── README.md
```

---

## Execution Steps

### Step 1: Project Setup
- [ ] Create Maven project structure
- [ ] Generate pom.xml with dependencies
- [ ] Create application.yml configuration
- [ ] Create README.md

### Step 2: Domain Layer (Entities)
- [ ] Create Store entity
- [ ] Create Table entity (SAMPLE - Will be generated)
- [ ] Create Category entity
- [ ] Create Menu entity (SAMPLE - Will be generated)
- [ ] Create Order entity
- [ ] Create OrderItem entity
- [ ] Create OrderStatusHistory entity
- [ ] Create Admin entity

### Step 3: Repository Layer
- [ ] Create StoreRepository
- [ ] Create TableRepository
- [ ] Create CategoryRepository
- [ ] Create MenuRepository (SAMPLE - Will be generated)
- [ ] Create OrderRepository
- [ ] Create OrderItemRepository
- [ ] Create OrderStatusHistoryRepository
- [ ] Create AdminRepository

### Step 4: Service Layer
- [ ] Create AuthService
- [ ] Create MenuService (SAMPLE - Will be generated)
- [ ] Create OrderService
- [ ] Create TableService

### Step 5: Controller Layer
- [ ] Create CustomerController (SAMPLE - Will be generated)
- [ ] Create AdminController

### Step 6: DTO Layer
- [ ] Create Request DTOs (LoginRequest, MenuRequest, OrderRequest, etc.)
- [ ] Create Response DTOs (MenuResponse, OrderResponse, etc.)

### Step 7: Security Layer
- [ ] Create JwtUtil
- [ ] Create JwtAuthenticationFilter
- [ ] Create SecurityConfig

### Step 8: Exception Handling
- [ ] Create BusinessException (base)
- [ ] Create domain-specific exceptions
- [ ] Create GlobalExceptionHandler

### Step 9: Configuration
- [ ] Create CacheConfig (Ehcache)
- [ ] Create WebConfig (CORS)
- [ ] Create JpaConfig (Auditing)

### Step 10: Utility Components
- [ ] Create ApiResponse wrapper
- [ ] Create ErrorResponse
- [ ] Create OrderStatusScheduler

### Step 11: Resources
- [ ] Create ehcache.xml
- [ ] Create logback-spring.xml
- [ ] Create application-dev.yml
- [ ] Create application-prod.yml

### Step 12: Documentation
- [ ] Update README.md with setup instructions
- [ ] Document API endpoints
- [ ] Document configuration

---

## Files to Generate (Core Files Only)

### Priority 1: Project Structure & Configuration
1. `pom.xml` - Maven dependencies
2. `src/main/resources/application.yml` - Main configuration
3. `src/main/resources/ehcache.xml` - Cache configuration
4. `src/main/java/com/tableorder/TableOrderApplication.java` - Main application

### Priority 2: Sample Domain & Repository
5. `src/main/java/com/tableorder/domain/Menu.java` - Sample entity
6. `src/main/java/com/tableorder/repository/MenuRepository.java` - Sample repository

### Priority 3: Sample Service & Controller
7. `src/main/java/com/tableorder/service/MenuService.java` - Sample service
8. `src/main/java/com/tableorder/controller/CustomerController.java` - Sample controller

### Priority 4: Utility & Configuration
9. `src/main/java/com/tableorder/util/ApiResponse.java` - Response wrapper
10. `src/main/java/com/tableorder/config/WebConfig.java` - CORS configuration

---

## Remaining Files (Documented Only)

나머지 파일들은 생성된 샘플을 참고하여 동일한 패턴으로 구현하시면 됩니다:

- 7개 추가 엔티티 (Store, Table, Category, Order, OrderItem, OrderStatusHistory, Admin)
- 7개 추가 Repository
- 3개 추가 Service (AuthService, OrderService, TableService)
- 1개 추가 Controller (AdminController)
- 20+ DTO 클래스
- Security 컴포넌트 (JWT, Filter, Config)
- Exception 클래스들
- 추가 Configuration 클래스들

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 계획 수립 완료
