# Integration Test Instructions

## 목적

Frontend와 Backend 간의 통합을 테스트하여 전체 시스템이 올바르게 작동하는지 확인합니다.

---

## 테스트 시나리오

### Scenario 1: 메뉴 조회 (Frontend → Backend)

**Description**: 고객이 메뉴 목록을 조회하는 시나리오

**Setup**:
1. Backend 서버 실행 (`mvn spring-boot:run`)
2. Frontend 서버 실행 (`http-server -p 3000`)
3. 테스트 데이터 준비 (Menu 데이터 DB 삽입)

**Test Steps**:
1. 브라우저에서 `http://localhost:3000/index.html` 접속
2. 개발자 도구 Network 탭 열기
3. 메뉴 페이지 로드 확인
4. API 요청 확인: `GET /api/customer/menus`

**Expected Results**:
- HTTP Status: 200 OK
- Response Body:
  ```json
  {
    "success": true,
    "data": [
      {
        "menuId": 1,
        "menuName": "Test Menu",
        "price": 10000,
        "category1": "음료",
        "category2": "커피",
        "isSoldOut": false
      }
    ]
  }
  ```
- Frontend에 메뉴 카드 렌더링

**Cleanup**: 테스트 데이터 삭제 (선택 사항)

---

### Scenario 2: 장바구니 → 주문 생성 (Frontend → Backend)

**Description**: 고객이 장바구니에 담은 메뉴를 주문하는 시나리오

**Setup**:
1. Backend 서버 실행
2. Frontend 서버 실행
3. 테스트용 테이블 세션 생성
4. 장바구니에 메뉴 추가

**Test Steps**:
1. 장바구니에 메뉴 2개 추가
2. "주문하기" 버튼 클릭
3. API 요청 확인: `POST /api/customer/orders`
4. 주문 완료 메시지 확인
5. 주문 내역 페이지로 리다이렉트 확인

**Expected Results**:
- HTTP Status: 201 Created
- Response Body:
  ```json
  {
    "success": true,
    "data": {
      "orderId": 1,
      "orderNumber": "ORD-20260311-0001",
      "status": "PENDING",
      "totalAmount": 25000
    }
  }
  ```
- 장바구니 비워짐
- 주문 내역 페이지에 새 주문 표시

**Cleanup**: 테스트 주문 삭제

---

### Scenario 3: 관리자 로그인 → 주문 모니터링 (Frontend → Backend)

**Description**: 관리자가 로그인하여 실시간 주문을 모니터링하는 시나리오

**Setup**:
1. Backend 서버 실행
2. Frontend 서버 실행
3. 테스트용 관리자 계정 생성
4. 테스트용 주문 데이터 생성

**Test Steps**:
1. `http://localhost:3000/admin.html` 접속
2. 관리자 로그인 (username: admin, password: test)
3. API 요청 확인: `POST /api/admin/login`
4. JWT 토큰 Cookie 저장 확인
5. 주문 모니터링 페이지 로드
6. API 요청 확인: `GET /api/admin/orders`
7. Polling 동작 확인 (2-5초 간격)

**Expected Results**:
- 로그인 성공: HTTP Status 200 OK
- JWT 토큰 Cookie 저장됨
- 주문 목록 조회 성공
- 테이블별 주문 그리드 렌더링
- Polling으로 주문 상태 자동 업데이트

**Cleanup**: 테스트 세션 종료

---

### Scenario 4: 주문 상태 변경 (Frontend → Backend)

**Description**: 관리자가 주문 상태를 변경하는 시나리오

**Setup**:
1. Backend 서버 실행
2. Frontend 서버 실행
3. 관리자 로그인
4. PENDING 상태의 주문 생성

**Test Steps**:
1. 주문 모니터링 페이지에서 PENDING 주문 확인
2. "수락" 버튼 클릭
3. API 요청 확인: `PUT /api/admin/orders/{orderId}/status`
4. 주문 상태가 ACCEPTED로 변경 확인
5. "완료" 버튼 클릭
6. 주문 상태가 COMPLETED로 변경 확인

**Expected Results**:
- 상태 변경 성공: HTTP Status 200 OK
- Response Body:
  ```json
  {
    "success": true,
    "data": {
      "orderId": 1,
      "status": "ACCEPTED"
    }
  }
  ```
- UI에서 주문 상태 즉시 업데이트
- 버튼 상태 변경 (수락 → 완료)

**Cleanup**: 테스트 주문 삭제

---

## 통합 테스트 환경 설정

### 1. Backend 서버 시작

```bash
cd backend
mvn spring-boot:run
```

**확인**:
```bash
curl http://localhost:8080/actuator/health
# 응답: {"status":"UP"}
```

### 2. Frontend 서버 시작

```bash
cd frontend
npx http-server -p 3000
```

**확인**:
- 브라우저에서 `http://localhost:3000/index.html` 접속
- 페이지가 정상적으로 로드되는지 확인

### 3. 테스트 데이터 준비

#### Menu 데이터 삽입

```sql
INSERT INTO menu (menu_name, price, category1, category2, is_sold_out, created_at, updated_at)
VALUES 
  ('아메리카노', 4500, '음료', '커피', false, NOW(), NOW()),
  ('카페라떼', 5000, '음료', '커피', false, NOW(), NOW()),
  ('불고기버거', 8000, '식사', '버거', false, NOW(), NOW());
```

#### Admin 계정 생성

```sql
INSERT INTO admin (username, password, created_at)
VALUES ('admin', '$2a$10$...', NOW());  -- BCrypt 해시된 비밀번호
```

---

## 통합 테스트 실행

### 수동 테스트

1. **고객 플로우 테스트**:
   - 메뉴 조회 → 장바구니 추가 → 주문 생성 → 주문 내역 확인

2. **관리자 플로우 테스트**:
   - 로그인 → 주문 모니터링 → 주문 상태 변경 → 테이블 관리

### 자동화 테스트 (Playwright 사용 시)

```javascript
// frontend/tests/e2e/customer-order-flow.spec.js
import { test, expect } from '@playwright/test';

test('customer can order menu items', async ({ page }) => {
  // 메뉴 페이지 접속
  await page.goto('http://localhost:3000/index.html');
  
  // 메뉴 카드 확인
  await expect(page.locator('.menu-card')).toHaveCount(3);
  
  // 메뉴 추가
  await page.click('.btn-add-cart:first-child');
  await page.fill('input[name="quantity"]', '2');
  await page.click('.btn-confirm');
  
  // 장바구니 확인
  await page.click('.btn-cart');
  await expect(page.locator('.cart-item')).toHaveCount(1);
  
  // 주문하기
  await page.click('.btn-checkout');
  
  // 주문 완료 확인
  await expect(page.locator('.order-success')).toBeVisible();
});
```

---

## 서비스 간 통신 검증

### API 엔드포인트 테스트

#### 1. 고객 API

```bash
# 메뉴 조회
curl http://localhost:8080/api/customer/menus

# 주문 생성
curl -X POST http://localhost:8080/api/customer/orders \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {"menuId": 1, "quantity": 2, "unitPrice": 4500}
    ]
  }'

# 주문 내역 조회
curl http://localhost:8080/api/customer/orders \
  -H "Cookie: sessionId=xxx"
```

#### 2. 관리자 API

```bash
# 로그인
curl -X POST http://localhost:8080/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "test"
  }'

# 주문 목록 조회
curl http://localhost:8080/api/admin/orders \
  -H "Authorization: Bearer {token}"

# 주문 상태 변경
curl -X PUT http://localhost:8080/api/admin/orders/1/status \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{"status": "ACCEPTED"}'
```

---

## 로그 확인

### Backend 로그

```bash
# 애플리케이션 로그
tail -f backend/logs/application.log

# 에러 로그
tail -f backend/logs/error.log
```

**확인 사항**:
- API 요청/응답 로그
- SQL 쿼리 로그
- 에러 스택 트레이스

### Frontend 로그

**브라우저 개발자 도구**:
1. Console 탭: JavaScript 에러 확인
2. Network 탭: API 요청/응답 확인
3. Application 탭: Cookie, LocalStorage 확인

---

## Cleanup

### 테스트 데이터 삭제

```sql
-- 주문 데이터 삭제
DELETE FROM order_item WHERE order_id IN (SELECT order_id FROM orders WHERE table_number = 'TEST');
DELETE FROM orders WHERE table_number = 'TEST';

-- 테스트 메뉴 삭제
DELETE FROM menu WHERE menu_name LIKE 'Test%';
```

### 서버 종료

```bash
# Backend 종료 (Ctrl+C)
# Frontend 종료 (Ctrl+C)
```

---

## 문제 해결

### CORS 에러

**증상**: `Access-Control-Allow-Origin` 에러
**해결**: `WebConfig.java`에서 Frontend URL 추가

```java
@Override
public void addCorsMappings(CorsRegistry registry) {
    registry.addMapping("/**")
            .allowedOrigins("http://localhost:3000")
            .allowedMethods("GET", "POST", "PUT", "DELETE")
            .allowCredentials(true);
}
```

### 인증 실패

**증상**: 401 Unauthorized
**해결**: JWT 토큰 확인, Cookie 설정 확인

### Polling 동작 안 함

**증상**: 주문 상태가 자동 업데이트되지 않음
**해결**: PollingService 로그 확인, 네트워크 탭에서 요청 확인

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 통합 테스트 가이드
