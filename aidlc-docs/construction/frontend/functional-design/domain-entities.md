# Frontend Unit - Domain Entities

## Overview

Frontend Unit에서 사용하는 클라이언트 측 도메인 모델, DTO 구조, LocalStorage 및 Cookie 데이터 구조를 정의합니다.

---

## 1. Client-Side Domain Models

### 1.1 Menu

**목적**: 메뉴 정보를 표현하는 클라이언트 모델

**속성**:
```javascript
{
  menuId: string,              // UUID
  menuName: string,            // 메뉴 이름
  price: number,               // 가격 (원)
  description: string,         // 설명
  imagePath: string,           // 이미지 경로 (nullable)
  parentCategoryId: string,    // 대분류 카테고리 ID
  parentCategoryName: string,  // 대분류 카테고리 이름
  childCategoryId: string,     // 소분류 카테고리 ID
  childCategoryName: string,   // 소분류 카테고리 이름
  isSoldOut: boolean,          // 품절 여부
  displayOrder: number,        // 표시 순서
  minQuantity: number,         // 최소 주문 수량 (nullable)
  maxQuantity: number          // 최대 주문 수량 (nullable)
}
```

**사용 위치**:
- MenuComponent (메뉴 조회 및 표시)
- CartComponent (장바구니 메뉴 정보 표시)
- MenuManagementComponent (메뉴 관리)

---

### 1.2 Category

**목적**: 카테고리 정보를 표현하는 클라이언트 모델

**속성**:
```javascript
{
  categoryId: string,          // UUID
  categoryName: string,        // 카테고리 이름
  parentCategoryId: string,    // 부모 카테고리 ID (nullable, 대분류는 null)
  level: number,               // 계층 레벨 (1: 대분류, 2: 소분류)
  children: Category[]         // 하위 카테고리 배열 (Nested 구조)
}
```

**Nested 구조 예시**:
```javascript
[
  {
    categoryId: "cat-1",
    categoryName: "음료",
    level: 1,
    children: [
      {
        categoryId: "cat-1-1",
        categoryName: "커피",
        level: 2,
        children: []
      },
      {
        categoryId: "cat-1-2",
        categoryName: "주스",
        level: 2,
        children: []
      }
    ]
  },
  {
    categoryId: "cat-2",
    categoryName: "식사",
    level: 1,
    children: [
      {
        categoryId: "cat-2-1",
        categoryName: "한식",
        level: 2,
        children: []
      }
    ]
  }
]
```

**사용 위치**:
- MenuComponent (카테고리 네비게이션)
- MenuManagementComponent (메뉴 카테고리 선택)

---

### 1.3 CartItem

**목적**: 장바구니 항목을 표현하는 클라이언트 모델

**속성**:
```javascript
{
  menuId: string,              // 메뉴 ID (UUID)
  quantity: number,            // 수량
  unitPrice: number            // 단가 (원)
}
```

**주의사항**:
- 메뉴 이름, 이미지는 저장하지 않음 (API 재조회)
- LocalStorage에 저장

**사용 위치**:
- CartComponent (장바구니 관리)
- OrderComponent (주문 생성)

---

### 1.4 Order

**목적**: 주문 정보를 표현하는 클라이언트 모델

**속성**:
```javascript
{
  orderId: string,             // 주문 ID (UUID)
  orderNumber: string,         // 주문 번호 (YYYYMMDD-NNN)
  tableNumber: number,         // 테이블 번호
  totalAmount: number,         // 총 금액 (원)
  orderStatus: string,         // 주문 상태 (PENDING, PREPARING, COMPLETED)
  createdAt: string,           // 주문 생성 시각 (ISO 8601)
  orderItems: OrderItem[]      // 주문 항목 배열
}
```

**사용 위치**:
- OrderComponent (주문 내역 조회)
- OrderMonitorComponent (주문 모니터링)

---

### 1.5 OrderItem

**목적**: 주문 항목 정보를 표현하는 클라이언트 모델

**속성**:
```javascript
{
  orderItemId: string,         // 주문 항목 ID (UUID)
  menuId: string,              // 메뉴 ID
  menuName: string,            // 메뉴 이름
  quantity: number,            // 수량
  unitPrice: number,           // 단가 (원)
  subtotal: number             // 소계 (원)
}
```

**사용 위치**:
- OrderComponent (주문 상세 정보)
- OrderMonitorComponent (주문 상세 정보)

---

### 1.6 Table

**목적**: 테이블 정보를 표현하는 클라이언트 모델 (관리자용)

**속성**:
```javascript
{
  tableId: string,             // 테이블 ID (UUID)
  tableNumber: number,         // 테이블 번호
  sessionId: string,           // 현재 세션 ID
  currentOrders: Order[],      // 현재 주문 목록
  totalAmount: number,         // 총 주문 금액
  latestOrderTime: string      // 최신 주문 시각 (ISO 8601)
}
```

**사용 위치**:
- OrderMonitorComponent (테이블 그리드)
- TableManagementComponent (테이블 관리)

---

## 2. API Request/Response DTOs

### 2.1 Customer API DTOs

#### TableLoginRequest
```javascript
{
  storeId: string,             // 매장 ID (UUID)
  tableNumber: number,         // 테이블 번호
  password: string             // 비밀번호
}
```

#### LoginResponse
```javascript
{
  sessionId: string,           // 세션 ID (UUID)
  tableId: string,             // 테이블 ID (UUID)
  message: string              // 응답 메시지
}
```

#### CreateOrderRequest
```javascript
{
  tableId: string,             // 테이블 ID (UUID)
  sessionId: string,           // 세션 ID (UUID)
  orderItems: [
    {
      menuId: string,          // 메뉴 ID (UUID)
      quantity: number,        // 수량
      unitPrice: number        // 단가 (원)
    }
  ]
}
```

#### OrderResponse
```javascript
{
  orderId: string,             // 주문 ID (UUID)
  orderNumber: string,         // 주문 번호 (YYYYMMDD-NNN)
  tableNumber: number,         // 테이블 번호
  totalAmount: number,         // 총 금액 (원)
  orderStatus: string,         // 주문 상태
  createdAt: string,           // 주문 생성 시각 (ISO 8601)
  orderItems: [
    {
      orderItemId: string,
      menuId: string,
      menuName: string,
      quantity: number,
      unitPrice: number,
      subtotal: number
    }
  ]
}
```

---

### 2.2 Admin API DTOs

#### AdminLoginRequest
```javascript
{
  storeId: string,             // 매장 ID (UUID)
  username: string,            // 사용자명
  password: string             // 비밀번호
}
```

#### AdminLoginResponse
```javascript
{
  token: string,               // JWT 토큰
  expiresIn: number,           // 유효기간 (초)
  message: string              // 응답 메시지
}
```

#### CreateMenuRequest
```javascript
{
  storeId: string,             // 매장 ID (UUID)
  menuName: string,            // 메뉴 이름
  price: number,               // 가격 (원)
  description: string,         // 설명 (nullable)
  parentCategoryId: string,    // 대분류 카테고리 ID
  childCategoryId: string,     // 소분류 카테고리 ID
  minQuantity: number,         // 최소 주문 수량 (nullable)
  maxQuantity: number,         // 최대 주문 수량 (nullable)
  displayOrder: number         // 표시 순서
}
```

#### UpdateOrderStatusRequest
```javascript
{
  orderStatus: string          // 주문 상태 (PENDING, PREPARING, COMPLETED)
}
```

#### NotificationRequest
```javascript
{
  type: string,                // 알림 타입 (LOGIN_FAILURE, API_ERROR)
  message: string,             // 알림 메시지
  tableId: string,             // 테이블 ID (nullable)
  errorDetails: string         // 에러 상세 정보 (nullable)
}
```

---

## 3. LocalStorage Data Structure

### 3.1 Cart Data

**Key**: `cart`

**Value**:
```javascript
{
  items: [
    {
      menuId: "uuid",
      quantity: 2,
      unitPrice: 5000
    },
    {
      menuId: "uuid",
      quantity: 1,
      unitPrice: 8000
    }
  ],
  updatedAt: "2026-03-11T12:00:00Z"  // 마지막 업데이트 시각
}
```

**저장 시점**:
- 메뉴 추가 시
- 수량 변경 시
- 메뉴 삭제 시

**로드 시점**:
- 페이지 로드 시
- 장바구니 화면 진입 시

---

### 3.2 App State (선택 사항)

**Key**: `appState`

**Value**:
```javascript
{
  lastVisitedPage: string,     // 마지막 방문 페이지 (menu, cart, orders)
  selectedCategoryId: string,  // 선택된 카테고리 ID (nullable)
  pollingInterval: number      // Polling 간격 (초)
}
```

**사용 목적**:
- 페이지 새로고침 시 이전 상태 복원
- 사용자 경험 개선

---

## 4. Cookie Data Structure

### 4.1 Customer Session Cookie

**Cookie Names**:
- `storeId`: 매장 ID (UUID)
- `tableNumber`: 테이블 번호
- `password`: 비밀번호
- `sessionId`: 세션 ID (UUID)

**Cookie 속성**:
- `Path`: `/`
- `SameSite`: `Strict`
- `Secure`: `true` (HTTPS 환경)
- `Expires`: Session (브라우저 닫기 전까지)

**설정 시점**:
- 자동 로그인 성공 시
- 초기 설정 완료 시

**삭제 시점**:
- 테이블 세션 종료 시 (관리자가 종료)
- 사용자가 브라우저 닫을 때

---

### 4.2 Admin Session Cookie

**Cookie Name**:
- `jwtToken`: JWT 토큰

**Cookie 속성**:
- `Path`: `/admin`
- `HttpOnly`: `true` (JavaScript 접근 불가)
- `SameSite`: `Strict`
- `Secure`: `true` (HTTPS 환경)
- `Max-Age`: `57600` (16시간, 초 단위)

**설정 시점**:
- 관리자 로그인 성공 시

**삭제 시점**:
- 관리자 로그아웃 시
- 토큰 만료 시 (16시간 후)

---

## 5. State Management Structure

### 5.1 Global Store

**목적**: 전역 상태 관리 (간단한 Store 패턴)

**구조**:
```javascript
const Store = {
  state: {
    // 로그인 정보
    auth: {
      isLoggedIn: boolean,
      sessionId: string,
      tableId: string,
      tableNumber: number,
      jwtToken: string        // 관리자만
    },
    
    // 장바구니
    cart: {
      items: CartItem[],
      totalAmount: number
    },
    
    // 메뉴
    menu: {
      categories: Category[],
      selectedCategoryId: string,
      menus: Menu[]
    },
    
    // 주문
    orders: {
      currentOrders: Order[],
      isPolling: boolean,
      pollingInterval: number
    },
    
    // UI 상태
    ui: {
      isLoading: boolean,
      loadingMessage: string,
      toastMessage: string,
      toastType: string       // success, error, info
    }
  },
  
  // 상태 변경 메서드
  setState(key, value) { ... },
  getState(key) { ... },
  
  // 리스너 등록
  subscribe(key, callback) { ... },
  unsubscribe(key, callback) { ... }
}
```

**사용 방법**:
```javascript
// 상태 설정
Store.setState('cart.items', newCartItems);

// 상태 조회
const cartItems = Store.getState('cart.items');

// 상태 변경 리스너 등록
Store.subscribe('cart.items', (newValue) => {
  console.log('Cart updated:', newValue);
});
```

---

## 6. Data Transformation Rules

### 6.1 Backend Response → Client Model

**메뉴 데이터 변환**:
```javascript
// Backend Response (Flat 구조)
{
  menus: [
    {
      menuId: "uuid",
      menuName: "아메리카노",
      price: 4000,
      parentCategoryId: "cat-1",
      childCategoryId: "cat-1-1",
      ...
    }
  ],
  categories: [
    { categoryId: "cat-1", categoryName: "음료", level: 1 },
    { categoryId: "cat-1-1", categoryName: "커피", level: 2, parentCategoryId: "cat-1" }
  ]
}

// Client Model (Nested 구조)
[
  {
    categoryId: "cat-1",
    categoryName: "음료",
    level: 1,
    children: [
      {
        categoryId: "cat-1-1",
        categoryName: "커피",
        level: 2,
        children: [],
        menus: [
          {
            menuId: "uuid",
            menuName: "아메리카노",
            price: 4000,
            ...
          }
        ]
      }
    ]
  }
]
```

**변환 함수**:
```javascript
function transformMenuData(response) {
  const { menus, categories } = response;
  
  // 1. 카테고리를 Nested 구조로 변환
  const categoryMap = {};
  categories.forEach(cat => {
    categoryMap[cat.categoryId] = { ...cat, children: [], menus: [] };
  });
  
  categories.forEach(cat => {
    if (cat.parentCategoryId) {
      categoryMap[cat.parentCategoryId].children.push(categoryMap[cat.categoryId]);
    }
  });
  
  // 2. 메뉴를 해당 카테고리에 추가
  menus.forEach(menu => {
    if (categoryMap[menu.childCategoryId]) {
      categoryMap[menu.childCategoryId].menus.push(menu);
    }
  });
  
  // 3. 최상위 카테고리만 반환
  return categories.filter(cat => cat.level === 1).map(cat => categoryMap[cat.categoryId]);
}
```

---

### 6.2 LocalStorage → API Request

**장바구니 → 주문 생성 요청**:
```javascript
// LocalStorage 데이터
{
  items: [
    { menuId: "uuid-1", quantity: 2, unitPrice: 5000 },
    { menuId: "uuid-2", quantity: 1, unitPrice: 8000 }
  ]
}

// API Request
{
  tableId: "uuid",
  sessionId: "uuid",
  orderItems: [
    { menuId: "uuid-1", quantity: 2, unitPrice: 5000 },
    { menuId: "uuid-2", quantity: 1, unitPrice: 8000 }
  ]
}
```

**변환 함수**:
```javascript
function createOrderRequest(cart, tableId, sessionId) {
  return {
    tableId,
    sessionId,
    orderItems: cart.items.map(item => ({
      menuId: item.menuId,
      quantity: item.quantity,
      unitPrice: item.unitPrice
    }))
  };
}
```

---

## 7. Data Validation Rules

### 7.1 Client-Side Validation

**Menu 모델**:
- `menuId`: UUID 형식
- `price`: 0 이상의 숫자
- `minQuantity`: 1 이상의 숫자 (nullable)
- `maxQuantity`: minQuantity 이상의 숫자 (nullable)

**CartItem 모델**:
- `menuId`: UUID 형식
- `quantity`: 1 이상의 숫자
- `unitPrice`: 0 이상의 숫자

**Order 모델**:
- `orderStatus`: "PENDING", "PREPARING", "COMPLETED" 중 하나
- `totalAmount`: 0 이상의 숫자
- `orderItems`: 최소 1개 이상

---

## 8. Error Models

### 8.1 API Error Response

**구조**:
```javascript
{
  error: {
    code: string,              // 에러 코드 (예: INVALID_REQUEST, UNAUTHORIZED)
    message: string,           // 에러 메시지
    details: string            // 에러 상세 정보 (nullable)
  }
}
```

**사용 위치**:
- API Client (에러 처리)
- 모든 컴포넌트 (에러 메시지 표시)

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
