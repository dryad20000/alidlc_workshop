# Application Components

## Component Architecture Overview

테이블오더 서비스는 Layered Architecture를 따르며, 다음과 같은 계층으로 구성됩니다:

1. **Presentation Layer**: Controller (REST API endpoints)
2. **Service Layer**: Business logic orchestration
3. **Repository Layer**: Data access
4. **Domain Layer**: Entity models

---

## Frontend Components (Vanilla JavaScript)

### 1. Customer UI Components

#### 1.1 LoginComponent
**Purpose**: 테이블 자동 로그인 처리

**Responsibilities**:
- Cookie에서 로그인 정보 읽기
- 자동 로그인 수행
- 로그인 실패 시 초기 설정 화면 표시

**Interface**:
- `autoLogin()`: 자동 로그인 시도
- `saveLoginInfo(storeId, tableNumber, password)`: 로그인 정보 저장

---

#### 1.2 MenuComponent
**Purpose**: 메뉴 조회 및 표시

**Responsibilities**:
- 카테고리별 메뉴 목록 조회
- 메뉴 카드 렌더링
- 메뉴 상세 정보 표시

**Interface**:
- `loadMenus(categoryId)`: 카테고리별 메뉴 로드
- `renderMenuCards(menus)`: 메뉴 카드 렌더링
- `showMenuDetail(menuId)`: 메뉴 상세 정보 표시

---

#### 1.3 CartComponent
**Purpose**: 장바구니 관리

**Responsibilities**:
- 장바구니에 메뉴 추가/삭제
- 수량 조절
- 총 금액 계산
- LocalStorage에 장바구니 저장

**Interface**:
- `addToCart(menuId, quantity)`: 장바구니에 메뉴 추가
- `removeFromCart(menuId)`: 장바구니에서 메뉴 제거
- `updateQuantity(menuId, quantity)`: 수량 변경
- `calculateTotal()`: 총 금액 계산
- `clearCart()`: 장바구니 비우기
- `saveToLocalStorage()`: LocalStorage에 저장
- `loadFromLocalStorage()`: LocalStorage에서 로드

---

#### 1.4 OrderComponent
**Purpose**: 주문 생성 및 조회

**Responsibilities**:
- 주문 생성
- 주문 내역 조회
- 주문 상태 표시

**Interface**:
- `createOrder(cartItems)`: 주문 생성
- `getOrderHistory()`: 주문 내역 조회
- `renderOrderList(orders)`: 주문 목록 렌더링
- `showOrderDetail(orderId)`: 주문 상세 정보 표시

---

### 2. Admin UI Components

#### 2.1 AdminLoginComponent
**Purpose**: 관리자 인증

**Responsibilities**:
- 관리자 로그인 처리
- JWT 토큰 저장
- 세션 관리

**Interface**:
- `login(storeId, username, password)`: 로그인 수행
- `saveToken(token)`: JWT 토큰 저장
- `getToken()`: 저장된 토큰 조회
- `logout()`: 로그아웃

---

#### 2.2 OrderMonitorComponent
**Purpose**: 실시간 주문 모니터링

**Responsibilities**:
- 테이블별 주문 목록 표시
- Polling으로 주문 업데이트
- 신규 주문 강조 표시
- 주문 상태 변경

**Interface**:
- `loadOrders()`: 주문 목록 로드
- `startPolling()`: Polling 시작
- `stopPolling()`: Polling 중지
- `renderTableGrid(tables)`: 테이블 그리드 렌더링
- `highlightNewOrder(orderId)`: 신규 주문 강조
- `updateOrderStatus(orderId, status)`: 주문 상태 변경

---

#### 2.3 TableManagementComponent
**Purpose**: 테이블 관리

**Responsibilities**:
- 테이블 세션 관리
- 주문 삭제
- 과거 주문 내역 조회

**Interface**:
- `deleteOrder(orderId)`: 주문 삭제
- `completeTableSession(tableId)`: 테이블 세션 종료
- `getOrderHistory(tableId, dateFilter)`: 과거 주문 내역 조회
- `renderOrderHistory(orders)`: 과거 주문 렌더링

---

#### 2.4 MenuManagementComponent
**Purpose**: 메뉴 관리

**Responsibilities**:
- 메뉴 CRUD 작업
- 메뉴 품절 처리
- 메뉴 순서 조정

**Interface**:
- `createMenu(menuData)`: 메뉴 생성
- `updateMenu(menuId, menuData)`: 메뉴 수정
- `deleteMenu(menuId)`: 메뉴 삭제
- `toggleSoldOut(menuId)`: 품절 설정/해제
- `updateMenuOrder(menuId, newOrder)`: 메뉴 순서 변경
- `uploadMenuImage(file)`: 메뉴 이미지 업로드

---

## Backend Components (Java + Spring Boot)

### 3. Controller Layer

#### 3.1 CustomerController
**Purpose**: 고객용 API endpoints

**Responsibilities**:
- 고객 로그인 처리
- 메뉴 조회 API
- 주문 생성 API
- 주문 내역 조회 API

**Endpoints**:
- `POST /api/customer/login`: 테이블 로그인
- `GET /api/customer/menus`: 메뉴 목록 조회
- `GET /api/customer/menus/{categoryId}`: 카테고리별 메뉴 조회
- `POST /api/customer/orders`: 주문 생성
- `GET /api/customer/orders`: 주문 내역 조회

---

#### 3.2 AdminController
**Purpose**: 관리자용 API endpoints

**Responsibilities**:
- 관리자 인증 처리
- 주문 모니터링 API
- 테이블 관리 API
- 메뉴 관리 API

**Endpoints**:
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

---

### 4. Service Layer

#### 4.1 AuthService
**Purpose**: 인증 및 인가 처리

**Responsibilities**:
- 테이블 로그인 검증
- 관리자 로그인 검증
- JWT 토큰 생성 및 검증
- 세션 관리

---

#### 4.2 MenuService
**Purpose**: 메뉴 비즈니스 로직

**Responsibilities**:
- 메뉴 CRUD 작업
- 카테고리별 메뉴 조회
- 메뉴 품절 처리
- 메뉴 순서 관리

---

#### 4.3 OrderService
**Purpose**: 주문 비즈니스 로직

**Responsibilities**:
- 주문 생성 및 검증
- 주문 상태 관리
- 주문 내역 조회
- 주문 삭제

---

#### 4.4 TableService
**Purpose**: 테이블 관리 비즈니스 로직

**Responsibilities**:
- 테이블 세션 관리
- 테이블별 주문 집계
- 과거 주문 내역 관리

---

### 5. Repository Layer

#### 5.1 StoreRepository
**Purpose**: 매장 데이터 접근

**Responsibilities**:
- 매장 정보 CRUD

---

#### 5.2 TableRepository
**Purpose**: 테이블 데이터 접근

**Responsibilities**:
- 테이블 정보 CRUD
- 테이블 세션 관리

---

#### 5.3 MenuRepository
**Purpose**: 메뉴 데이터 접근

**Responsibilities**:
- 메뉴 정보 CRUD
- 카테고리별 메뉴 조회

---

#### 5.4 CategoryRepository
**Purpose**: 카테고리 데이터 접근

**Responsibilities**:
- 카테고리 정보 CRUD
- 계층 구조 조회

---

#### 5.5 OrderRepository
**Purpose**: 주문 데이터 접근

**Responsibilities**:
- 주문 정보 CRUD
- 테이블별 주문 조회
- 세션별 주문 조회

---

#### 5.6 OrderItemRepository
**Purpose**: 주문 항목 데이터 접근

**Responsibilities**:
- 주문 항목 CRUD
- 주문별 항목 조회

---

#### 5.7 OrderHistoryRepository
**Purpose**: 주문 이력 데이터 접근

**Responsibilities**:
- 주문 이력 저장
- 과거 주문 조회
- 날짜별 필터링

---

#### 5.8 AdminRepository
**Purpose**: 관리자 데이터 접근

**Responsibilities**:
- 관리자 정보 CRUD
- 인증 정보 조회

---

### 6. Domain Layer (Entities)

#### 6.1 Store
**Purpose**: 매장 엔티티

**Attributes**:
- storeId (UUID)
- storeName
- createdAt
- updatedAt

---

#### 6.2 Table
**Purpose**: 테이블 엔티티

**Attributes**:
- tableId
- storeId
- tableNumber
- password
- sessionId
- createdAt
- updatedAt

---

#### 6.3 Menu
**Purpose**: 메뉴 엔티티

**Attributes**:
- menuId
- storeId
- menuName
- price
- description
- imagePath
- parentCategoryId
- childCategoryId
- isSoldOut
- displayOrder
- createdAt
- updatedAt

---

#### 6.4 Category
**Purpose**: 카테고리 엔티티

**Attributes**:
- categoryId
- storeId
- categoryName
- parentCategoryId
- level (1 or 2)
- createdAt
- updatedAt

---

#### 6.5 Order
**Purpose**: 주문 엔티티

**Attributes**:
- orderId
- orderNumber (날짜 + 순번)
- storeId
- tableId
- sessionId
- totalAmount
- orderStatus (PENDING, PREPARING, COMPLETED)
- createdAt
- updatedAt

---

#### 6.6 OrderItem
**Purpose**: 주문 항목 엔티티

**Attributes**:
- orderItemId
- orderId
- menuId
- menuName
- quantity
- unitPrice
- subtotal
- createdAt

---

#### 6.7 OrderHistory
**Purpose**: 주문 이력 엔티티

**Attributes**:
- historyId
- orderId
- storeId
- tableId
- sessionId
- totalAmount
- completedAt
- createdAt

---

#### 6.8 Admin
**Purpose**: 관리자 엔티티

**Attributes**:
- adminId
- storeId
- username
- passwordHash
- createdAt
- updatedAt

---

## Component Summary

### Frontend Components: 8
- Customer UI: 4 components
- Admin UI: 4 components

### Backend Components: 23
- Controllers: 2
- Services: 4
- Repositories: 8
- Entities: 8
- Utility: 1 (JWT Utility)

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11
