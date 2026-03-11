# Service Layer Design

## Service Layer Overview

Service Layer는 비즈니스 로직을 조율하고 트랜잭션을 관리하는 계층입니다. Controller와 Repository 사이에서 비즈니스 규칙을 적용하고 여러 Repository를 조합하여 복잡한 작업을 수행합니다.

---

## Service Orchestration Pattern

### Pattern: Transaction Script
각 Service 메서드는 하나의 비즈니스 트랜잭션을 나타내며, 필요한 Repository를 조합하여 작업을 수행합니다.

### Key Principles
1. **Single Responsibility**: 각 Service는 특정 도메인 영역의 비즈니스 로직을 담당
2. **Transaction Management**: @Transactional 어노테이션으로 트랜잭션 관리
3. **Validation**: 비즈니스 규칙 검증
4. **Orchestration**: 여러 Repository를 조합하여 복잡한 작업 수행

---

## Service Definitions

### 1. AuthService

**Purpose**: 인증 및 인가 처리

**Responsibilities**:
- 테이블 로그인 검증
- 관리자 로그인 검증
- JWT 토큰 생성 및 검증
- 비밀번호 해싱 및 검증

**Dependencies**:
- TableRepository
- AdminRepository
- JwtUtil (Utility class)
- PasswordEncoder (Spring Security)

**Key Operations**:
1. **authenticateTable**: 테이블 번호와 비밀번호로 테이블 인증
2. **authenticateAdmin**: 사용자명과 비밀번호로 관리자 인증
3. **generateToken**: 관리자 ID와 매장 ID로 JWT 토큰 생성
4. **validateToken**: JWT 토큰 유효성 검증

**Business Rules**:
- 비밀번호는 bcrypt로 해싱하여 저장
- JWT 토큰은 16시간 유효
- 로그인 실패 시 AuthenticationException 발생

---

### 2. MenuService

**Purpose**: 메뉴 관리 비즈니스 로직

**Responsibilities**:
- 메뉴 CRUD 작업
- 카테고리별 메뉴 조회
- 메뉴 품절 처리
- 메뉴 순서 관리
- 메뉴 데이터 검증

**Dependencies**:
- MenuRepository
- CategoryRepository
- FileStorageService (이미지 저장)

**Key Operations**:
1. **createMenu**: 메뉴 생성 및 검증
2. **updateMenu**: 메뉴 정보 수정
3. **deleteMenu**: 메뉴 삭제
4. **getMenusByCategory**: 카테고리별 메뉴 조회
5. **updateSoldOutStatus**: 품절 상태 변경
6. **updateMenuOrder**: 메뉴 노출 순서 변경

**Business Rules**:
- 메뉴명, 가격, 카테고리는 필수 입력
- 가격은 양수여야 함
- 품절된 메뉴는 고객이 주문할 수 없음
- 메뉴 삭제 시 관련 주문 항목은 유지 (이력 보존)

---

### 3. OrderService

**Purpose**: 주문 처리 비즈니스 로직

**Responsibilities**:
- 주문 생성 및 검증
- 주문 상태 관리
- 주문 내역 조회
- 주문 삭제
- 주문 번호 생성

**Dependencies**:
- OrderRepository
- OrderItemRepository
- MenuRepository
- TableRepository

**Key Operations**:
1. **createOrder**: 주문 생성 및 주문 항목 저장
2. **getOrdersByTable**: 테이블별 주문 조회
3. **getOrdersByStore**: 매장별 주문 조회
4. **updateOrderStatus**: 주문 상태 변경
5. **deleteOrder**: 주문 삭제
6. **generateOrderNumber**: 날짜 + 순번 형식의 주문 번호 생성

**Business Rules**:
- 주문은 최소 1개 이상의 메뉴 항목 포함
- 품절된 메뉴는 주문 불가
- 주문 번호는 YYYYMMDD-NNN 형식 (예: 20260311-001)
- 주문 상태는 PENDING → PREPARING → COMPLETED 순서로 변경
- 주문 삭제 시 관련 주문 항목도 함께 삭제

**Transaction Management**:
- createOrder: 주문 및 주문 항목 생성은 하나의 트랜잭션
- deleteOrder: 주문 및 주문 항목 삭제는 하나의 트랜잭션

---

### 4. TableService

**Purpose**: 테이블 관리 비즈니스 로직

**Responsibilities**:
- 테이블 세션 관리
- 테이블별 주문 집계
- 과거 주문 내역 관리
- 세션 ID 생성

**Dependencies**:
- TableRepository
- OrderRepository
- OrderHistoryRepository

**Key Operations**:
1. **calculateTotalAmount**: 테이블별 총 주문액 계산
2. **completeTableSession**: 테이블 세션 종료 및 주문 이력 저장
3. **getOrderHistory**: 과거 주문 내역 조회
4. **generateSessionId**: 새 세션 ID 생성

**Business Rules**:
- 세션 종료 시 현재 세션의 모든 주문을 OrderHistory로 이동
- 세션 종료 후 테이블의 현재 주문 목록은 비워짐
- 과거 주문 내역은 날짜 필터링 가능
- 세션 ID는 UUID 형식

**Transaction Management**:
- completeTableSession: 주문 이력 저장 및 세션 종료는 하나의 트랜잭션

---

## Service Interactions

### Customer Order Flow

```
CustomerController
  ↓
OrderService.createOrder()
  ↓
├─ MenuRepository.findById() (메뉴 검증)
├─ TableRepository.findById() (테이블 검증)
├─ OrderRepository.save() (주문 저장)
└─ OrderItemRepository.saveAll() (주문 항목 저장)
```

### Admin Order Monitoring Flow

```
AdminController
  ↓
OrderService.getOrdersByStore()
  ↓
OrderRepository.findByStoreIdOrderByCreatedAtDesc()
  ↓
Return List<Order>
```

### Table Session Completion Flow

```
AdminController
  ↓
TableService.completeTableSession()
  ↓
├─ OrderRepository.findByTableIdAndSessionId() (현재 주문 조회)
├─ OrderHistoryRepository.saveAll() (주문 이력 저장)
├─ OrderRepository.deleteAll() (현재 주문 삭제)
└─ TableRepository.updateSessionId() (새 세션 ID 생성)
```

### Menu Management Flow

```
AdminController
  ↓
MenuService.createMenu()
  ↓
├─ CategoryRepository.findById() (카테고리 검증)
├─ FileStorageService.saveFile() (이미지 저장)
└─ MenuRepository.save() (메뉴 저장)
```

---

## Cross-Cutting Concerns

### 1. Exception Handling

**Service Layer Exceptions**:
- `EntityNotFoundException`: 엔티티를 찾을 수 없을 때
- `ValidationException`: 비즈니스 규칙 위반 시
- `AuthenticationException`: 인증 실패 시
- `DuplicateEntityException`: 중복 엔티티 생성 시

**Exception Handling Strategy**:
- Service에서 발생한 예외는 Controller에서 처리
- @ControllerAdvice로 전역 예외 처리
- 클라이언트에게 적절한 HTTP 상태 코드 및 에러 메시지 반환

---

### 2. Logging

**Logging Strategy**:
- Service 메서드 시작/종료 시 로그 기록
- 비즈니스 규칙 위반 시 경고 로그
- 예외 발생 시 에러 로그
- 파일 기반 로깅 (Logback 사용)

**Log Levels**:
- INFO: 주요 비즈니스 작업 (주문 생성, 메뉴 생성 등)
- WARN: 비즈니스 규칙 위반 (품절 메뉴 주문 시도 등)
- ERROR: 예외 발생 (데이터베이스 오류, 인증 실패 등)

---

### 3. Validation

**Validation Layers**:
1. **Controller Layer**: @Valid 어노테이션으로 DTO 검증
2. **Service Layer**: 비즈니스 규칙 검증
3. **Repository Layer**: 데이터베이스 제약 조건

**Validation Rules**:
- 필수 필드 검증
- 데이터 타입 및 범위 검증
- 비즈니스 규칙 검증 (예: 품절 메뉴 주문 불가)
- 참조 무결성 검증 (예: 존재하는 메뉴만 주문 가능)

---

### 4. Transaction Management

**Transaction Boundaries**:
- Service 메서드 단위로 트랜잭션 관리
- @Transactional 어노테이션 사용
- 읽기 전용 작업은 @Transactional(readOnly = true)

**Transaction Propagation**:
- 기본값: REQUIRED (기존 트랜잭션 사용 또는 새 트랜잭션 생성)
- 특수 케이스: REQUIRES_NEW (항상 새 트랜잭션 생성)

---

## Service Layer Best Practices

1. **Keep Services Focused**: 각 Service는 단일 도메인 영역에 집중
2. **Avoid Circular Dependencies**: Service 간 순환 의존성 방지
3. **Use DTOs**: Controller와 Service 간 데이터 전달 시 DTO 사용
4. **Validate Early**: 비즈니스 규칙은 가능한 빨리 검증
5. **Handle Exceptions Gracefully**: 예외를 적절히 처리하고 의미 있는 메시지 제공
6. **Log Important Operations**: 주요 비즈니스 작업은 로그 기록
7. **Test Thoroughly**: 단위 테스트로 비즈니스 로직 검증

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11
