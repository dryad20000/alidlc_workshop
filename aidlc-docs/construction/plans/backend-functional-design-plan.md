# Backend Unit - Functional Design Plan

## Overview

Backend Unit의 비즈니스 로직, 도메인 모델, API 명세를 정의합니다.

**Technology Stack**: Java 17+, Spring Boot 3.x, Spring Data JPA, PostgreSQL/MySQL

---

## Assigned Stories

Backend Unit은 8개의 User Stories를 구현합니다:
- Story 1: 테이블 자동 로그인 및 세션 관리
- Story 2: 메뉴 조회 및 탐색
- Story 4: 주문 생성
- Story 5: 주문 내역 조회
- Story 6: 관리자 인증
- Story 7: 실시간 주문 모니터링
- Story 8: 테이블 관리
- Story 9: 메뉴 관리

---

## Functional Design Questions

사용자의 답변이 필요한 질문들입니다. 각 질문에 대해 [Answer]: 태그 다음에 답변을 작성해주세요.

### 1. API 설계 관련

**Q1.1**: API 버전 관리 전략은 무엇인가요?
- A) URL 경로에 버전 포함 (예: /api/v1/customer/login)
- B) 헤더에 버전 포함 (예: Accept: application/vnd.api+json;version=1)
- C) 버전 관리 불필요 (단일 버전)

[Answer]:b

**Q1.2**: API 응답 형식의 공통 구조는 어떻게 할까요?
- A) 성공/실패 모두 동일한 Wrapper 사용 (예: { success: true, data: {...}, error: null })
- B) 성공 시 데이터 직접 반환, 실패 시 에러 객체 반환
- C) Spring Boot 기본 응답 형식 사용

[Answer]:a

**Q1.3**: 페이지네이션이 필요한 API가 있나요?
- A) 필요 (주문 내역, 메뉴 목록 등)
- B) 불필요 (데이터량이 적음)

[Answer]:a

---

### 2. 인증 및 보안

**Q2.1**: JWT 토큰의 Refresh Token을 사용할까요?
- A) 사용 (Access Token + Refresh Token)
- B) 사용 안 함 (Access Token만, 16시간 유효)

[Answer]:a

**Q2.2**: 테이블 로그인 시 비밀번호 검증 방식은?
- A) 평문 비교 (간단한 PIN 코드)
- B) 해싱 후 비교 (bcrypt 등)

[Answer]:b

**Q2.3**: API 요청 시 CORS 설정은?
- A) 모든 Origin 허용 (개발 편의)
- B) 특정 Origin만 허용 (보안 강화)

[Answer]:b

---

### 3. 데이터 모델

**Q3.1**: 주문 번호 생성 규칙은?
- A) YYYYMMDD-NNN (날짜 + 3자리 순번)
- B) UUID
- C) 자동 증가 숫자

[Answer]:a

**Q3.2**: 메뉴 이미지 저장 방식은?
- A) 파일 시스템에 저장, DB에는 경로만 저장
- B) DB에 BLOB으로 저장
- C) 외부 스토리지 (S3 등) 사용

[Answer]:a

**Q3.3**: 카테고리 계층 구조 저장 방식은?
- A) parentCategoryId 사용 (Self-referencing)
- B) level 필드 사용 (1: 대분류, 2: 소분류)
- C) 별도 테이블로 관계 관리

[Answer]:b

**Q3.4**: 주문 상태 변경 이력을 저장할까요?
- A) 저장 (OrderStatusHistory 테이블)
- B) 저장 안 함 (현재 상태만 유지)

[Answer]:a

---

### 4. 비즈니스 로직

**Q4.1**: 주문 생성 시 재고 확인이 필요한가요?
- A) 필요 (Menu 엔티티에 stock 필드 추가)
- B) 불필요 (품절 여부만 확인)

[Answer]:b

**Q4.2**: 동시에 같은 메뉴를 여러 테이블에서 주문할 때 처리 방식은?
- A) 낙관적 잠금 (Optimistic Locking)
- B) 비관적 잠금 (Pessimistic Locking)
- C) 잠금 불필요 (동시성 문제 없음)

[Answer]:c

**Q4.3**: 주문 취소 기능이 필요한가요?
- A) 필요 (고객이 주문 취소 가능)
- B) 불필요 (관리자만 주문 삭제 가능)

[Answer]:b

**Q4.4**: 테이블 세션 종료 시 주문 이력 저장 방식은?
- A) 모든 주문을 OrderHistory 테이블로 복사
- B) Order 테이블에 completedAt 필드 추가하여 표시
- C) 별도 저장 없이 sessionId만 변경

[Answer]:b

---

### 5. 데이터 검증

**Q5.1**: 메뉴 가격 범위 제한은?
- A) 0원 ~ 1,000,000원
- B) 100원 ~ 100,000원
- C) 제한 없음

[Answer]:c

**Q5.2**: 주문 시 최소/최대 주문 금액 제한은?
- A) 있음 (최소 금액 설정)
- B) 없음

[Answer]:b

**Q5.3**: 메뉴 이름 길이 제한은?
- A) 최대 50자
- B) 최대 100자
- C) 제한 없음

[Answer]:a

---

### 6. 에러 처리

**Q6.1**: 에러 응답 형식은?
- A) { error: { code: "ERROR_CODE", message: "에러 메시지", details: "상세 정보" } }
- B) { message: "에러 메시지" }
- C) Spring Boot 기본 에러 형식

[Answer]:a

**Q6.2**: 에러 로그 저장 방식은?
- A) 파일 로그만 (logback)
- B) DB에도 저장 (ErrorLog 테이블)
- C) 외부 로깅 서비스 (ELK 등)

[Answer]:a

---

### 7. 성능 및 최적화

**Q7.1**: 메뉴 조회 시 캐싱을 사용할까요?
- A) 사용 (Spring Cache)
- B) 사용 안 함

[Answer]:a

**Q7.2**: N+1 문제 해결을 위한 Fetch 전략은?
- A) EAGER Fetch
- B) LAZY Fetch + Fetch Join
- C) 기본 설정 사용

[Answer]:c

---

### 8. API 세부 명세

**Q8.1**: 메뉴 조회 API 응답에 카테고리 정보를 포함할까요?
- A) 포함 (Nested 구조로 반환)
- B) 포함 안 함 (별도 API로 카테고리 조회)

[Answer]:a

**Q8.2**: 주문 내역 조회 시 주문 항목 정보를 포함할까요?
- A) 포함 (OrderResponse에 OrderItem 배열 포함)
- B) 포함 안 함 (별도 API로 주문 항목 조회)

[Answer]:a

**Q8.3**: 관리자 주문 모니터링 API는 테이블별로 그룹화할까요?
- A) 그룹화 (테이블별 주문 목록)
- B) 그룹화 안 함 (모든 주문을 Flat 리스트로 반환)

[Answer]:a

---

## 답변 완료 후

모든 질문에 답변을 완료하신 후, "DONE" 또는 "완료"라고 입력해주세요.

---

## Execution Checklist

- [x] 질문 생성 (23개 질문)
- [x] 사용자 답변 수집
- [x] API Specifications 생성
- [x] Business Logic Model 생성
- [x] Domain Entities 생성
- [x] Business Rules 생성

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
