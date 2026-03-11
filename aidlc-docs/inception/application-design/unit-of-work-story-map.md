# Unit of Work Story Mapping

## Story Distribution Overview

총 9개의 User Stories를 2개의 Unit of Work에 매핑합니다.

---

## Story Mapping Matrix

| Story ID | Story Name | Frontend Unit | Backend Unit | Priority |
|----------|-----------|---------------|--------------|----------|
| Story 1 | 테이블 자동 로그인 및 세션 관리 | ✓ | ✓ | High |
| Story 2 | 메뉴 조회 및 탐색 | ✓ | ✓ | High |
| Story 3 | 장바구니 관리 | ✓ | - | High |
| Story 4 | 주문 생성 | ✓ | ✓ | High |
| Story 5 | 주문 내역 조회 | ✓ | ✓ | Medium |
| Story 6 | 관리자 인증 | ✓ | ✓ | High |
| Story 7 | 실시간 주문 모니터링 | ✓ | ✓ | High |
| Story 8 | 테이블 관리 | ✓ | ✓ | High |
| Story 9 | 메뉴 관리 | ✓ | ✓ | High |

---

## Frontend Unit Story Details

### Story 1: 테이블 자동 로그인 및 세션 관리 (Frontend)

**Frontend Responsibilities**:
- Cookie에 로그인 정보 저장
- 자동 로그인 UI 처리
- 로그인 실패 시 초기 설정 화면 표시

**Components**:
- LoginComponent

**Acceptance Criteria (Frontend)**:
- Cookie에서 로그인 정보 읽기
- 자동 로그인 API 호출
- 로그인 성공 시 메뉴 화면으로 이동
- 로그인 실패 시 초기 설정 화면 표시

---

### Story 2: 메뉴 조회 및 탐색 (Frontend)

**Frontend Responsibilities**:
- 카테고리 네비게이션 렌더링
- 메뉴 카드 렌더링
- 메뉴 상세 정보 모달 표시

**Components**:
- MenuComponent

**Acceptance Criteria (Frontend)**:
- 대분류/소분류 카테고리 표시
- 메뉴 카드 형태로 렌더링 (이미지, 이름, 가격, 설명)
- 터치 친화적 UI (최소 44x44px 버튼)
- 카테고리 간 빠른 이동

---

### Story 3: 장바구니 관리 (Frontend Only)

**Frontend Responsibilities**:
- 장바구니에 메뉴 추가/삭제
- 수량 조절
- 총 금액 실시간 계산
- LocalStorage에 장바구니 저장

**Components**:
- CartComponent

**Acceptance Criteria (Frontend)**:
- 메뉴 추가/삭제 기능
- 수량 증가/감소 버튼
- 총 금액 자동 계산
- 페이지 새로고침 시에도 장바구니 유지

**Note**: 이 스토리는 Frontend만 관련 (Backend 불필요)

---

### Story 4: 주문 생성 (Frontend)

**Frontend Responsibilities**:
- 주문 확인 화면 표시
- 주문 확정 버튼 처리
- 주문 성공 메시지 표시 (5초)
- 메뉴 화면으로 자동 리다이렉트
- 장바구니 비우기

**Components**:
- OrderComponent
- CartComponent

**Acceptance Criteria (Frontend)**:
- 주문 확인 화면에서 최종 내역 표시
- 주문 확정 시 Backend API 호출
- 주문 번호 표시
- 5초 후 자동 리다이렉트
- 장바구니 자동 비우기

---

### Story 5: 주문 내역 조회 (Frontend)

**Frontend Responsibilities**:
- 주문 내역 목록 렌더링
- 주문 상세 정보 표시
- 주문 상태 표시 (대기중/준비중/완료)

**Components**:
- OrderComponent

**Acceptance Criteria (Frontend)**:
- 주문 시간 순 정렬
- 주문 번호, 시각, 메뉴, 금액, 상태 표시
- 주문 상태 업데이트 (Polling)

---

### Story 6: 관리자 인증 (Frontend)

**Frontend Responsibilities**:
- 로그인 폼 렌더링
- 로그인 요청 처리
- JWT 토큰 저장
- 세션 관리 (16시간)

**Components**:
- AdminLoginComponent

**Acceptance Criteria (Frontend)**:
- 매장 식별자, 사용자명, 비밀번호 입력
- 로그인 성공 시 토큰 저장
- 관리자 대시보드로 이동
- 16시간 후 자동 로그아웃

---

### Story 7: 실시간 주문 모니터링 (Frontend)

**Frontend Responsibilities**:
- 테이블 그리드 렌더링
- Polling으로 주문 업데이트
- 신규 주문 강조 표시
- 주문 상태 변경 UI

**Components**:
- OrderMonitorComponent

**Acceptance Criteria (Frontend)**:
- 테이블별 카드 형태 표시
- 총 주문액 및 최신 주문 미리보기
- 2-5초 간격 Polling
- 신규 주문 시각적 강조 (색상, 애니메이션)
- 주문 상태 변경 버튼

---

### Story 8: 테이블 관리 (Frontend)

**Frontend Responsibilities**:
- 주문 삭제 버튼 및 확인 팝업
- 테이블 세션 종료 버튼 및 확인 팝업
- 과거 주문 내역 모달 표시
- 날짜 필터링 UI

**Components**:
- TableManagementComponent

**Acceptance Criteria (Frontend)**:
- 주문 삭제 확인 팝업
- 테이블 세션 종료 확인 팝업
- 과거 주문 내역 모달
- 날짜 필터링 기능

---

### Story 9: 메뉴 관리 (Frontend)

**Frontend Responsibilities**:
- 메뉴 목록 렌더링
- 메뉴 추가/수정/삭제 폼
- 이미지 업로드 UI
- 품절 설정 버튼
- 메뉴 순서 조정 UI

**Components**:
- MenuManagementComponent

**Acceptance Criteria (Frontend)**:
- 2단계 계층 구조로 메뉴 표시
- 메뉴 추가/수정/삭제 폼
- 이미지 업로드 기능
- 품절 설정/해제 버튼
- 드래그 앤 드롭 또는 순서 변경 버튼

---

## Backend Unit Story Details

### Story 1: 테이블 자동 로그인 및 세션 관리 (Backend)

**Backend Responsibilities**:
- 테이블 로그인 검증
- 세션 ID 생성 및 관리

**Components**:
- CustomerController
- AuthService
- TableRepository

**API Endpoints**:
- `POST /api/customer/login`

**Acceptance Criteria (Backend)**:
- 매장 ID, 테이블 번호, 비밀번호 검증
- 세션 ID 생성 및 반환
- 인증 실패 시 401 Unauthorized

---

### Story 2: 메뉴 조회 및 탐색 (Backend)

**Backend Responsibilities**:
- 메뉴 목록 조회
- 카테고리별 메뉴 조회
- 품절 메뉴 필터링

**Components**:
- CustomerController
- MenuService
- MenuRepository
- CategoryRepository

**API Endpoints**:
- `GET /api/customer/menus`
- `GET /api/customer/menus/{categoryId}`

**Acceptance Criteria (Backend)**:
- 매장별 메뉴 목록 반환
- 카테고리별 필터링
- 품절 메뉴 표시
- 메뉴 정보 (이름, 가격, 설명, 이미지 경로) 반환

---

### Story 4: 주문 생성 (Backend)

**Backend Responsibilities**:
- 주문 생성 및 검증
- 주문 번호 생성 (날짜 + 순번)
- 주문 항목 저장
- 트랜잭션 관리

**Components**:
- CustomerController
- OrderService
- OrderRepository
- OrderItemRepository
- MenuRepository

**API Endpoints**:
- `POST /api/customer/orders`

**Acceptance Criteria (Backend)**:
- 주문 데이터 검증 (최소 1개 메뉴)
- 품절 메뉴 주문 불가
- 주문 번호 생성 (YYYYMMDD-NNN)
- 주문 및 주문 항목 저장 (트랜잭션)
- 생성된 주문 정보 반환

---

### Story 5: 주문 내역 조회 (Backend)

**Backend Responsibilities**:
- 테이블별 주문 내역 조회
- 현재 세션 주문만 필터링
- 주문 시간 순 정렬

**Components**:
- CustomerController
- OrderService
- OrderRepository

**API Endpoints**:
- `GET /api/customer/orders`

**Acceptance Criteria (Backend)**:
- 테이블 ID 및 세션 ID로 주문 조회
- 현재 세션 주문만 반환
- 시간 역순 정렬
- 주문 상태 포함

---

### Story 6: 관리자 인증 (Backend)

**Backend Responsibilities**:
- 관리자 로그인 검증
- JWT 토큰 생성
- 비밀번호 해싱 검증

**Components**:
- AdminController
- AuthService
- AdminRepository
- JwtUtil

**API Endpoints**:
- `POST /api/admin/login`

**Acceptance Criteria (Backend)**:
- 매장 ID, 사용자명, 비밀번호 검증
- bcrypt로 비밀번호 검증
- JWT 토큰 생성 (16시간 유효)
- 토큰 반환
- 인증 실패 시 401 Unauthorized

---

### Story 7: 실시간 주문 모니터링 (Backend)

**Backend Responsibilities**:
- 매장별 주문 목록 조회
- 주문 상태 변경
- 주문 정보 반환

**Components**:
- AdminController
- OrderService
- OrderRepository

**API Endpoints**:
- `GET /api/admin/orders`
- `PUT /api/admin/orders/{orderId}/status`

**Acceptance Criteria (Backend)**:
- 매장별 모든 주문 조회
- 시간 역순 정렬
- 주문 상태 변경 (PENDING → PREPARING → COMPLETED)
- 주문 정보 반환 (테이블 번호, 주문 번호, 시각, 메뉴, 금액, 상태)

---

### Story 8: 테이블 관리 (Backend)

**Backend Responsibilities**:
- 주문 삭제
- 테이블 세션 종료 및 주문 이력 저장
- 과거 주문 내역 조회

**Components**:
- AdminController
- TableService
- OrderService
- OrderRepository
- OrderHistoryRepository

**API Endpoints**:
- `DELETE /api/admin/orders/{orderId}`
- `POST /api/admin/tables/{tableId}/complete`
- `GET /api/admin/tables/{tableId}/history`

**Acceptance Criteria (Backend)**:
- 주문 삭제 (주문 및 주문 항목)
- 테이블 세션 종료 시 주문 이력 저장
- 현재 주문 삭제 및 새 세션 ID 생성
- 과거 주문 내역 조회 (날짜 필터링)

---

### Story 9: 메뉴 관리 (Backend)

**Backend Responsibilities**:
- 메뉴 CRUD 작업
- 이미지 파일 저장
- 메뉴 품절 처리
- 메뉴 순서 관리

**Components**:
- AdminController
- MenuService
- MenuRepository
- FileStorageService

**API Endpoints**:
- `GET /api/admin/menus`
- `POST /api/admin/menus`
- `PUT /api/admin/menus/{menuId}`
- `DELETE /api/admin/menus/{menuId}`
- `PUT /api/admin/menus/{menuId}/soldout`

**Acceptance Criteria (Backend)**:
- 메뉴 생성 (이미지 업로드 포함)
- 메뉴 수정
- 메뉴 삭제
- 품절 설정/해제
- 메뉴 순서 변경
- 데이터 검증 (필수 필드, 가격 범위)

---

## Story Implementation Sequence

### Phase 1: Foundation (Stories 1, 2, 6)
1. **Story 1**: 테이블 자동 로그인 (Frontend + Backend)
2. **Story 6**: 관리자 인증 (Frontend + Backend)
3. **Story 2**: 메뉴 조회 (Frontend + Backend)

**Rationale**: 인증 및 기본 데이터 조회 기능 먼저 구현

---

### Phase 2: Core Features (Stories 3, 4, 9)
4. **Story 9**: 메뉴 관리 (Frontend + Backend) - 메뉴 데이터 생성
5. **Story 3**: 장바구니 관리 (Frontend only)
6. **Story 4**: 주문 생성 (Frontend + Backend)

**Rationale**: 주문 프로세스 핵심 기능 구현

---

### Phase 3: Management Features (Stories 5, 7, 8)
7. **Story 5**: 주문 내역 조회 (Frontend + Backend)
8. **Story 7**: 실시간 주문 모니터링 (Frontend + Backend)
9. **Story 8**: 테이블 관리 (Frontend + Backend)

**Rationale**: 관리 및 모니터링 기능 구현

---

## Story Dependencies

```
Story 1 (로그인) → Story 2 (메뉴 조회) → Story 3 (장바구니) → Story 4 (주문 생성) → Story 5 (주문 내역)
Story 6 (관리자 인증) → Story 9 (메뉴 관리)
Story 6 (관리자 인증) → Story 7 (주문 모니터링) → Story 8 (테이블 관리)
```

---

## Unit Workload Distribution

### Frontend Unit
- **Total Stories**: 9 stories
- **Frontend-only Stories**: 1 (Story 3)
- **Shared Stories**: 8 (Stories 1, 2, 4, 5, 6, 7, 8, 9)
- **Estimated Effort**: 50 Story Points

### Backend Unit
- **Total Stories**: 8 stories
- **Backend-only Stories**: 0
- **Shared Stories**: 8 (Stories 1, 2, 4, 5, 6, 7, 8, 9)
- **Estimated Effort**: 50 Story Points

---

## Integration Points by Story

| Story | Integration Point | Data Format |
|-------|------------------|-------------|
| Story 1 | POST /api/customer/login | TableLoginRequest → LoginResponse |
| Story 2 | GET /api/customer/menus | - → List<MenuResponse> |
| Story 4 | POST /api/customer/orders | CreateOrderRequest → OrderResponse |
| Story 5 | GET /api/customer/orders | - → List<OrderResponse> |
| Story 6 | POST /api/admin/login | AdminLoginRequest → AdminLoginResponse |
| Story 7 | GET /api/admin/orders | - → List<OrderResponse> |
| Story 7 | PUT /api/admin/orders/{id}/status | UpdateStatusRequest → OrderResponse |
| Story 8 | DELETE /api/admin/orders/{id} | - → void |
| Story 8 | POST /api/admin/tables/{id}/complete | - → void |
| Story 8 | GET /api/admin/tables/{id}/history | - → List<OrderHistoryResponse> |
| Story 9 | GET /api/admin/menus | - → List<MenuResponse> |
| Story 9 | POST /api/admin/menus | CreateMenuRequest → MenuResponse |
| Story 9 | PUT /api/admin/menus/{id} | UpdateMenuRequest → MenuResponse |
| Story 9 | DELETE /api/admin/menus/{id} | - → void |
| Story 9 | PUT /api/admin/menus/{id}/soldout | UpdateSoldOutRequest → MenuResponse |

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**총 Stories**: 9  
**Frontend Stories**: 9  
**Backend Stories**: 8
