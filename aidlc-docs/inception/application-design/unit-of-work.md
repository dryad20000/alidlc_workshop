# Unit of Work Definitions

## Overview

테이블오더 서비스는 2개의 작업 단위(Unit of Work)로 분해됩니다:
1. **Frontend Unit**: 고객용 및 관리자용 사용자 인터페이스
2. **Backend Unit**: 비즈니스 로직 및 데이터 관리

---

## Unit 1: Frontend

### Unit Information
- **Unit Name**: Frontend
- **Technology Stack**: Vanilla JavaScript, HTML5, CSS3
- **Deployment**: Static file hosting (웹 서버)
- **Primary Responsibility**: 사용자 인터페이스 및 사용자 경험

### Scope
- 고객용 UI (Customer Interface)
- 관리자용 UI (Admin Interface)
- API 통신 로직
- 클라이언트 측 상태 관리
- 로컬 데이터 저장 (LocalStorage, Cookie)

### Components
1. **Customer UI Components**:
   - LoginComponent: 테이블 자동 로그인
   - MenuComponent: 메뉴 조회 및 탐색
   - CartComponent: 장바구니 관리
   - OrderComponent: 주문 생성 및 내역 조회

2. **Admin UI Components**:
   - AdminLoginComponent: 관리자 인증
   - OrderMonitorComponent: 실시간 주문 모니터링
   - TableManagementComponent: 테이블 관리
   - MenuManagementComponent: 메뉴 관리

3. **Shared Components**:
   - API Client: HTTP 요청 처리
   - Polling Service: 주문 업데이트 Polling
   - File Upload Service: 이미지 업로드

### Responsibilities
- 사용자 입력 수집 및 검증
- 백엔드 API 호출
- 응답 데이터 렌더링
- 클라이언트 측 상태 관리 (장바구니, 로그인 정보)
- 사용자 경험 최적화 (로딩 상태, 에러 메시지)

### External Dependencies
- Backend API (REST endpoints)
- 브라우저 API (LocalStorage, Cookie, Fetch)

### Code Organization (Greenfield)

```
frontend/
├── index.html                 # 고객용 메인 페이지
├── admin.html                 # 관리자용 메인 페이지
├── css/
│   ├── customer.css          # 고객용 스타일
│   ├── admin.css             # 관리자용 스타일
│   └── common.css            # 공통 스타일
├── js/
│   ├── customer/
│   │   ├── LoginComponent.js
│   │   ├── MenuComponent.js
│   │   ├── CartComponent.js
│   │   └── OrderComponent.js
│   ├── admin/
│   │   ├── AdminLoginComponent.js
│   │   ├── OrderMonitorComponent.js
│   │   ├── TableManagementComponent.js
│   │   └── MenuManagementComponent.js
│   ├── shared/
│   │   ├── ApiClient.js
│   │   ├── PollingService.js
│   │   └── FileUploadService.js
│   └── utils/
│       ├── storage.js         # LocalStorage/Cookie 유틸리티
│       └── validation.js      # 입력 검증 유틸리티
└── assets/
    └── images/                # 정적 이미지
```

---

## Unit 2: Backend

### Unit Information
- **Unit Name**: Backend
- **Technology Stack**: Java 17+, Spring Boot 3.x, Spring Data JPA
- **Database**: PostgreSQL 또는 MySQL
- **Deployment**: Spring Boot JAR (로컬 서버)
- **Primary Responsibility**: 비즈니스 로직 및 데이터 관리

### Scope
- RESTful API 제공
- 비즈니스 로직 처리
- 데이터베이스 관리
- 인증 및 인가 (JWT)
- 파일 저장 (메뉴 이미지)
- 로깅 및 에러 처리

### Components
1. **Controller Layer**:
   - CustomerController: 고객용 API endpoints
   - AdminController: 관리자용 API endpoints

2. **Service Layer**:
   - AuthService: 인증 및 인가
   - MenuService: 메뉴 관리
   - OrderService: 주문 처리
   - TableService: 테이블 관리

3. **Repository Layer**:
   - StoreRepository
   - TableRepository
   - MenuRepository
   - CategoryRepository
   - OrderRepository
   - OrderItemRepository
   - OrderHistoryRepository
   - AdminRepository

4. **Domain Layer (Entities)**:
   - Store, Table, Menu, Category
   - Order, OrderItem, OrderHistory
   - Admin

5. **Utility Layer**:
   - JwtUtil: JWT 토큰 생성 및 검증
   - FileStorageService: 파일 저장 및 관리
   - PasswordEncoder: 비밀번호 해싱

### Responsibilities
- API 요청 처리 및 응답 생성
- 비즈니스 규칙 적용 및 검증
- 데이터베이스 CRUD 작업
- 트랜잭션 관리
- 인증 토큰 생성 및 검증
- 파일 업로드 및 저장
- 에러 처리 및 로깅

### External Dependencies
- 관계형 데이터베이스 (PostgreSQL/MySQL)
- 파일 시스템 (이미지 저장)

### Code Organization (Greenfield)

```
backend/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── tableorder/
│   │   │           ├── TableOrderApplication.java
│   │   │           ├── controller/
│   │   │           │   ├── CustomerController.java
│   │   │           │   └── AdminController.java
│   │   │           ├── service/
│   │   │           │   ├── AuthService.java
│   │   │           │   ├── MenuService.java
│   │   │           │   ├── OrderService.java
│   │   │           │   └── TableService.java
│   │   │           ├── repository/
│   │   │           │   ├── StoreRepository.java
│   │   │           │   ├── TableRepository.java
│   │   │           │   ├── MenuRepository.java
│   │   │           │   ├── CategoryRepository.java
│   │   │           │   ├── OrderRepository.java
│   │   │           │   ├── OrderItemRepository.java
│   │   │           │   ├── OrderHistoryRepository.java
│   │   │           │   └── AdminRepository.java
│   │   │           ├── entity/
│   │   │           │   ├── Store.java
│   │   │           │   ├── Table.java
│   │   │           │   ├── Menu.java
│   │   │           │   ├── Category.java
│   │   │           │   ├── Order.java
│   │   │           │   ├── OrderItem.java
│   │   │           │   ├── OrderHistory.java
│   │   │           │   └── Admin.java
│   │   │           ├── dto/
│   │   │           │   ├── request/
│   │   │           │   │   ├── TableLoginRequest.java
│   │   │           │   │   ├── AdminLoginRequest.java
│   │   │           │   │   ├── CreateOrderRequest.java
│   │   │           │   │   ├── CreateMenuRequest.java
│   │   │           │   │   └── UpdateOrderStatusRequest.java
│   │   │           │   └── response/
│   │   │           │       ├── LoginResponse.java
│   │   │           │       ├── MenuResponse.java
│   │   │           │       ├── OrderResponse.java
│   │   │           │       └── OrderHistoryResponse.java
│   │   │           ├── util/
│   │   │           │   ├── JwtUtil.java
│   │   │           │   └── FileStorageService.java
│   │   │           ├── config/
│   │   │           │   ├── SecurityConfig.java
│   │   │           │   ├── JwtAuthenticationFilter.java
│   │   │           │   └── WebConfig.java
│   │   │           └── exception/
│   │   │               ├── GlobalExceptionHandler.java
│   │   │               ├── EntityNotFoundException.java
│   │   │               ├── ValidationException.java
│   │   │               └── AuthenticationException.java
│   │   └── resources/
│   │       ├── application.properties
│   │       ├── application-dev.properties
│   │       └── logback.xml
│   └── test/
│       └── java/
│           └── com/
│               └── tableorder/
│                   ├── service/
│                   │   ├── AuthServiceTest.java
│                   │   ├── MenuServiceTest.java
│                   │   ├── OrderServiceTest.java
│                   │   └── TableServiceTest.java
│                   └── repository/
│                       ├── OrderRepositoryTest.java
│                       └── MenuRepositoryTest.java
├── pom.xml                    # Maven 설정
└── README.md
```

---

## Unit Comparison

| Aspect | Frontend Unit | Backend Unit |
|--------|--------------|--------------|
| **Technology** | Vanilla JavaScript | Java + Spring Boot |
| **Primary Role** | UI/UX | Business Logic |
| **Deployment** | Static files | Spring Boot JAR |
| **Data Storage** | LocalStorage, Cookie | Database |
| **Communication** | HTTP Client | HTTP Server |
| **Testing** | Manual/Browser testing | JUnit unit tests |
| **Build Tool** | None (or npm for bundling) | Maven |

---

## Development Strategy

### Parallel Development
Frontend와 Backend는 독립적으로 개발 가능:
- **Frontend**: Mock API 또는 Backend API 사용
- **Backend**: API 테스트 도구 (Postman, curl) 사용

### Integration Points
- REST API endpoints
- JSON 데이터 형식
- HTTP 상태 코드
- 에러 응답 형식

### Testing Strategy
- **Frontend**: 브라우저 테스트, 수동 테스트
- **Backend**: 단위 테스트 (JUnit), API 테스트
- **Integration**: E2E 테스트 (Frontend + Backend)

---

## Deployment Strategy

### Frontend Deployment
1. 정적 파일을 웹 서버에 배포 (Apache, Nginx)
2. 또는 Backend와 함께 Spring Boot의 static 폴더에 배포

### Backend Deployment
1. Maven으로 JAR 파일 빌드
2. 로컬 서버에서 `java -jar` 명령으로 실행
3. 데이터베이스 연결 설정 (application.properties)

### Combined Deployment (Option)
- Backend의 `src/main/resources/static/` 폴더에 Frontend 파일 배치
- 단일 Spring Boot 애플리케이션으로 배포

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**총 Unit 수**: 2 (Frontend, Backend)
