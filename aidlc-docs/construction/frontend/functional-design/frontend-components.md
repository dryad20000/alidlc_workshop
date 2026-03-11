# Frontend Unit - Frontend Components Design

## Overview

Frontend Unit의 컴포넌트 계층 구조, Props/State 정의, 사용자 상호작용 흐름, 폼 검증 규칙, API 통합 포인트를 정의합니다.

---

## 1. Component Hierarchy

### 1.1 Customer UI Components

```
CustomerApp
├── LoginComponent
├── MenuComponent
│   ├── CategoryNavigation
│   ├── MenuGrid
│   │   └── MenuCard (multiple)
│   └── MenuDetailModal
├── CartComponent
│   ├── CartItemList
│   │   └── CartItem (multiple)
│   └── CartSummary
└── OrderComponent
    ├── OrderList
    │   └── OrderCard (multiple)
    └── OrderDetailModal
```

### 1.2 Admin UI Components

```
AdminApp
├── AdminLoginComponent
├── OrderMonitorComponent
│   ├── TableGrid
│   │   └── TableCard (multiple)
│   └── OrderDetailModal
├── TableManagementComponent
│   ├── OrderDeleteConfirmModal
│   ├── SessionCompleteConfirmModal
│   └── OrderHistoryModal
└── MenuManagementComponent
    ├── MenuList
    │   └── MenuCard (multiple)
    ├── MenuFormModal
    └── MenuDeleteConfirmModal
```

### 1.3 Shared Components

```
Shared
├── ApiClient
├── PollingService
├── FileUploadService
├── Store (State Management)
├── ToastNotification
├── LoadingSpinner
└── ConfirmModal
```

---

## 2. Customer UI Components

### 2.1 LoginComponent

**목적**: 테이블 자동 로그인 처리

**Props**: None

**State**:
```javascript
{
  isLoading: boolean,
  errorMessage: string
}
```

**Methods**:
- `autoLogin()`: Cookie에서 로그인 정보 읽고 자동 로그인 시도
- `saveLoginInfo(storeId, tableNumber, password)`: 로그인 정보를 Cookie에 저장
- `handleLoginFailure()`: 로그인 실패 시 관리자 알림 생성

**User Interactions**:
1. 페이지 로드 시 자동 로그인 시도
2. 로그인 실패 시 "관리자에게 문의하세요" 메시지 표시

**API Integration**:
- `POST /api/customer/login`: 테이블 로그인
- `POST /api/admin/notifications`: 로그인 실패 알림 생성

**Rendering Method**: Vanilla JavaScript DOM 조작 (createElement, appendChild)

---

### 2.2 MenuComponent

**목적**: 메뉴 조회 및 탐색

**Props**: None

**State**:
```javascript
{
  categories: Category[],
  selectedCategoryId: string,
  menus: Menu[],
  isLoading: boolean,
  selectedMenu: Menu
}
```

**Methods**:
- `loadMenus()`: Backend에서 메뉴 목록 조회
- `selectCategory(categoryId)`: 카테고리 선택 및 메뉴 필터링
- `renderCategoryNavigation()`: 카테고리 네비게이션 렌더링
- `renderMenuGrid()`: 메뉴 카드 그리드 렌더링
- `showMenuDetail(menuId)`: 메뉴 상세 정보 모달 표시
- `addToCart(menuId, quantity)`: 장바구니에 메뉴 추가

**User Interactions**:
1. 카테고리 선택 → 해당 카테고리 메뉴 표시
2. 메뉴 카드 클릭 → 메뉴 상세 모달 표시
3. 수량 선택 후 "장바구니 담기" 버튼 클릭 → 장바구니 추가

**API Integration**:
- `GET /api/customer/menus`: 메뉴 목록 조회

**Rendering Method**: Vanilla JavaScript DOM 조작

---

### 2.3 CartComponent

**목적**: 장바구니 관리

**Props**: None

**State**:
```javascript
{
  cartItems: CartItem[],
  menus: Menu[],
  totalAmount: number,
  isLoading: boolean
}
```

**Methods**:
- `loadCart()`: LocalStorage에서 장바구니 로드
- `loadMenuDetails()`: 메뉴 ID로 Backend에서 메뉴 정보 조회
- `addToCart(menuId, quantity, unitPrice)`: 장바구니에 메뉴 추가
- `removeFromCart(menuId)`: 장바구니에서 메뉴 제거
- `updateQuantity(menuId, quantity)`: 수량 변경
- `calculateTotal()`: 총 금액 계산
- `clearCart()`: 장바구니 비우기
- `saveToLocalStorage()`: LocalStorage에 저장
- `validateQuantity(menuId, quantity)`: 수량 제한 검증

**User Interactions**:
1. 수량 증가/감소 버튼 클릭 → 수량 변경
2. 삭제 버튼 클릭 → 메뉴 제거
3. "주문하기" 버튼 클릭 → 주문 확인 화면으로 이동

**API Integration**:
- `GET /api/customer/menus`: 메뉴 정보 재조회 (최신 정보 확인)

**Form Validation**:
- 수량 제한 검증 (minQuantity ~ maxQuantity)
- 품절 메뉴 확인

**Rendering Method**: Vanilla JavaScript DOM 조작

---

### 2.4 OrderComponent

**목적**: 주문 생성 및 조회

**Props**: None

**State**:
```javascript
{
  orders: Order[],
  isLoading: boolean,
  isPolling: boolean,
  pollingInterval: number,
  selectedOrder: Order
}
```

**Methods**:
- `createOrder(cartItems)`: 주문 생성
- `getOrderHistory()`: 주문 내역 조회
- `startPolling()`: Polling 시작
- `stopPolling()`: Polling 중지
- `updatePollingInterval()`: Polling 간격 동적 조정
- `renderOrderList()`: 주문 목록 렌더링
- `showOrderDetail(orderId)`: 주문 상세 정보 모달 표시

**User Interactions**:
1. "주문하기" 버튼 클릭 → 주문 생성
2. 주문 완료 메시지 표시 (3초) → 주문 내역 화면으로 자동 리다이렉트
3. 주문 카드 클릭 → 주문 상세 정보 모달 표시
4. "메뉴로 돌아가기" 버튼 클릭 → 메뉴 화면으로 이동

**API Integration**:
- `POST /api/customer/orders`: 주문 생성
- `GET /api/customer/orders`: 주문 내역 조회 (Polling)

**Rendering Method**: Vanilla JavaScript DOM 조작

---

## 3. Admin UI Components

### 3.1 AdminLoginComponent

**목적**: 관리자 인증

**Props**: None

**State**:
```javascript
{
  storeId: string,
  username: string,
  password: string,
  isLoading: boolean,
  errorMessage: string
}
```

**Methods**:
- `login(storeId, username, password)`: 로그인 수행
- `saveToken(token)`: JWT 토큰을 Cookie에 저장
- `getToken()`: Cookie에서 토큰 조회
- `logout()`: 로그아웃 (토큰 삭제)
- `validateForm()`: 폼 입력 검증

**User Interactions**:
1. 매장 ID, 사용자명, 비밀번호 입력
2. "로그인" 버튼 클릭 → 로그인 수행
3. 로그인 성공 → 관리자 대시보드로 이동
4. 로그인 실패 → 에러 메시지 표시

**API Integration**:
- `POST /api/admin/login`: 관리자 로그인

**Form Validation**:
- 제출 시에만 검증
- 필수 필드 검증 (매장 ID, 사용자명, 비밀번호)

**Rendering Method**: Vanilla JavaScript DOM 조작

---

### 3.2 OrderMonitorComponent

**목적**: 실시간 주문 모니터링

**Props**: None

**State**:
```javascript
{
  tables: Table[],
  isLoading: boolean,
  isPolling: boolean,
  pollingInterval: number,
  newOrderIds: string[],
  selectedOrder: Order
}
```

**Methods**:
- `loadOrders()`: 주문 목록 조회
- `startPolling()`: Polling 시작
- `stopPolling()`: Polling 중지
- `updatePollingInterval()`: Polling 간격 동적 조정
- `detectNewOrders(oldOrders, newOrders)`: 신규 주문 감지
- `highlightNewOrder(orderId)`: 신규 주문 강조 표시
- `renderTableGrid()`: 테이블 그리드 렌더링
- `showOrderDetail(orderId)`: 주문 상세 모달 표시
- `updateOrderStatus(orderId, status)`: 주문 상태 변경

**User Interactions**:
1. 테이블 카드 클릭 → 주문 상세 모달 표시
2. 주문 상세 모달에서 상태 변경 버튼 클릭 → 주문 상태 변경
3. 신규 주문 발생 → 해당 테이블 카드 강조 표시

**API Integration**:
- `GET /api/admin/orders`: 주문 목록 조회 (Polling)
- `PUT /api/admin/orders/{orderId}/status`: 주문 상태 변경

**Rendering Method**: Vanilla JavaScript DOM 조작

---

### 3.3 TableManagementComponent

**목적**: 테이블 관리

**Props**: None

**State**:
```javascript
{
  tables: Table[],
  selectedTable: Table,
  orderHistory: Order[],
  isLoading: boolean,
  showDeleteConfirm: boolean,
  showCompleteConfirm: boolean,
  showHistoryModal: boolean
}
```

**Methods**:
- `deleteOrder(orderId)`: 주문 삭제
- `completeTableSession(tableId)`: 테이블 세션 종료
- `getOrderHistory(tableId, dateFilter)`: 과거 주문 내역 조회
- `showDeleteConfirmModal(orderId)`: 주문 삭제 확인 모달 표시
- `showCompleteConfirmModal(tableId)`: 세션 종료 확인 모달 표시
- `showOrderHistoryModal(tableId)`: 과거 주문 내역 모달 표시

**User Interactions**:
1. "주문 삭제" 버튼 클릭 → 확인 모달 표시 → 확인 시 주문 삭제
2. "세션 종료" 버튼 클릭 → 확인 모달 표시 → 확인 시 세션 종료
3. "내역 보기" 버튼 클릭 → 과거 주문 내역 모달 표시

**API Integration**:
- `DELETE /api/admin/orders/{orderId}`: 주문 삭제
- `POST /api/admin/tables/{tableId}/complete`: 테이블 세션 종료
- `GET /api/admin/tables/{tableId}/history`: 과거 주문 내역 조회

**Rendering Method**: Vanilla JavaScript DOM 조작

---

### 3.4 MenuManagementComponent

**목적**: 메뉴 관리

**Props**: None

**State**:
```javascript
{
  categories: Category[],
  menus: Menu[],
  selectedMenu: Menu,
  isLoading: boolean,
  showMenuForm: boolean,
  showDeleteConfirm: boolean,
  formMode: string  // 'create' or 'edit'
}
```

**Methods**:
- `loadMenus()`: 메뉴 목록 조회
- `createMenu(menuData)`: 메뉴 생성
- `updateMenu(menuId, menuData)`: 메뉴 수정
- `deleteMenu(menuId)`: 메뉴 삭제
- `toggleSoldOut(menuId)`: 품절 설정/해제
- `uploadMenuImage(file)`: 메뉴 이미지 업로드
- `showMenuFormModal(mode, menu)`: 메뉴 폼 모달 표시
- `showDeleteConfirmModal(menuId)`: 메뉴 삭제 확인 모달 표시
- `validateMenuForm(menuData)`: 메뉴 폼 검증

**User Interactions**:
1. "메뉴 추가" 버튼 클릭 → 메뉴 폼 모달 표시 (생성 모드)
2. "수정" 버튼 클릭 → 메뉴 폼 모달 표시 (수정 모드)
3. "삭제" 버튼 클릭 → 확인 모달 표시 → 확인 시 메뉴 삭제
4. "품절" 토글 버튼 클릭 → 품절 설정/해제
5. 이미지 파일 선택 → 이미지 업로드

**API Integration**:
- `GET /api/admin/menus`: 메뉴 목록 조회
- `POST /api/admin/menus`: 메뉴 생성
- `PUT /api/admin/menus/{menuId}`: 메뉴 수정
- `DELETE /api/admin/menus/{menuId}`: 메뉴 삭제
- `PUT /api/admin/menus/{menuId}/soldout`: 품절 설정/해제

**Form Validation**:
- 제출 시에만 검증
- 필수 필드 검증 (메뉴 이름, 가격, 카테고리)
- 가격 범위 검증 (0 ~ 1,000,000원)
- 수량 제한 검증 (minQuantity ≤ maxQuantity)
- 이미지 파일 형식 및 크기 검증

**Rendering Method**: Vanilla JavaScript DOM 조작

---

## 4. Shared Components

### 4.1 ApiClient

**목적**: Backend API 통신 처리

**Methods**:
- `get(url, params)`: GET 요청
- `post(url, data)`: POST 요청
- `put(url, data)`: PUT 요청
- `delete(url)`: DELETE 요청
- `upload(url, formData)`: 파일 업로드 (multipart/form-data)
- `setAuthToken(token)`: JWT 토큰 설정
- `getAuthToken()`: JWT 토큰 조회
- `handleError(error)`: 에러 처리

**Features**:
- Base URL 설정 (환경 변수)
- JWT 토큰 자동 헤더 추가 (관리자 API)
- 에러 처리 및 재시도 로직
- 로딩 상태 관리

---

### 4.2 PollingService

**목적**: 주문 상태 실시간 업데이트

**Methods**:
- `start(callback, initialInterval)`: Polling 시작
- `stop()`: Polling 중지
- `updateInterval(newInterval)`: Polling 간격 변경
- `detectChanges(oldData, newData)`: 데이터 변경 감지

**Features**:
- 동적 Polling 간격 조정 (2초 ~ 5초)
- 화면 이탈 시 자동 중지
- 메모리 누수 방지

---

### 4.3 FileUploadService

**목적**: 파일 업로드 처리

**Methods**:
- `upload(file, url)`: 파일 업로드
- `validateFile(file)`: 파일 검증 (형식, 크기)
- `createFormData(file, additionalData)`: FormData 생성

**Features**:
- 파일 형식 검증 (JPG, PNG, GIF)
- 파일 크기 검증 (최대 5MB)
- 업로드 진행률 표시

---

### 4.4 Store (State Management)

**목적**: 전역 상태 관리

**Methods**:
- `setState(key, value)`: 상태 설정
- `getState(key)`: 상태 조회
- `subscribe(key, callback)`: 상태 변경 리스너 등록
- `unsubscribe(key, callback)`: 리스너 해제

**Features**:
- 간단한 Store 패턴
- 상태 변경 이벤트 발생
- 컴포넌트 간 상태 공유

---

### 4.5 ToastNotification

**목적**: 토스트 메시지 표시

**Methods**:
- `show(message, type, duration)`: 토스트 표시
- `hide()`: 토스트 숨김

**Features**:
- 메시지 타입 (success, error, info)
- 자동 숨김 (기본 3초)
- 화면 상단 중앙 표시

---

### 4.6 LoadingSpinner

**목적**: 로딩 상태 표시

**Methods**:
- `show(message)`: 로딩 스피너 표시
- `hide()`: 로딩 스피너 숨김

**Features**:
- 프로그레스 바 + 로딩 메시지
- 화면 중앙 표시
- 배경 반투명 처리

---

### 4.7 ConfirmModal

**목적**: 확인 모달 표시

**Methods**:
- `show(message, onConfirm, onCancel)`: 확인 모달 표시
- `hide()`: 모달 숨김

**Features**:
- 확인/취소 버튼
- 콜백 함수 지원
- 모달 배경 클릭 시 닫기

---

## 5. Component Communication

### 5.1 Parent-Child Communication

**방법**: Props 전달 (해당 없음 - Vanilla JavaScript)

**대안**: 직접 메서드 호출 또는 이벤트 발생

---

### 5.2 Sibling Communication

**방법**: Store를 통한 상태 공유

**예시**:
```javascript
// CartComponent에서 장바구니 업데이트
Store.setState('cart.items', newCartItems);

// MenuComponent에서 장바구니 변경 감지
Store.subscribe('cart.items', (newValue) => {
  this.updateCartBadge(newValue.length);
});
```

---

### 5.3 Event-Based Communication

**방법**: CustomEvent 사용

**예시**:
```javascript
// 이벤트 발생
const event = new CustomEvent('orderCreated', { detail: { orderId: 'uuid' } });
document.dispatchEvent(event);

// 이벤트 리스너
document.addEventListener('orderCreated', (e) => {
  console.log('Order created:', e.detail.orderId);
});
```

---

## 6. API Integration Summary

### 6.1 Customer API Endpoints

| Component | Method | Endpoint | Purpose |
|-----------|--------|----------|---------|
| LoginComponent | POST | /api/customer/login | 테이블 로그인 |
| LoginComponent | POST | /api/admin/notifications | 로그인 실패 알림 |
| MenuComponent | GET | /api/customer/menus | 메뉴 목록 조회 |
| CartComponent | GET | /api/customer/menus | 메뉴 정보 재조회 |
| OrderComponent | POST | /api/customer/orders | 주문 생성 |
| OrderComponent | GET | /api/customer/orders | 주문 내역 조회 |

### 6.2 Admin API Endpoints

| Component | Method | Endpoint | Purpose |
|-----------|--------|----------|---------|
| AdminLoginComponent | POST | /api/admin/login | 관리자 로그인 |
| OrderMonitorComponent | GET | /api/admin/orders | 주문 목록 조회 |
| OrderMonitorComponent | PUT | /api/admin/orders/{id}/status | 주문 상태 변경 |
| TableManagementComponent | DELETE | /api/admin/orders/{id} | 주문 삭제 |
| TableManagementComponent | POST | /api/admin/tables/{id}/complete | 세션 종료 |
| TableManagementComponent | GET | /api/admin/tables/{id}/history | 과거 주문 내역 |
| MenuManagementComponent | GET | /api/admin/menus | 메뉴 목록 조회 |
| MenuManagementComponent | POST | /api/admin/menus | 메뉴 생성 |
| MenuManagementComponent | PUT | /api/admin/menus/{id} | 메뉴 수정 |
| MenuManagementComponent | DELETE | /api/admin/menus/{id} | 메뉴 삭제 |
| MenuManagementComponent | PUT | /api/admin/menus/{id}/soldout | 품절 설정 |

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
