# Backend Unit - Business Logic Model

## Overview

Backend Unit의 핵심 비즈니스 로직과 프로세스를 정의합니다.

---

## 1. 인증 및 세션 관리

### 1.1 테이블 로그인 프로세스

**입력**: storeId, tableNumber, password  
**출력**: sessionId, tableId

**프로세스**:
1. 매장 ID와 테이블 번호로 테이블 조회
2. 비밀번호 검증 (bcrypt 해싱 비교)
3. 검증 성공 시:
   - 새로운 세션 ID 생성 (UUID)
   - Table 엔티티의 sessionId 업데이트
   - 세션 정보 반환
4. 검증 실패 시:
   - 401 Unauthorized 응답

**비즈니스 규칙**:
- 비밀번호는 bcrypt로 해싱하여 저장
- 세션 ID는 UUID v4 사용
- 동일 테이블의 이전 세션은 자동으로 무효화

---

### 1.2 관리자 인증 프로세스

**입력**: storeId, username, password  
**출력**: accessToken, refreshToken

**프로세스**:
1. 매장 ID와 사용자명으로 관리자 조회
2. 비밀번호 검증 (bcrypt 해싱 비교)
3. 검증 성공 시:
   - Access Token 생성 (유효기간: 16시간)
   - Refresh Token 생성 (유효기간: 7일)
   - 토큰 정보 반환
4. 검증 실패 시:
   - 401 Unauthorized 응답

**JWT Payload**:
```json
{
  "sub": "adminId",
  "storeId": "uuid",
  "username": "admin",
  "role": "ADMIN",
  "iat": 1234567890,
  "exp": 1234625490
}
```

**비즈니스 규칙**:
- Access Token: 16시간 유효
- Refresh Token: 7일 유효
- Refresh Token으로 새로운 Access Token 발급 가능

---

### 1.3 토큰 갱신 프로세스

**입력**: refreshToken  
**출력**: 새로운 accessToken

**프로세스**:
1. Refresh Token 검증
2. 유효한 경우 새로운 Access Token 생성
3. 새로운 Access Token 반환

---

## 2. 메뉴 관리

### 2.1 메뉴 조회 프로세스

**입력**: storeId, page, size  
**출력**: 카테고리 계층 구조 + 메뉴 목록 (Nested)

**프로세스**:
1. 매장의 모든 카테고리 조회 (level 1, 2)
2. 매장의 모든 메뉴 조회
3. 데이터 변환:
   - 대분류 카테고리 (level 1) 그룹화
   - 각 대분류 아래 소분류 카테고리 (level 2) 배치
   - 각 소분류 아래 해당 메뉴 배치
4. Nested 구조로 반환
5. 페이지네이션 적용

**캐싱 전략**:
- Spring Cache 사용
- 캐시 키: `menus::{storeId}::{page}::{size}`
- 캐시 만료: 5분
- 메뉴 변경 시 캐시 무효화

---

### 2.2 메뉴 생성 프로세스

**입력**: 메뉴 정보 + 이미지 파일  
**출력**: 생성된 메뉴 정보

**프로세스**:
1. 입력 데이터 검증:
   - 메뉴 이름: 최대 50자
   - 가격: 0 이상
   - 카테고리 존재 여부 확인
2. 이미지 파일 처리:
   - 파일 형식 검증 (JPG, PNG, GIF)
   - 파일 크기 검증 (최대 5MB)
   - 파일 저장 경로: `/uploads/menus/{storeId}/{uuid}_{filename}`
   - 파일 시스템에 저장
3. Menu 엔티티 생성 및 저장
4. 캐시 무효화
5. 생성된 메뉴 정보 반환

---

### 2.3 메뉴 수정 프로세스

**입력**: menuId, 수정할 메뉴 정보 + 이미지 파일 (선택)  
**출력**: 수정된 메뉴 정보

**프로세스**:
1. 메뉴 ID로 기존 메뉴 조회
2. 입력 데이터 검증
3. 이미지 파일이 있는 경우:
   - 기존 이미지 파일 삭제
   - 새 이미지 파일 저장
4. Menu 엔티티 업데이트
5. 캐시 무효화
6. 수정된 메뉴 정보 반환

---

### 2.4 메뉴 삭제 프로세스

**입력**: menuId  
**출력**: 삭제 확인 메시지

**프로세스**:
1. 메뉴 ID로 메뉴 조회
2. 이미지 파일 삭제
3. Menu 엔티티 삭제
4. 캐시 무효화
5. 삭제 확인 메시지 반환

---

### 2.5 메뉴 품절 설정 프로세스

**입력**: menuId, isSoldOut  
**출력**: 업데이트된 메뉴 정보

**프로세스**:
1. 메뉴 ID로 메뉴 조회
2. isSoldOut 필드 업데이트
3. 캐시 무효화
4. 업데이트된 메뉴 정보 반환

---

## 3. 주문 관리

### 3.1 주문 생성 프로세스

**입력**: tableId, sessionId, orderItems[]  
**출력**: 생성된 주문 정보

**프로세스**:
1. 입력 데이터 검증:
   - 최소 1개 이상의 주문 항목
   - 각 항목의 수량 > 0
2. 메뉴 검증:
   - 모든 메뉴 ID 존재 여부 확인
   - 품절 메뉴 확인 (품절 시 주문 불가)
3. 주문 번호 생성:
   - 형식: YYYYMMDD-NNN
   - 당일 주문 수 조회 후 순번 증가
4. 트랜잭션 시작:
   - Order 엔티티 생성 및 저장
   - OrderItem 엔티티들 생성 및 저장
   - 총 금액 계산 및 저장
5. 트랜잭션 커밋
6. 생성된 주문 정보 반환 (주문 항목 포함)

**비즈니스 규칙**:
- 주문 상태 초기값: PENDING
- 주문 번호는 날짜별로 001부터 시작
- 품절 메뉴는 주문 불가
- 트랜잭션 실패 시 전체 롤백

---

### 3.2 주문 내역 조회 프로세스

**입력**: tableId, sessionId, page, size  
**출력**: 주문 목록 (주문 항목 포함)

**프로세스**:
1. 테이블 ID와 세션 ID로 주문 조회
2. 생성 시간 역순 정렬
3. 각 주문의 주문 항목 조회 (Fetch Join)
4. 페이지네이션 적용
5. 주문 목록 반환

**Fetch 전략**:
- Order와 OrderItem: LAZY + Fetch Join
- N+1 문제 방지

---

### 3.3 주문 상태 변경 프로세스

**입력**: orderId, newStatus  
**출력**: 업데이트된 주문 정보 + 상태 이력

**프로세스**:
1. 주문 ID로 주문 조회
2. 상태 전환 검증:
   - PENDING → PREPARING: 허용
   - PREPARING → COMPLETED: 허용
   - 기타: 400 Bad Request
3. 트랜잭션 시작:
   - Order 엔티티의 orderStatus 업데이트
   - OrderStatusHistory 엔티티 생성 및 저장
4. 트랜잭션 커밋
5. 업데이트된 주문 정보 + 상태 이력 반환

**상태 전환 규칙**:
```
PENDING → PREPARING → COMPLETED
```

---

### 3.4 주문 삭제 프로세스

**입력**: orderId  
**출력**: 삭제 확인 메시지

**프로세스**:
1. 주문 ID로 주문 조회
2. 트랜잭션 시작:
   - OrderItem 엔티티들 삭제 (Cascade)
   - Order 엔티티 삭제
3. 트랜잭션 커밋
4. 삭제 확인 메시지 반환

---

### 3.5 관리자 주문 모니터링 프로세스

**입력**: storeId, page, size  
**출력**: 테이블별 그룹화된 주문 목록

**프로세스**:
1. 매장의 모든 테이블 조회
2. 각 테이블의 현재 세션 주문 조회
3. 테이블별로 그룹화:
   - 테이블 정보
   - 총 주문 금액
   - 최신 주문 시각
   - 주문 목록 (주문 항목 포함)
4. 최신 주문 시각 기준 정렬
5. 페이지네이션 적용
6. 그룹화된 데이터 반환

---

## 4. 테이블 관리

### 4.1 테이블 세션 종료 프로세스

**입력**: tableId  
**출력**: 종료 확인 메시지 + 통계

**프로세스**:
1. 테이블 ID로 테이블 조회
2. 현재 세션의 모든 주문 조회
3. 트랜잭션 시작:
   - 각 주문의 completedAt 필드 업데이트 (현재 시각)
   - 새로운 세션 ID 생성 (UUID)
   - Table 엔티티의 sessionId 업데이트
4. 트랜잭션 커밋
5. 통계 정보 계산:
   - 완료된 주문 수
   - 총 주문 금액
6. 종료 확인 메시지 + 통계 반환

**비즈니스 규칙**:
- completedAt이 설정된 주문은 과거 주문으로 간주
- 새로운 세션 ID로 새로운 주문 시작 가능

---

### 4.2 과거 주문 내역 조회 프로세스

**입력**: tableId, startDate, endDate, page, size  
**출력**: 과거 주문 목록

**프로세스**:
1. 테이블 ID로 주문 조회
2. completedAt이 null이 아닌 주문만 필터링
3. 날짜 범위 필터링 (선택 사항)
4. completedAt 기준 역순 정렬
5. 페이지네이션 적용
6. 주문 목록 반환 (주문 항목 포함)

---

## 5. 파일 관리

### 5.1 파일 저장 프로세스

**입력**: MultipartFile, storeId  
**출력**: 저장된 파일 경로

**프로세스**:
1. 파일 검증:
   - 파일 형식: JPG, PNG, GIF
   - 파일 크기: 최대 5MB
2. 파일명 생성:
   - 형식: `{uuid}_{originalFilename}`
3. 저장 경로 생성:
   - `/uploads/menus/{storeId}/`
4. 디렉토리 생성 (존재하지 않는 경우)
5. 파일 저장
6. 저장된 파일 경로 반환

---

### 5.2 파일 삭제 프로세스

**입력**: 파일 경로  
**출력**: 삭제 성공 여부

**프로세스**:
1. 파일 존재 여부 확인
2. 파일 삭제
3. 삭제 성공 여부 반환

---

## 6. 데이터 변환

### 6.1 Entity → DTO 변환

**Order → OrderResponse**:
```java
OrderResponse.builder()
    .orderId(order.getOrderId())
    .orderNumber(order.getOrderNumber())
    .tableNumber(order.getTable().getTableNumber())
    .totalAmount(order.getTotalAmount())
    .orderStatus(order.getOrderStatus())
    .createdAt(order.getCreatedAt())
    .orderItems(order.getOrderItems().stream()
        .map(this::toOrderItemResponse)
        .collect(Collectors.toList()))
    .build();
```

**Menu → MenuResponse**:
```java
MenuResponse.builder()
    .menuId(menu.getMenuId())
    .menuName(menu.getMenuName())
    .price(menu.getPrice())
    .description(menu.getDescription())
    .imagePath(menu.getImagePath())
    .parentCategoryId(menu.getParentCategory().getCategoryId())
    .parentCategoryName(menu.getParentCategory().getCategoryName())
    .childCategoryId(menu.getChildCategory().getCategoryId())
    .childCategoryName(menu.getChildCategory().getCategoryName())
    .isSoldOut(menu.getIsSoldOut())
    .displayOrder(menu.getDisplayOrder())
    .minQuantity(menu.getMinQuantity())
    .maxQuantity(menu.getMaxQuantity())
    .build();
```

---

## 7. 트랜잭션 관리

### 7.1 트랜잭션 범위

**Service Layer에서 트랜잭션 관리**:
- `@Transactional` 어노테이션 사용
- 읽기 전용 트랜잭션: `@Transactional(readOnly = true)`
- 쓰기 트랜잭션: `@Transactional`

**트랜잭션이 필요한 작업**:
- 주문 생성 (Order + OrderItem)
- 주문 상태 변경 (Order + OrderStatusHistory)
- 테이블 세션 종료 (Order + Table)
- 주문 삭제 (Order + OrderItem)

---

## 8. 에러 처리

### 8.1 비즈니스 예외

**커스텀 예외 클래스**:
- `EntityNotFoundException`: 리소스 없음
- `ValidationException`: 유효하지 않은 데이터
- `AuthenticationException`: 인증 실패
- `BusinessException`: 비즈니스 규칙 위반

**GlobalExceptionHandler**:
- 모든 예외를 공통 응답 형식으로 변환
- 에러 코드 및 메시지 매핑
- 로그 기록

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
