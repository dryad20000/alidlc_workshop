# Frontend Unit - Business Logic Model

## Overview

Frontend Unit의 비즈니스 로직을 정의합니다. 고객용 UI, 관리자용 UI, 공통 로직으로 구분하여 각 영역의 핵심 비즈니스 프로세스를 설명합니다.

---

## 1. Customer UI Business Logic

### 1.1 자동 로그인 프로세스

**목적**: 테이블 QR 코드 스캔 후 자동 로그인 처리

**프로세스**:
```
1. 페이지 로드 시 Cookie에서 로그인 정보 확인
   - storeId, tableNumber, password 읽기
   
2. Cookie 정보가 있으면:
   a. Backend API 호출: POST /api/customer/login
   b. 성공 시:
      - sessionId를 Cookie에 저장
      - 메뉴 화면으로 이동
   c. 실패 시:
      - "관리자에게 문의하세요" 메시지 표시
      - Backend API 호출: POST /api/admin/notifications (로그인 실패 알림)
      
3. Cookie 정보가 없으면:
   - 초기 설정 화면 표시 (매장 ID, 테이블 번호, 비밀번호 입력)
```

**비즈니스 규칙**:
- Cookie 유효기간: 세션 종료 시까지 (브라우저 닫기 전까지)
- 로그인 실패 시 관리자 알림 자동 생성
- 재시도 기능 없음 (관리자 개입 필요)

---

### 1.2 메뉴 조회 및 탐색

**목적**: 2단계 계층 구조의 메뉴를 조회하고 탐색

**프로세스**:
```
1. 메뉴 화면 진입 시:
   a. Backend API 호출: GET /api/customer/menus
   b. 응답 데이터를 Nested 구조로 변환
      - 대분류 카테고리 배열
      - 각 대분류 안에 소분류 배열
      - 각 소분류 안에 메뉴 배열
   
2. 카테고리 선택 시:
   a. 선택된 카테고리의 메뉴 목록 필터링
   b. 메뉴 카드 렌더링 (이미지, 이름, 가격, 설명)
   
3. 메뉴 상세 보기:
   a. 메뉴 카드 클릭 시 상세 정보 모달 표시
   b. 수량 선택 UI 제공
   c. "장바구니 담기" 버튼 제공
```

**비즈니스 규칙**:
- 품절 메뉴는 표시하되 "품절" 표시 및 버튼 비활성화
- 메뉴 이미지 없을 시 기본 placeholder 이미지 표시
- 카테고리 간 빠른 이동 지원 (탭 또는 네비게이션)

---

### 1.3 장바구니 관리

**목적**: 주문할 메뉴를 장바구니에 담고 관리

**프로세스**:
```
1. 장바구니에 메뉴 추가:
   a. 메뉴 ID, 수량 입력
   b. 수량 제한 검증:
      - 메뉴의 minQuantity, maxQuantity 속성 확인
      - 범위 초과 시 에러 메시지 (토스트)
   c. LocalStorage에 저장:
      - 메뉴 ID, 수량, 단가만 저장
   d. 장바구니 UI 업데이트
   
2. 장바구니에서 메뉴 제거:
   a. 메뉴 ID로 항목 찾기
   b. LocalStorage에서 삭제
   c. 장바구니 UI 업데이트
   
3. 수량 변경:
   a. 증가/감소 버튼 클릭
   b. 수량 제한 검증
   c. LocalStorage 업데이트
   d. 총 금액 재계산
   
4. 총 금액 계산:
   a. 각 메뉴의 (단가 × 수량) 합산
   b. 실시간 업데이트
```

**비즈니스 규칙**:
- 장바구니는 LocalStorage에 저장 (페이지 새로고침 시에도 유지)
- 메뉴 정보는 저장하지 않음 (API 의존)
- 장바구니 표시 시 메뉴 ID로 Backend API 재조회하여 최신 정보 표시
- 수량 제한은 메뉴별 개별 설정 (minQuantity, maxQuantity 속성)
- 품절 메뉴는 장바구니 추가 불가

---

### 1.4 주문 생성

**목적**: 장바구니 내용을 기반으로 주문 생성

**프로세스**:
```
1. 주문 확인 화면:
   a. 장바구니 내용 표시 (메뉴 이름, 수량, 단가, 소계)
   b. 총 금액 표시
   c. "주문하기" 버튼 제공
   
2. 주문 생성:
   a. Backend API 호출: POST /api/customer/orders
      - 요청 데이터: tableId, sessionId, orderItems[]
   b. 로딩 상태 표시 (프로그레스 바 + 메시지)
   c. 성공 시:
      - 주문 번호 표시
      - "주문이 완료되었습니다" 메시지 (3초)
      - 장바구니 비우기 (LocalStorage 삭제)
      - 주문 내역 화면으로 자동 리다이렉트
   d. 실패 시:
      - 에러 메시지 (토스트)
      - 장바구니 유지
      - "재시도" 버튼 제공
      
3. 주문 내역 화면:
   a. 현재 세션의 주문 목록 표시
   b. "메뉴로 돌아가기" 버튼 제공
```

**비즈니스 규칙**:
- 최소 주문 금액 제한 없음 (1개 메뉴만 있어도 주문 가능)
- 주문 생성 실패 시 장바구니 유지
- 주문 완료 메시지는 3초 동안 표시 후 자동 리다이렉트
- 주문 내역 화면에서 주문 상태 실시간 업데이트 (Polling)

---

### 1.5 주문 내역 조회

**목적**: 현재 세션의 주문 내역 조회

**프로세스**:
```
1. 주문 내역 화면 진입:
   a. Backend API 호출: GET /api/customer/orders
      - 쿼리 파라미터: tableId, sessionId
   b. 주문 목록 렌더링 (시간 역순)
   
2. 주문 상태 업데이트 (Polling):
   a. 동적 간격 Polling:
      - 신규 주문 있으면: 2초 간격
      - 신규 주문 없으면: 5초 간격
   b. 상태 변경 감지 시 UI 업데이트
   
3. 주문 상세 정보:
   a. 주문 번호, 시각, 메뉴 목록, 총 금액, 상태 표시
   b. 상태: PENDING (대기중), PREPARING (준비중), COMPLETED (완료)
```

**비즈니스 규칙**:
- 현재 세션의 주문만 표시
- 주문 상태는 문자열로 표시 (PENDING, PREPARING, COMPLETED)
- Polling 간격은 동적 조정 (신규 주문 여부에 따라)

---

## 2. Admin UI Business Logic

### 2.1 관리자 인증

**목적**: 관리자 로그인 및 JWT 토큰 관리

**프로세스**:
```
1. 로그인 화면:
   a. 매장 ID, 사용자명, 비밀번호 입력
   b. "로그인" 버튼 클릭
   
2. 로그인 처리:
   a. 입력 검증 (제출 시에만)
   b. Backend API 호출: POST /api/admin/login
   c. 로딩 상태 표시 (프로그레스 바 + 메시지)
   d. 성공 시:
      - JWT 토큰을 Cookie에 저장
      - 관리자 대시보드로 이동
   e. 실패 시:
      - 에러 메시지 (토스트)
      - "재시도" 버튼 제공
      
3. 세션 관리:
   a. JWT 토큰 유효기간: 16시간
   b. 토큰 만료 시:
      - 자동 로그아웃
      - 로그인 화면으로 이동
```

**비즈니스 규칙**:
- JWT 토큰은 Cookie에 저장
- 토큰 만료 시 자동 로그아웃 (Refresh Token 없음)
- 로그인 실패 시 재시도 가능

---

### 2.2 실시간 주문 모니터링

**목적**: 매장의 모든 주문을 실시간으로 모니터링

**프로세스**:
```
1. 주문 모니터링 화면:
   a. Backend API 호출: GET /api/admin/orders
   b. 테이블별 그리드 렌더링
      - 각 테이블: 카드 형태
      - 표시 정보: 테이블 번호, 총 주문액, 최신 주문 미리보기
   
2. Polling 업데이트:
   a. 동적 간격 Polling:
      - 신규 주문 있으면: 2초 간격
      - 신규 주문 없으면: 5초 간격
   b. 신규 주문 감지 시:
      - 해당 테이블 카드 강조 (색상, 애니메이션)
      - 알림 사운드 (선택 사항)
   
3. 주문 상태 변경:
   a. 테이블 카드 클릭 시 주문 상세 모달 표시
   b. 상태 변경 버튼 제공:
      - PENDING → PREPARING
      - PREPARING → COMPLETED
   c. Backend API 호출: PUT /api/admin/orders/{orderId}/status
   d. 성공 시 UI 업데이트
```

**비즈니스 규칙**:
- 매장의 모든 테이블 주문 표시
- 신규 주문은 시각적으로 강조
- Polling 간격은 동적 조정
- 주문 상태는 순차적으로만 변경 가능

---

### 2.3 테이블 관리

**목적**: 테이블 세션 관리 및 주문 삭제

**프로세스**:
```
1. 주문 삭제:
   a. 주문 상세 모달에서 "삭제" 버튼 클릭
   b. 확인 팝업 표시: "정말 삭제하시겠습니까?"
   c. 확인 시:
      - Backend API 호출: DELETE /api/admin/orders/{orderId}
      - 성공 시 UI에서 주문 제거
   
2. 테이블 세션 종료:
   a. 테이블 카드에서 "세션 종료" 버튼 클릭
   b. 확인 팝업 표시: "테이블 세션을 종료하시겠습니까?"
   c. 확인 시:
      - Backend API 호출: POST /api/admin/tables/{tableId}/complete
      - 주문 이력 저장 (Backend에서 처리)
      - 현재 주문 삭제
      - 새 세션 ID 생성
      
3. 과거 주문 내역 조회:
   a. 테이블 카드에서 "내역 보기" 버튼 클릭
   b. 과거 주문 내역 모달 표시
   c. Backend API 호출: GET /api/admin/tables/{tableId}/history
   d. 날짜 필터링 UI 제공
```

**비즈니스 규칙**:
- 주문 삭제 시 확인 팝업 필수
- 테이블 세션 종료 시 주문 이력 자동 저장
- 과거 주문 내역은 날짜별 필터링 가능

---

### 2.4 메뉴 관리

**목적**: 메뉴 CRUD 작업 및 품절 처리

**프로세스**:
```
1. 메뉴 목록 조회:
   a. Backend API 호출: GET /api/admin/menus
   b. 2단계 계층 구조로 렌더링 (Nested)
   
2. 메뉴 추가:
   a. "메뉴 추가" 버튼 클릭
   b. 메뉴 추가 폼 표시:
      - 메뉴 이름, 가격, 설명, 이미지, 카테고리, 수량 제한
   c. 이미지 업로드:
      - FormData 사용 (multipart/form-data)
   d. Backend API 호출: POST /api/admin/menus
   e. 성공 시 메뉴 목록 새로고침
   
3. 메뉴 수정:
   a. 메뉴 카드에서 "수정" 버튼 클릭
   b. 메뉴 수정 폼 표시 (기존 데이터 로드)
   c. Backend API 호출: PUT /api/admin/menus/{menuId}
   
4. 메뉴 삭제:
   a. 메뉴 카드에서 "삭제" 버튼 클릭
   b. 확인 팝업 표시
   c. Backend API 호출: DELETE /api/admin/menus/{menuId}
   
5. 품절 설정:
   a. 메뉴 카드에서 "품절" 토글 버튼 클릭
   b. Backend API 호출: PUT /api/admin/menus/{menuId}/soldout
   c. 성공 시 UI 업데이트 (품절 표시)
```

**비즈니스 규칙**:
- 메뉴 이미지는 FormData로 업로드
- 메뉴 삭제 시 확인 팝업 필수
- 품절 메뉴는 고객 화면에서 버튼 비활성화
- 메뉴 수량 제한 (minQuantity, maxQuantity) 설정 가능

---

## 3. Common Business Logic

### 3.1 API 통신

**목적**: Backend API와의 통신 처리

**프로세스**:
```
1. API Client 초기화:
   a. Base URL 설정 (환경 변수 또는 설정 파일)
   b. 기본 헤더 설정 (Content-Type: application/json)
   
2. API 요청:
   a. 관리자 API 요청 시:
      - Cookie에서 JWT 토큰 읽기
      - Authorization 헤더에 토큰 추가
   b. 고객 API 요청 시:
      - Cookie에서 sessionId 읽기
      - 요청 파라미터에 sessionId 포함
   c. 로딩 상태 표시 (프로그레스 바 + 메시지)
   
3. 에러 처리:
   a. 네트워크 에러:
      - 에러 메시지 (토스트)
      - "재시도" 버튼 제공
   b. 3회 이상 실패 시:
      - "관리자에게 문의하세요" 메시지
      - Backend API 호출: POST /api/admin/notifications
   c. 401 Unauthorized (관리자):
      - 자동 로그아웃
      - 로그인 화면으로 이동
```

**비즈니스 규칙**:
- API Base URL은 환경 변수 또는 설정 파일에서 로드
- JWT 토큰은 API Client에서 자동으로 헤더에 추가
- 에러 발생 시 수동 재시도 (사용자가 "재시도" 버튼 클릭)
- 3회 이상 실패 시 관리자 알림 생성

---

### 3.2 Polling Service

**목적**: 주문 상태 실시간 업데이트

**프로세스**:
```
1. Polling 시작:
   a. 초기 간격: 3초
   b. Backend API 호출 (주문 목록 조회)
   c. 응답 데이터와 현재 데이터 비교
   
2. 신규 주문 감지:
   a. 새로운 주문 ID 발견 시:
      - Polling 간격을 2초로 단축
      - 신규 주문 강조 표시
   b. 신규 주문 없으면:
      - Polling 간격을 5초로 연장
   
3. Polling 중지:
   a. 화면 이탈 시 Polling 중지
   b. 메모리 누수 방지
```

**비즈니스 규칙**:
- Polling 간격은 동적 조정 (2초 ~ 5초)
- 화면 이탈 시 자동 중지
- 신규 주문 감지 시 간격 단축

---

### 3.3 상태 관리

**목적**: 전역 상태 관리 (간단한 Store 패턴)

**프로세스**:
```
1. Store 초기화:
   a. 전역 상태 객체 생성
   b. 상태 변경 리스너 등록
   
2. 상태 업데이트:
   a. setState(key, value) 호출
   b. 상태 변경 이벤트 발생
   c. 등록된 리스너 실행
   
3. 상태 조회:
   a. getState(key) 호출
   b. 현재 상태 값 반환
```

**관리 대상 상태**:
- 로그인 정보 (sessionId, JWT 토큰)
- 장바구니 데이터
- 현재 선택된 카테고리
- Polling 상태 (활성/비활성)

**비즈니스 규칙**:
- 전역 상태 객체 사용 (간단한 Store 패턴)
- 상태 변경 시 이벤트 발생
- 컴포넌트는 상태 변경 리스너 등록

---

## 4. Data Flow Summary

### Customer Flow
```
1. 자동 로그인 → Cookie 확인 → Backend API 호출
2. 메뉴 조회 → Backend API 호출 → Nested 구조 변환 → 렌더링
3. 장바구니 추가 → LocalStorage 저장 → UI 업데이트
4. 주문 생성 → Backend API 호출 → 장바구니 비우기 → 주문 내역 화면
5. 주문 내역 조회 → Backend API 호출 → Polling 업데이트
```

### Admin Flow
```
1. 관리자 로그인 → Backend API 호출 → JWT 토큰 저장
2. 주문 모니터링 → Backend API 호출 → Polling 업데이트 → 신규 주문 강조
3. 주문 상태 변경 → Backend API 호출 → UI 업데이트
4. 테이블 관리 → 주문 삭제/세션 종료 → Backend API 호출
5. 메뉴 관리 → CRUD 작업 → Backend API 호출 → 메뉴 목록 새로고침
```

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
