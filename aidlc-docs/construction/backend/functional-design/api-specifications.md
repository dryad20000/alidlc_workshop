# Backend Unit - API Specifications

## Overview

테이블오더 서비스 Backend API의 상세 명세입니다.

**Base URL**: `/api`  
**API Version**: Header 기반 (`Accept: application/vnd.tableorder+json;version=1`)  
**Response Format**: Wrapper 구조 사용

---

## Common Response Structure

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

### Error Response
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "ERROR_CODE",
    "message": "에러 메시지",
    "details": "상세 정보"
  },
  "timestamp": "2026-03-11T12:00:00Z"
}
```

### Pagination Response
```json
{
  "success": true,
  "data": {
    "content": [ ... ],
    "page": 0,
    "size": 20,
    "totalElements": 100,
    "totalPages": 5
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

---

## 1. Customer APIs

### 1.1 테이블 로그인

**Endpoint**: `POST /api/customer/login`

**Description**: 테이블 자동 로그인 및 세션 생성

**Request Headers**:
```
Content-Type: application/json
Accept: application/vnd.tableorder+json;version=1
```

**Request Body**:
```json
{
  "storeId": "uuid",
  "tableNumber": 1,
  "password": "1234"
}
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "sessionId": "uuid",
    "tableId": "uuid",
    "tableNumber": 1,
    "message": "로그인 성공"
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

**Error Responses**:
- 401 Unauthorized: 인증 실패
- 404 Not Found: 테이블 없음

---

### 1.2 메뉴 목록 조회

**Endpoint**: `GET /api/customer/menus`

**Description**: 매장의 전체 메뉴 목록 조회 (카테고리 포함, Nested 구조)

**Request Headers**:
```
Accept: application/vnd.tableorder+json;version=1
```

**Query Parameters**:
- `storeId` (required): 매장 ID
- `page` (optional): 페이지 번호 (default: 0)
- `size` (optional): 페이지 크기 (default: 20)

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "categoryId": "uuid",
        "categoryName": "음료",
        "level": 1,
        "children": [
          {
            "categoryId": "uuid",
            "categoryName": "커피",
            "level": 2,
            "menus": [
              {
                "menuId": "uuid",
                "menuName": "아메리카노",
                "price": 4000,
                "description": "진한 에스프레소",
                "imagePath": "/images/menus/americano.jpg",
                "isSoldOut": false,
                "displayOrder": 1,
                "minQuantity": 1,
                "maxQuantity": 20
              }
            ]
          }
        ]
      }
    ],
    "page": 0,
    "size": 20,
    "totalElements": 50,
    "totalPages": 3
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

---

### 1.3 주문 생성

**Endpoint**: `POST /api/customer/orders`

**Description**: 새로운 주문 생성

**Request Headers**:
```
Content-Type: application/json
Accept: application/vnd.tableorder+json;version=1
```

**Request Body**:
```json
{
  "tableId": "uuid",
  "sessionId": "uuid",
  "orderItems": [
    {
      "menuId": "uuid",
      "quantity": 2,
      "unitPrice": 4000
    }
  ]
}
```

**Success Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "orderId": "uuid",
    "orderNumber": "20260311-001",
    "tableNumber": 1,
    "totalAmount": 8000,
    "orderStatus": "PENDING",
    "createdAt": "2026-03-11T12:00:00Z",
    "orderItems": [
      {
        "orderItemId": "uuid",
        "menuId": "uuid",
        "menuName": "아메리카노",
        "quantity": 2,
        "unitPrice": 4000,
        "subtotal": 8000
      }
    ]
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

**Error Responses**:
- 400 Bad Request: 유효하지 않은 요청 (품절 메뉴, 수량 오류 등)
- 404 Not Found: 메뉴 없음

---

### 1.4 주문 내역 조회

**Endpoint**: `GET /api/customer/orders`

**Description**: 현재 세션의 주문 내역 조회

**Request Headers**:
```
Accept: application/vnd.tableorder+json;version=1
```

**Query Parameters**:
- `tableId` (required): 테이블 ID
- `sessionId` (required): 세션 ID
- `page` (optional): 페이지 번호 (default: 0)
- `size` (optional): 페이지 크기 (default: 20)

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "orderId": "uuid",
        "orderNumber": "20260311-001",
        "tableNumber": 1,
        "totalAmount": 8000,
        "orderStatus": "PREPARING",
        "createdAt": "2026-03-11T12:00:00Z",
        "orderItems": [
          {
            "orderItemId": "uuid",
            "menuId": "uuid",
            "menuName": "아메리카노",
            "quantity": 2,
            "unitPrice": 4000,
            "subtotal": 8000
          }
        ]
      }
    ],
    "page": 0,
    "size": 20,
    "totalElements": 5,
    "totalPages": 1
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

---

## 2. Admin APIs

### 2.1 관리자 로그인

**Endpoint**: `POST /api/admin/login`

**Description**: 관리자 인증 및 JWT 토큰 발급

**Request Headers**:
```
Content-Type: application/json
Accept: application/vnd.tableorder+json;version=1
```

**Request Body**:
```json
{
  "storeId": "uuid",
  "username": "admin",
  "password": "password123"
}
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer",
    "expiresIn": 57600,
    "refreshExpiresIn": 604800,
    "message": "로그인 성공"
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

**Error Responses**:
- 401 Unauthorized: 인증 실패

---

### 2.2 토큰 갱신

**Endpoint**: `POST /api/admin/refresh`

**Description**: Refresh Token을 사용하여 새로운 Access Token 발급

**Request Headers**:
```
Content-Type: application/json
Accept: application/vnd.tableorder+json;version=1
```

**Request Body**:
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer",
    "expiresIn": 57600
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

---

### 2.3 주문 목록 조회 (테이블별 그룹화)

**Endpoint**: `GET /api/admin/orders`

**Description**: 매장의 모든 주문을 테이블별로 그룹화하여 조회

**Request Headers**:
```
Authorization: Bearer {accessToken}
Accept: application/vnd.tableorder+json;version=1
```

**Query Parameters**:
- `storeId` (required): 매장 ID
- `page` (optional): 페이지 번호 (default: 0)
- `size` (optional): 페이지 크기 (default: 20)

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "tableId": "uuid",
        "tableNumber": 1,
        "sessionId": "uuid",
        "totalAmount": 15000,
        "latestOrderTime": "2026-03-11T12:00:00Z",
        "orders": [
          {
            "orderId": "uuid",
            "orderNumber": "20260311-001",
            "totalAmount": 8000,
            "orderStatus": "PREPARING",
            "createdAt": "2026-03-11T11:50:00Z",
            "orderItems": [
              {
                "orderItemId": "uuid",
                "menuName": "아메리카노",
                "quantity": 2,
                "unitPrice": 4000,
                "subtotal": 8000
              }
            ]
          }
        ]
      }
    ],
    "page": 0,
    "size": 20,
    "totalElements": 10,
    "totalPages": 1
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

---

### 2.4 주문 상태 변경

**Endpoint**: `PUT /api/admin/orders/{orderId}/status`

**Description**: 주문 상태 변경 (PENDING → PREPARING → COMPLETED)

**Request Headers**:
```
Authorization: Bearer {accessToken}
Content-Type: application/json
Accept: application/vnd.tableorder+json;version=1
```

**Path Parameters**:
- `orderId`: 주문 ID

**Request Body**:
```json
{
  "orderStatus": "PREPARING"
}
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "orderId": "uuid",
    "orderNumber": "20260311-001",
    "orderStatus": "PREPARING",
    "updatedAt": "2026-03-11T12:00:00Z",
    "statusHistory": [
      {
        "historyId": "uuid",
        "previousStatus": "PENDING",
        "newStatus": "PREPARING",
        "changedAt": "2026-03-11T12:00:00Z",
        "changedBy": "admin"
      }
    ]
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

**Error Responses**:
- 400 Bad Request: 유효하지 않은 상태 전환
- 404 Not Found: 주문 없음

---

### 2.5 주문 삭제

**Endpoint**: `DELETE /api/admin/orders/{orderId}`

**Description**: 주문 삭제 (주문 및 주문 항목)

**Request Headers**:
```
Authorization: Bearer {accessToken}
Accept: application/vnd.tableorder+json;version=1
```

**Path Parameters**:
- `orderId`: 주문 ID

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "message": "주문이 삭제되었습니다.",
    "deletedOrderId": "uuid"
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

---

### 2.6 테이블 세션 종료

**Endpoint**: `POST /api/admin/tables/{tableId}/complete`

**Description**: 테이블 세션 종료 및 주문 이력 저장

**Request Headers**:
```
Authorization: Bearer {accessToken}
Accept: application/vnd.tableorder+json;version=1
```

**Path Parameters**:
- `tableId`: 테이블 ID

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "message": "테이블 세션이 종료되었습니다.",
    "tableId": "uuid",
    "completedOrders": 5,
    "totalAmount": 50000,
    "newSessionId": "uuid"
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

---

### 2.7 과거 주문 내역 조회

**Endpoint**: `GET /api/admin/tables/{tableId}/history`

**Description**: 테이블의 과거 주문 내역 조회 (completedAt 기준)

**Request Headers**:
```
Authorization: Bearer {accessToken}
Accept: application/vnd.tableorder+json;version=1
```

**Path Parameters**:
- `tableId`: 테이블 ID

**Query Parameters**:
- `startDate` (optional): 시작 날짜 (YYYY-MM-DD)
- `endDate` (optional): 종료 날짜 (YYYY-MM-DD)
- `page` (optional): 페이지 번호 (default: 0)
- `size` (optional): 페이지 크기 (default: 20)

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "orderId": "uuid",
        "orderNumber": "20260310-015",
        "totalAmount": 12000,
        "orderStatus": "COMPLETED",
        "createdAt": "2026-03-10T15:30:00Z",
        "completedAt": "2026-03-10T16:00:00Z",
        "orderItems": [
          {
            "menuName": "아메리카노",
            "quantity": 3,
            "unitPrice": 4000,
            "subtotal": 12000
          }
        ]
      }
    ],
    "page": 0,
    "size": 20,
    "totalElements": 100,
    "totalPages": 5
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

---

### 2.8 메뉴 목록 조회 (관리자용)

**Endpoint**: `GET /api/admin/menus`

**Description**: 매장의 전체 메뉴 목록 조회 (관리 정보 포함)

**Request Headers**:
```
Authorization: Bearer {accessToken}
Accept: application/vnd.tableorder+json;version=1
```

**Query Parameters**:
- `storeId` (required): 매장 ID
- `page` (optional): 페이지 번호 (default: 0)
- `size` (optional): 페이지 크기 (default: 50)

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "content": [
      {
        "menuId": "uuid",
        "menuName": "아메리카노",
        "price": 4000,
        "description": "진한 에스프레소",
        "imagePath": "/images/menus/americano.jpg",
        "parentCategoryId": "uuid",
        "parentCategoryName": "음료",
        "childCategoryId": "uuid",
        "childCategoryName": "커피",
        "isSoldOut": false,
        "displayOrder": 1,
        "minQuantity": 1,
        "maxQuantity": 20,
        "createdAt": "2026-03-01T10:00:00Z",
        "updatedAt": "2026-03-10T15:00:00Z"
      }
    ],
    "page": 0,
    "size": 50,
    "totalElements": 50,
    "totalPages": 1
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

---

### 2.9 메뉴 생성

**Endpoint**: `POST /api/admin/menus`

**Description**: 새로운 메뉴 생성 (이미지 업로드 포함)

**Request Headers**:
```
Authorization: Bearer {accessToken}
Content-Type: multipart/form-data
Accept: application/vnd.tableorder+json;version=1
```

**Request Body** (multipart/form-data):
```
storeId: uuid
menuName: 아메리카노
price: 4000
description: 진한 에스프레소
parentCategoryId: uuid
childCategoryId: uuid
minQuantity: 1
maxQuantity: 20
displayOrder: 1
image: (file)
```

**Success Response** (201 Created):
```json
{
  "success": true,
  "data": {
    "menuId": "uuid",
    "menuName": "아메리카노",
    "price": 4000,
    "description": "진한 에스프레소",
    "imagePath": "/images/menus/uuid_americano.jpg",
    "parentCategoryId": "uuid",
    "childCategoryId": "uuid",
    "isSoldOut": false,
    "displayOrder": 1,
    "minQuantity": 1,
    "maxQuantity": 20,
    "createdAt": "2026-03-11T12:00:00Z"
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

**Error Responses**:
- 400 Bad Request: 유효하지 않은 데이터 (메뉴 이름 50자 초과 등)

---

### 2.10 메뉴 수정

**Endpoint**: `PUT /api/admin/menus/{menuId}`

**Description**: 메뉴 정보 수정

**Request Headers**:
```
Authorization: Bearer {accessToken}
Content-Type: multipart/form-data
Accept: application/vnd.tableorder+json;version=1
```

**Path Parameters**:
- `menuId`: 메뉴 ID

**Request Body** (multipart/form-data):
```
menuName: 아메리카노 (수정)
price: 4500
description: 진한 에스프레소 (수정)
parentCategoryId: uuid
childCategoryId: uuid
minQuantity: 1
maxQuantity: 20
displayOrder: 1
image: (file, optional)
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "menuId": "uuid",
    "menuName": "아메리카노 (수정)",
    "price": 4500,
    "description": "진한 에스프레소 (수정)",
    "imagePath": "/images/menus/uuid_americano_updated.jpg",
    "updatedAt": "2026-03-11T12:00:00Z"
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

---

### 2.11 메뉴 삭제

**Endpoint**: `DELETE /api/admin/menus/{menuId}`

**Description**: 메뉴 삭제

**Request Headers**:
```
Authorization: Bearer {accessToken}
Accept: application/vnd.tableorder+json;version=1
```

**Path Parameters**:
- `menuId`: 메뉴 ID

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "message": "메뉴가 삭제되었습니다.",
    "deletedMenuId": "uuid"
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

---

### 2.12 메뉴 품절 설정

**Endpoint**: `PUT /api/admin/menus/{menuId}/soldout`

**Description**: 메뉴 품절 설정/해제

**Request Headers**:
```
Authorization: Bearer {accessToken}
Content-Type: application/json
Accept: application/vnd.tableorder+json;version=1
```

**Path Parameters**:
- `menuId`: 메뉴 ID

**Request Body**:
```json
{
  "isSoldOut": true
}
```

**Success Response** (200 OK):
```json
{
  "success": true,
  "data": {
    "menuId": "uuid",
    "menuName": "아메리카노",
    "isSoldOut": true,
    "updatedAt": "2026-03-11T12:00:00Z"
  },
  "error": null,
  "timestamp": "2026-03-11T12:00:00Z"
}
```

---

## Error Codes

| Code | Message | HTTP Status |
|------|---------|-------------|
| AUTH_001 | 인증 실패 | 401 |
| AUTH_002 | 토큰 만료 | 401 |
| AUTH_003 | 유효하지 않은 토큰 | 401 |
| VALIDATION_001 | 필수 필드 누락 | 400 |
| VALIDATION_002 | 유효하지 않은 데이터 형식 | 400 |
| VALIDATION_003 | 데이터 범위 초과 | 400 |
| BUSINESS_001 | 품절 메뉴 주문 불가 | 400 |
| BUSINESS_002 | 유효하지 않은 상태 전환 | 400 |
| BUSINESS_003 | 수량 제한 초과 | 400 |
| NOT_FOUND_001 | 리소스 없음 | 404 |
| SERVER_001 | 서버 내부 오류 | 500 |

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**총 API 수**: 16개 (Customer: 4, Admin: 12)
