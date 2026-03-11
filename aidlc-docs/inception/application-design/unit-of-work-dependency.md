# Unit of Work Dependencies

## Dependency Matrix

| From Unit | To Unit | Dependency Type | Description |
|-----------|---------|-----------------|-------------|
| Frontend | Backend | API Dependency | Frontend는 Backend REST API에 의존 |
| Backend | Database | Data Dependency | Backend는 관계형 데이터베이스에 의존 |
| Backend | File System | Storage Dependency | Backend는 파일 시스템에 이미지 저장 |

---

## Dependency Details

### 1. Frontend → Backend (API Dependency)

**Dependency Type**: Runtime Dependency

**Communication Protocol**: HTTP/HTTPS (REST API)

**Data Format**: JSON

**API Endpoints**:

#### Customer APIs
- `POST /api/customer/login`: 테이블 로그인
- `GET /api/customer/menus`: 메뉴 목록 조회
- `GET /api/customer/menus/{categoryId}`: 카테고리별 메뉴 조회
- `POST /api/customer/orders`: 주문 생성
- `GET /api/customer/orders`: 주문 내역 조회

#### Admin APIs
- `POST /api/admin/login`: 관리자 로그인
- `GET /api/admin/orders`: 주문 목록 조회
- `PUT /api/admin/orders/{orderId}/status`: 주문 상태 변경
- `DELETE /api/admin/orders/{orderId}`: 주문 삭제
- `POST /api/admin/tables/{tableId}/complete`: 테이블 세션 종료
- `GET /api/admin/tables/{tableId}/history`: 과거 주문 내역 조회
- `GET /api/admin/menus`: 메뉴 목록 조회
- `POST /api/admin/menus`: 메뉴 생성
- `PUT /api/admin/menus/{menuId}`: 메뉴 수정
- `DELETE /api/admin/menus/{menuId}`: 메뉴 삭제
- `PUT /api/admin/menus/{menuId}/soldout`: 메뉴 품절 설정

**Error Handling**:
- Backend는 HTTP 상태 코드로 에러 표시
- Frontend는 상태 코드에 따라 적절한 에러 메시지 표시

**Authentication**:
- Customer: 테이블 로그인 후 세션 정보 사용
- Admin: JWT 토큰 기반 인증 (Authorization 헤더)

---

### 2. Backend → Database (Data Dependency)

**Dependency Type**: Runtime Dependency

**Database Type**: 관계형 데이터베이스 (PostgreSQL 또는 MySQL)

**Connection**: JDBC

**ORM**: Spring Data JPA

**Tables**:
- stores: 매장 정보
- tables: 테이블 정보
- menus: 메뉴 정보
- categories: 카테고리 정보
- orders: 주문 정보
- order_items: 주문 항목 정보
- order_history: 주문 이력 정보
- admins: 관리자 정보

**Transaction Management**:
- Spring @Transactional 어노테이션 사용
- Service 레이어에서 트랜잭션 관리

---

### 3. Backend → File System (Storage Dependency)

**Dependency Type**: Runtime Dependency

**Storage Location**: 로컬 파일 시스템

**File Types**: 이미지 파일 (jpg, png, gif)

**Storage Path**: `uploads/menu-images/`

**Access Pattern**:
- Backend가 파일 저장 및 경로 반환
- Frontend는 파일 경로로 이미지 접근

---

## Dependency Flow Diagrams

### Customer Order Creation Flow

```
Customer UI (Frontend)
  ↓ HTTP POST /api/customer/orders
Backend API (CustomerController)
  ↓
OrderService
  ↓
OrderRepository
  ↓
Database (orders, order_items tables)
  ↓
Return Order Entity
  ↓
Backend API Response (JSON)
  ↓
Customer UI (Frontend)
```

---

### Admin Menu Management Flow

```
Admin UI (Frontend)
  ↓ HTTP POST /api/admin/menus (with image file)
Backend API (AdminController)
  ↓
MenuService
  ↓
├─ FileStorageService → File System (save image)
└─ MenuRepository → Database (save menu info)
  ↓
Return Menu Entity
  ↓
Backend API Response (JSON)
  ↓
Admin UI (Frontend)
```

---

### Real-time Order Monitoring Flow

```
Admin UI (Frontend)
  ↓ Polling: HTTP GET /api/admin/orders (every 2-5 seconds)
Backend API (AdminController)
  ↓
OrderService
  ↓
OrderRepository
  ↓
Database (orders table)
  ↓
Return List<Order>
  ↓
Backend API Response (JSON)
  ↓
Admin UI (Frontend) - Update display
```

---

## Shared Data Models

### Request/Response DTOs

Frontend와 Backend 간 공유되는 데이터 구조:

#### TableLoginRequest
```json
{
  "storeId": "uuid",
  "tableNumber": "string",
  "password": "string"
}
```

#### AdminLoginRequest
```json
{
  "storeId": "uuid",
  "username": "string",
  "password": "string"
}
```

#### CreateOrderRequest
```json
{
  "storeId": "uuid",
  "tableId": "string",
  "sessionId": "string",
  "items": [
    {
      "menuId": "string",
      "menuName": "string",
      "quantity": number,
      "unitPrice": number
    }
  ],
  "totalAmount": number
}
```

#### OrderResponse
```json
{
  "orderId": "string",
  "orderNumber": "string",
  "storeId": "uuid",
  "tableId": "string",
  "sessionId": "string",
  "items": [
    {
      "menuId": "string",
      "menuName": "string",
      "quantity": number,
      "unitPrice": number,
      "subtotal": number
    }
  ],
  "totalAmount": number,
  "orderStatus": "PENDING|PREPARING|COMPLETED",
  "createdAt": "ISO 8601 timestamp"
}
```

#### MenuResponse
```json
{
  "menuId": "string",
  "menuName": "string",
  "price": number,
  "description": "string",
  "imagePath": "string",
  "parentCategoryId": "string",
  "childCategoryId": "string",
  "isSoldOut": boolean,
  "displayOrder": number
}
```

---

## Integration Points

### 1. API Contract
- Frontend와 Backend는 REST API 계약을 준수
- JSON 형식으로 데이터 교환
- HTTP 상태 코드로 결과 표시

### 2. Authentication
- Customer: 테이블 로그인 후 세션 정보 (Cookie)
- Admin: JWT 토큰 (Authorization: Bearer {token})

### 3. Error Handling
- Backend는 표준 에러 응답 형식 사용
- Frontend는 에러 코드에 따라 적절한 메시지 표시

### 4. CORS Configuration
- Backend는 Frontend 도메인에서의 요청 허용
- Spring Boot CORS 설정 필요

---

## Dependency Management

### Build-time Dependencies
- **Frontend**: None (Vanilla JavaScript)
- **Backend**: Maven dependencies (Spring Boot, JPA, JWT, etc.)

### Runtime Dependencies
- **Frontend → Backend**: API availability
- **Backend → Database**: Database connection
- **Backend → File System**: Write permissions

### Development Dependencies
- **Frontend**: 브라우저 (Chrome, Firefox, etc.)
- **Backend**: JDK 17+, Maven, Database (PostgreSQL/MySQL)

---

## Deployment Dependencies

### Frontend Deployment Requirements
- 웹 서버 (Apache, Nginx) 또는 Spring Boot static folder
- Backend API 접근 가능

### Backend Deployment Requirements
- JRE 17+
- 데이터베이스 서버 (PostgreSQL/MySQL)
- 파일 저장 공간
- 네트워크 포트 (기본 8080)

---

## Testing Dependencies

### Frontend Testing
- Backend API (또는 Mock API)
- 브라우저

### Backend Testing
- In-memory H2 database (단위 테스트)
- PostgreSQL/MySQL (통합 테스트)

### Integration Testing
- Frontend + Backend + Database
- E2E 테스트 도구 (선택사항)

---

## Dependency Risks and Mitigation

### Risk 1: Backend API Unavailability
**Impact**: Frontend 기능 불가
**Mitigation**: 
- Backend 안정성 확보
- 에러 메시지 표시
- 재시도 로직 구현

### Risk 2: Database Connection Failure
**Impact**: Backend 기능 불가
**Mitigation**:
- Connection pool 설정
- 재연결 로직
- 에러 로깅

### Risk 3: File System Full
**Impact**: 이미지 업로드 실패
**Mitigation**:
- 디스크 공간 모니터링
- 파일 크기 제한
- 에러 처리

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11
