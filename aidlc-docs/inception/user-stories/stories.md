# User Stories

## 고객용 스토리 (Customer Stories)

### Story 1: 테이블 자동 로그인 및 세션 관리

**As a** 고객 (Customer)  
**I want to** 별도의 로그인 절차 없이 테이블 태블릿에서 자동으로 로그인되기를  
**So that** 즉시 메뉴를 보고 주문할 수 있다

**Acceptance Criteria:**
- **Given** 관리자가 테이블 태블릿을 초기 설정했을 때
- **When** 고객이 태블릿 브라우저를 열면
- **Then** 자동으로 로그인되어 메뉴 화면이 표시된다

- **Given** 테이블 태블릿이 자동 로그인 설정되어 있을 때
- **When** 페이지를 새로고침하거나 브라우저를 다시 열면
- **Then** 저장된 로그인 정보로 자동 로그인된다

**Priority**: High  
**Story Points**: 3  
**Dependencies**: None

---

### Story 2: 메뉴 조회 및 탐색

**As a** 고객 (Customer)  
**I want to** 카테고리별로 메뉴를 쉽게 탐색하고 상세 정보를 확인하기를  
**So that** 원하는 메뉴를 빠르게 찾고 선택할 수 있다

**Acceptance Criteria:**
- **Given** 고객이 메뉴 화면에 있을 때
- **When** 대분류 카테고리(음료, 식사, 디저트)를 선택하면
- **Then** 해당 대분류의 소분류 목록이 표시된다

- **Given** 소분류 카테고리를 선택했을 때
- **When** 해당 카테고리의 메뉴 목록을 보면
- **Then** 각 메뉴의 이름, 가격, 설명, 이미지가 카드 형태로 표시된다

- **Given** 메뉴 카드를 볼 때
- **When** 메뉴 카드를 터치하면
- **Then** 메뉴 상세 정보가 표시되고 장바구니에 추가할 수 있다

**Priority**: High  
**Story Points**: 5  
**Dependencies**: None

---

### Story 3: 장바구니 관리

**As a** 고객 (Customer)  
**I want to** 선택한 메뉴를 장바구니에 담고 수량을 조절하기를  
**So that** 주문 전에 내용을 확인하고 수정할 수 있다

**Acceptance Criteria:**
- **Given** 메뉴를 선택했을 때
- **When** "장바구니에 추가" 버튼을 누르면
- **Then** 해당 메뉴가 장바구니에 추가되고 총 금액이 업데이트된다

- **Given** 장바구니에 메뉴가 있을 때
- **When** 수량 증가/감소 버튼을 누르면
- **Then** 수량이 변경되고 총 금액이 실시간으로 재계산된다

- **Given** 장바구니에 메뉴가 있을 때
- **When** 메뉴 삭제 버튼을 누르면
- **Then** 해당 메뉴가 장바구니에서 제거되고 총 금액이 업데이트된다

- **Given** 장바구니에 메뉴가 있을 때
- **When** 페이지를 새로고침하면
- **Then** 장바구니 내용이 유지된다 (로컬 저장)

**Priority**: High  
**Story Points**: 5  
**Dependencies**: Story 2

---

### Story 4: 주문 생성

**As a** 고객 (Customer)  
**I want to** 장바구니의 메뉴를 주문으로 확정하기를  
**So that** 주방에서 음식을 준비할 수 있다

**Acceptance Criteria:**
- **Given** 장바구니에 메뉴가 있을 때
- **When** "주문하기" 버튼을 누르면
- **Then** 주문 확인 화면이 표시되고 최종 주문 내역과 총 금액을 확인할 수 있다

- **Given** 주문 확인 화면에서
- **When** "주문 확정" 버튼을 누르면
- **Then** 주문이 서버로 전송되고 주문 번호가 생성된다

- **Given** 주문이 성공적으로 생성되었을 때
- **When** 주문 완료 메시지가 표시되면
- **Then** 5초 후 자동으로 메뉴 화면으로 리다이렉트되고 장바구니가 비워진다

- **Given** 주문 생성 중 오류가 발생했을 때
- **When** 오류 메시지가 표시되면
- **Then** 장바구니 내용이 유지되고 다시 시도할 수 있다

**Priority**: High  
**Story Points**: 5  
**Dependencies**: Story 3

---

### Story 5: 주문 내역 조회

**As a** 고객 (Customer)  
**I want to** 현재 테이블의 주문 내역을 확인하기를  
**So that** 무엇을 주문했는지 확인하고 주문 상태를 파악할 수 있다

**Acceptance Criteria:**
- **Given** 고객이 주문 내역 화면에 접근했을 때
- **When** 주문 내역 목록을 보면
- **Then** 현재 테이블 세션의 모든 주문이 시간 순으로 표시된다

- **Given** 주문 내역 목록을 볼 때
- **When** 각 주문을 확인하면
- **Then** 주문 번호, 주문 시각, 메뉴 목록, 수량, 금액, 주문 상태가 표시된다

- **Given** 주문 상태가 변경되었을 때
- **When** 주문 내역 화면을 새로고침하면
- **Then** 업데이트된 주문 상태가 표시된다 (대기중/준비중/완료)

- **Given** 테이블 세션이 종료되었을 때
- **When** 새로운 고객이 주문 내역을 확인하면
- **Then** 이전 고객의 주문 내역은 표시되지 않는다

**Priority**: Medium  
**Story Points**: 3  
**Dependencies**: Story 4

---

## 관리자용 스토리 (Admin Stories)

### Story 6: 관리자 인증

**As a** 매장 관리자 (Store Manager)  
**I want to** 안전하게 관리자 시스템에 로그인하기를  
**So that** 매장의 주문 및 메뉴를 관리할 수 있다

**Acceptance Criteria:**
- **Given** 관리자 로그인 화면에서
- **When** 매장 식별자, 사용자명, 비밀번호를 입력하고 로그인 버튼을 누르면
- **Then** JWT 토큰이 발급되고 관리자 대시보드로 이동한다

- **Given** 로그인에 성공했을 때
- **When** 16시간 이내에 페이지를 새로고침하면
- **Then** 세션이 유지되어 다시 로그인할 필요가 없다

- **Given** 로그인 후 16시간이 경과했을 때
- **When** 관리자 화면에 접근하면
- **Then** 자동으로 로그아웃되고 로그인 화면으로 리다이렉트된다

- **Given** 잘못된 인증 정보를 입력했을 때
- **When** 로그인을 시도하면
- **Then** 오류 메시지가 표시되고 로그인이 거부된다

**Priority**: High  
**Story Points**: 5  
**Dependencies**: None

---

### Story 7: 실시간 주문 모니터링

**As a** 매장 관리자 (Store Manager)  
**I want to** 모든 테이블의 주문을 실시간으로 모니터링하기를  
**So that** 주문을 놓치지 않고 효율적으로 처리할 수 있다

**Acceptance Criteria:**
- **Given** 관리자 대시보드에 접근했을 때
- **When** 주문 모니터링 화면을 보면
- **Then** 모든 테이블이 그리드 형태로 표시되고 각 테이블의 총 주문액이 표시된다

- **Given** 테이블 카드를 볼 때
- **When** 각 테이블 카드를 확인하면
- **Then** 최신 주문 n개가 미리보기로 표시된다 (주문 번호, 시각, 메뉴 축약, 금액)

- **Given** 신규 주문이 들어왔을 때
- **When** Polling 방식으로 주문 목록이 업데이트되면
- **Then** 2초 이내에 신규 주문이 표시되고 시각적으로 강조된다 (색상 변경, 애니메이션)

- **Given** 테이블 카드를 클릭했을 때
- **When** 상세 보기 모달이 열리면
- **Then** 해당 테이블의 전체 주문 목록과 메뉴 상세 정보가 표시된다

- **Given** 주문 상태를 변경하고 싶을 때
- **When** 주문 상태 버튼을 클릭하면
- **Then** 주문 상태가 변경되고 (대기중 → 준비중 → 완료) 화면에 즉시 반영된다

**Priority**: High  
**Story Points**: 8  
**Dependencies**: Story 6

---

### Story 8: 테이블 관리

**As a** 매장 관리자 (Store Manager)  
**I want to** 테이블별 주문 상태를 관리하고 세션을 제어하기를  
**So that** 테이블 회전율을 높이고 정확한 주문 관리를 할 수 있다

**Acceptance Criteria:**
- **Given** 관리자가 테이블 관리 화면에 접근했을 때
- **When** 특정 주문의 삭제 버튼을 누르면
- **Then** 확인 팝업이 표시되고 확인 시 주문이 즉시 삭제되며 총 주문액이 재계산된다

- **Given** 고객이 식사를 마치고 떠났을 때
- **When** "테이블 이용 완료" 버튼을 누르면
- **Then** 확인 팝업이 표시되고 확인 시 해당 세션의 주문 내역이 과거 이력으로 이동한다

- **Given** 테이블 세션이 종료되었을 때
- **When** 테이블 현재 주문 목록을 확인하면
- **Then** 주문 목록과 총 주문액이 0으로 리셋되어 새 고객이 깨끗한 상태로 시작할 수 있다

- **Given** 과거 주문 내역을 확인하고 싶을 때
- **When** "과거 내역" 버튼을 누르면
- **Then** 테이블별 과거 주문 목록이 시간 역순으로 표시되고 날짜 필터링이 가능하다

- **Given** 과거 주문 내역을 볼 때
- **When** 각 주문을 확인하면
- **Then** 주문 번호, 시각, 메뉴 목록, 총 금액, 매장 이용 완료 시각이 표시된다

**Priority**: High  
**Story Points**: 8  
**Dependencies**: Story 6, Story 7

---

### Story 9: 메뉴 관리

**As a** 매장 관리자 (Store Manager)  
**I want to** 메뉴를 동적으로 관리하기를  
**So that** 메뉴 변경, 가격 조정, 품절 처리를 즉시 반영할 수 있다

**Acceptance Criteria:**
- **Given** 메뉴 관리 화면에 접근했을 때
- **When** 메뉴 목록을 보면
- **Then** 2단계 계층 구조(대분류/소분류)로 모든 메뉴가 표시된다

- **Given** 새 메뉴를 추가하고 싶을 때
- **When** "메뉴 추가" 버튼을 누르고 메뉴명, 가격, 설명, 카테고리, 이미지를 입력하면
- **Then** 새 메뉴가 데이터베이스에 저장되고 고객 화면에 즉시 표시된다

- **Given** 기존 메뉴를 수정하고 싶을 때
- **When** 메뉴 수정 버튼을 누르고 정보를 변경하면
- **Then** 변경 사항이 저장되고 고객 화면에 즉시 반영된다

- **Given** 메뉴를 삭제하고 싶을 때
- **When** 메뉴 삭제 버튼을 누르고 확인하면
- **Then** 메뉴가 삭제되고 고객 화면에서 더 이상 표시되지 않는다

- **Given** 메뉴가 품절되었을 때
- **When** "품절 설정" 버튼을 누르면
- **Then** 해당 메뉴가 품절로 표시되고 고객이 주문할 수 없게 된다

- **Given** 품절된 메뉴가 다시 준비되었을 때
- **When** "품절 해제" 버튼을 누르면
- **Then** 메뉴가 다시 주문 가능한 상태로 변경된다

- **Given** 메뉴 노출 순서를 변경하고 싶을 때
- **When** 드래그 앤 드롭 또는 순서 변경 버튼을 사용하면
- **Then** 메뉴 노출 순서가 변경되고 고객 화면에 즉시 반영된다

**Priority**: High  
**Story Points**: 8  
**Dependencies**: Story 6

---

## Story Summary

### Total Stories: 9
- **Customer Stories**: 5
- **Admin Stories**: 4

### Priority Breakdown
- **High Priority**: 8 stories
- **Medium Priority**: 1 story

### Total Story Points: 50

### Story Dependencies
```
Story 1 (자동 로그인) → Story 2 (메뉴 조회) → Story 3 (장바구니) → Story 4 (주문 생성) → Story 5 (주문 내역)
Story 6 (관리자 인증) → Story 7 (주문 모니터링) → Story 8 (테이블 관리)
Story 6 (관리자 인증) → Story 9 (메뉴 관리)
```

---

## INVEST Criteria Validation

모든 스토리는 INVEST 기준을 충족합니다:

- **Independent**: 각 스토리는 독립적으로 구현 가능 (의존성은 명시됨)
- **Negotiable**: 구현 방법은 협의 가능
- **Valuable**: 각 스토리는 사용자에게 명확한 가치 제공
- **Estimable**: 각 스토리는 추정 가능한 크기 (Story Points 할당)
- **Small**: 각 스토리는 적절한 크기로 분해됨
- **Testable**: 각 스토리는 명확한 Acceptance Criteria 보유

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**총 스토리 수**: 9  
**총 Story Points**: 50
