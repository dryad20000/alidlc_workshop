# Backend Unit - Business Rules

## Overview

Backend Unit의 비즈니스 규칙, 검증 규칙, 상태 전이 규칙을 정의합니다.

---

## 1. Authentication & Authorization Rules

### 1.1 테이블 로그인 규칙

**Rule ID**: AUTH-001  
**Description**: 테이블 자동 로그인 검증

**Validation Rules**:
- storeId는 유효한 UUID 형식이어야 함
- tableNumber는 해당 매장에 존재해야 함
- password는 bcrypt 해싱 후 비교
- 로그인 성공 시 새로운 sessionId 생성 (UUID)
- sessionId는 Table 엔티티에 저장

**Error Conditions**:
- `INVALID_STORE`: 존재하지 않는 매장
- `INVALID_TABLE`: 존재하지 않는 테이블 번호
- `INVALID_PASSWORD`: 비밀번호 불일치

---

### 1.2 관리자 로그인 규칙

**Rule ID**: AUTH-002  
**Description**: 관리자 인증 및 JWT 토큰 발급

**Validation Rules**:
- storeId는 유효한 UUID 형식이어야 함
- username은 해당 매장에 존재해야 함
- password는 bcrypt 해싱 후 비교
- 로그인 성공 시 JWT Access Token 발급 (유효기간: 8시간)
- 로그인 성공 시 JWT Refresh Token 발급 (유효기간: 16시간)

**JWT Payload**:
```json
{
  "sub": "adminId",
  "storeId": "UUID",
  "username": "string",
  "role": "ADMIN",
  "iat": "timestamp",
  "exp": "timestamp"
}
```

**Error Conditions**:
- `INVALID_STORE`: 존재하지 않는 매장
- `INVALID_CREDENTIALS`: 사용자 이름 또는 비밀번호 불일치
- `ACCOUNT_LOCKED`: 계정 잠김 (향후 확장)

---

### 1.3 JWT 토큰 검증 규칙

**Rule ID**: AUTH-003  
**Description**: JWT 토큰 유효성 검증

**Validation Rules**:
- 토큰 서명 검증
- 토큰 만료 시간 검증
- storeId 일치 여부 검증
- role이 ADMIN인지 검증

**Error Conditions**:
- `INVALID_TOKEN`: 유효하지 않은 토큰
- `EXPIRED_TOKEN`: 만료된 토큰
- `UNAUTHORIZED`: 권한 없음

---

## 2. Menu Management Rules

### 2.1 메뉴 생성 규칙

**Rule ID**: MENU-001  
**Description**: 새 메뉴 생성 시 검증

**Validation Rules**:
- menuName은 1~50자 이내
- menuName은 같은 매장 내에서 중복 불가
- price는 0 이상
- categoryId는 level=2 (소분류) 카테고리여야 함
- minQuantity는 1 이상
- maxQuantity는 minQuantity 이상
- imagePath는 유효한 파일 경로 (선택)

**Default Values**:
- isSoldOut: false
- displayOrder: 0
- minQuantity: 1
- maxQuantity: 20

**Error Conditions**:
- `INVALID_MENU_NAME`: 메뉴 이름 길이 초과 또는 중복
- `INVALID_PRICE`: 가격이 음수
- `INVALID_CATEGORY`: 존재하지 않거나 level=1인 카테고리
- `INVALID_QUANTITY_RANGE`: minQuantity > maxQuantity

---

### 2.2 메뉴 수정 규칙

**Rule ID**: MENU-002  
**Description**: 메뉴 정보 수정 시 검증

**Validation Rules**:
- MENU-001의 모든 규칙 적용
- menuId는 존재해야 함
- 수정 시 updatedAt 자동 갱신

**Error Conditions**:
- `MENU_NOT_FOUND`: 존재하지 않는 메뉴

---

### 2.3 메뉴 삭제 규칙

**Rule ID**: MENU-003  
**Description**: 메뉴 삭제 시 검증

**Validation Rules**:
- menuId는 존재해야 함
- 삭제 시 imagePath에 해당하는 파일도 삭제
- 과거 주문 내역의 menuName은 유지 (스냅샷)

**Error Conditions**:
- `MENU_NOT_FOUND`: 존재하지 않는 메뉴

---

### 2.4 메뉴 품절 처리 규칙

**Rule ID**: MENU-004  
**Description**: 메뉴 품절 설정/해제

**Validation Rules**:
- menuId는 존재해야 함
- isSoldOut 토글 (true ↔ false)
- 품절된 메뉴는 고객 메뉴 조회 시 표시되지만 주문 불가

**Error Conditions**:
- `MENU_NOT_FOUND`: 존재하지 않는 메뉴

---

## 3. Order Management Rules

### 3.1 주문 생성 규칙

**Rule ID**: ORDER-001  
**Description**: 새 주문 생성 시 검증

**Validation Rules**:
- sessionId는 유효해야 함 (Table의 현재 sessionId와 일치)
- orderItems는 1개 이상이어야 함
- 각 orderItem의 menuId는 존재하고 품절이 아니어야 함
- 각 orderItem의 quantity는 해당 메뉴의 minQuantity ~ maxQuantity 범위 내
- totalAmount는 모든 orderItem의 subtotal 합계와 일치
- orderNumber는 YYYYMMDD-NNN 형식으로 자동 생성
  - NNN: 해당 날짜의 순번 (001부터 시작, 3자리 zero-padding)
- 초기 orderStatus는 PENDING

**Order Number Generation Logic**:
1. 현재 날짜 (YYYYMMDD) 추출
2. 해당 날짜의 마지막 주문 번호 조회
3. 순번 +1 (없으면 001)
4. YYYYMMDD-NNN 형식으로 조합

**Error Conditions**:
- `INVALID_SESSION`: 유효하지 않은 세션
- `EMPTY_ORDER`: 주문 항목 없음
- `MENU_NOT_FOUND`: 존재하지 않는 메뉴
- `MENU_SOLD_OUT`: 품절된 메뉴
- `INVALID_QUANTITY`: 수량 범위 초과
- `AMOUNT_MISMATCH`: 총 금액 불일치

---

### 3.2 주문 상태 변경 규칙

**Rule ID**: ORDER-002  
**Description**: 주문 상태 전이 규칙

**State Transition**:
```
PENDING → PREPARING → COMPLETED
```

**Validation Rules**:
- orderId는 존재해야 함
- 상태 전이는 순차적이어야 함 (역방향 불가)
- 상태 변경 시 OrderStatusHistory 레코드 생성
- 상태 변경 시 updatedAt 자동 갱신

**State Transition Rules**:
- PENDING → PREPARING: 관리자가 주문 확인 (수동 또는 자동)
- PREPARING → COMPLETED: 타이머 기반 자동 전이 (5분 후)

**OrderStatusHistory Record**:
- previousStatus: 이전 상태
- newStatus: 새 상태
- changedAt: 변경 일시
- changedBy: "SYSTEM" (자동) 또는 adminId (수동)

**Error Conditions**:
- `ORDER_NOT_FOUND`: 존재하지 않는 주문
- `INVALID_STATE_TRANSITION`: 잘못된 상태 전이

---

### 3.3 주문 삭제 규칙

**Rule ID**: ORDER-003  
**Description**: 주문 삭제 (관리자 전용)

**Validation Rules**:
- orderId는 존재해야 함
- 관리자 권한 필요
- 삭제 시 OrderItem도 함께 삭제 (CASCADE)
- 삭제 시 OrderStatusHistory도 함께 삭제 (CASCADE)

**Error Conditions**:
- `ORDER_NOT_FOUND`: 존재하지 않는 주문
- `UNAUTHORIZED`: 권한 없음

---

### 3.4 주문 내역 조회 규칙

**Rule ID**: ORDER-004  
**Description**: 고객 주문 내역 조회

**Validation Rules**:
- sessionId는 유효해야 함
- 해당 세션의 주문만 조회 (completedAt IS NULL)
- 최신 주문부터 정렬 (createdAt DESC)

**Response Format**:
- Order 정보 + OrderItem 배열 (Nested)

**Error Conditions**:
- `INVALID_SESSION`: 유효하지 않은 세션

---

## 4. Table Management Rules

### 4.1 테이블 세션 종료 규칙

**Rule ID**: TABLE-001  
**Description**: 테이블 세션 종료 및 주문 완료 처리

**Validation Rules**:
- tableId는 존재해야 함
- 해당 테이블의 모든 주문 조회 (sessionId 일치)
- 모든 주문의 completedAt 필드를 현재 시각으로 설정
- Table의 sessionId를 NULL로 설정

**Error Conditions**:
- `TABLE_NOT_FOUND`: 존재하지 않는 테이블
- `NO_ACTIVE_SESSION`: 활성 세션 없음

---

### 4.2 과거 주문 내역 조회 규칙

**Rule ID**: TABLE-002  
**Description**: 테이블의 과거 주문 내역 조회

**Validation Rules**:
- tableId는 존재해야 함
- completedAt IS NOT NULL인 주문만 조회
- 날짜 필터 적용 (선택)
- 최신 주문부터 정렬 (completedAt DESC)
- 페이지네이션 적용 (page, size)

**Query Parameters**:
- startDate: 시작 날짜 (선택)
- endDate: 종료 날짜 (선택)
- page: 페이지 번호 (기본값: 0)
- size: 페이지 크기 (기본값: 20)

**Error Conditions**:
- `TABLE_NOT_FOUND`: 존재하지 않는 테이블
- `INVALID_DATE_RANGE`: 잘못된 날짜 범위

---

## 5. Category Management Rules

### 5.1 카테고리 생성 규칙

**Rule ID**: CATEGORY-001  
**Description**: 카테고리 생성 시 검증

**Validation Rules**:
- categoryName은 1~50자 이내
- level은 1 또는 2
- level=1인 경우 parentCategoryId는 NULL
- level=2인 경우 parentCategoryId는 존재하는 level=1 카테고리여야 함
- 같은 매장 내에서 categoryName 중복 불가

**Error Conditions**:
- `INVALID_CATEGORY_NAME`: 카테고리 이름 길이 초과 또는 중복
- `INVALID_LEVEL`: level이 1 또는 2가 아님
- `INVALID_PARENT`: 존재하지 않거나 level=2인 부모 카테고리

---

## 6. File Upload Rules

### 6.1 메뉴 이미지 업로드 규칙

**Rule ID**: FILE-001  
**Description**: 메뉴 이미지 파일 업로드 검증

**Validation Rules**:
- 파일 크기: 최대 5MB
- 파일 형식: JPEG, PNG, GIF만 허용
- 파일 이름: UUID 기반 고유 이름 생성
- 저장 경로: `/uploads/menus/{storeId}/{filename}`
- 기존 이미지가 있으면 삭제 후 새 이미지 저장

**Error Conditions**:
- `FILE_TOO_LARGE`: 파일 크기 초과
- `INVALID_FILE_TYPE`: 지원하지 않는 파일 형식
- `UPLOAD_FAILED`: 파일 업로드 실패

---

## 7. Data Validation Rules

### 7.1 공통 검증 규칙

**Rule ID**: VALIDATION-001  
**Description**: 모든 API 요청에 적용되는 공통 검증

**Validation Rules**:
- UUID 형식 검증 (storeId, sessionId)
- 날짜 형식 검증 (ISO 8601)
- 문자열 길이 검증
- 숫자 범위 검증
- 필수 필드 검증 (NOT NULL)

**Error Response Format**:
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "ERROR_CODE",
    "message": "에러 메시지",
    "details": "상세 정보"
  }
}
```

---

### 7.2 페이지네이션 규칙

**Rule ID**: VALIDATION-002  
**Description**: 페이지네이션 파라미터 검증

**Validation Rules**:
- page: 0 이상의 정수 (기본값: 0)
- size: 1~100 범위의 정수 (기본값: 20)

**Response Format**:
```json
{
  "success": true,
  "data": {
    "content": [...],
    "page": 0,
    "size": 20,
    "totalElements": 100,
    "totalPages": 5
  },
  "error": null
}
```

---

## 8. Caching Rules

### 8.1 메뉴 캐싱 규칙

**Rule ID**: CACHE-001  
**Description**: 메뉴 조회 결과 캐싱

**Caching Strategy**:
- Cache Name: `menus`
- Cache Key: `storeId:categoryId`
- TTL: 5분
- Eviction: 메뉴 생성/수정/삭제 시 해당 storeId의 모든 캐시 삭제

**Annotations**:
- `@Cacheable(value = "menus", key = "#storeId + ':' + #categoryId")`
- `@CacheEvict(value = "menus", allEntries = true, condition = "#result.storeId != null")`

---

## 9. Transaction Rules

### 9.1 주문 생성 트랜잭션

**Rule ID**: TRANSACTION-001  
**Description**: 주문 생성 시 트랜잭션 관리

**Transaction Scope**:
1. Order 엔티티 저장
2. OrderItem 엔티티 저장 (여러 개)
3. OrderStatusHistory 엔티티 저장 (초기 상태)

**Rollback Conditions**:
- 메뉴 품절
- 수량 범위 초과
- 금액 불일치
- DB 제약조건 위반

---

### 9.2 테이블 세션 종료 트랜잭션

**Rule ID**: TRANSACTION-002  
**Description**: 테이블 세션 종료 시 트랜잭션 관리

**Transaction Scope**:
1. 해당 테이블의 모든 주문 조회
2. 모든 주문의 completedAt 업데이트
3. Table의 sessionId를 NULL로 업데이트

**Rollback Conditions**:
- 테이블 없음
- 활성 세션 없음
- DB 제약조건 위반

---

## 10. Error Handling Rules

### 10.1 에러 코드 정의

| Error Code | HTTP Status | Description |
|------------|-------------|-------------|
| INVALID_STORE | 404 | 존재하지 않는 매장 |
| INVALID_TABLE | 404 | 존재하지 않는 테이블 |
| INVALID_PASSWORD | 401 | 비밀번호 불일치 |
| INVALID_CREDENTIALS | 401 | 인증 실패 |
| INVALID_TOKEN | 401 | 유효하지 않은 토큰 |
| EXPIRED_TOKEN | 401 | 만료된 토큰 |
| UNAUTHORIZED | 403 | 권한 없음 |
| INVALID_SESSION | 400 | 유효하지 않은 세션 |
| MENU_NOT_FOUND | 404 | 존재하지 않는 메뉴 |
| MENU_SOLD_OUT | 400 | 품절된 메뉴 |
| ORDER_NOT_FOUND | 404 | 존재하지 않는 주문 |
| INVALID_QUANTITY | 400 | 수량 범위 초과 |
| AMOUNT_MISMATCH | 400 | 금액 불일치 |
| INVALID_STATE_TRANSITION | 400 | 잘못된 상태 전이 |
| FILE_TOO_LARGE | 400 | 파일 크기 초과 |
| INVALID_FILE_TYPE | 400 | 지원하지 않는 파일 형식 |
| UPLOAD_FAILED | 500 | 파일 업로드 실패 |
| INTERNAL_SERVER_ERROR | 500 | 서버 내부 오류 |

---

### 10.2 에러 로깅 규칙

**Rule ID**: ERROR-001  
**Description**: 에러 발생 시 로깅 규칙

**Logging Strategy**:
- 로그 레벨: ERROR (500번대), WARN (400번대), INFO (정상)
- 로그 파일: `/logs/application-{date}.log`
- 로그 포맷: `[{timestamp}] [{level}] [{class}] {message}`
- 스택 트레이스: ERROR 레벨만 포함

**Logged Information**:
- 요청 URL
- 요청 메서드
- 요청 파라미터
- 에러 코드
- 에러 메시지
- 스택 트레이스 (ERROR 레벨)

---

## Business Rules Summary

### Total Rules: 25
- Authentication & Authorization: 3
- Menu Management: 4
- Order Management: 4
- Table Management: 2
- Category Management: 1
- File Upload: 1
- Data Validation: 2
- Caching: 1
- Transaction: 2
- Error Handling: 2

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
