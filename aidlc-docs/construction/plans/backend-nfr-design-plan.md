# Backend Unit - NFR Design Plan

## Plan Overview

Backend Unit의 NFR 설계를 수행합니다. NFR 요구사항을 충족하기 위한 디자인 패턴과 논리적 컴포넌트를 정의합니다.

**Technology Stack**: Spring Boot 3.2.x, MySQL 8.0+, Ehcache, Resilience4j

---

## Execution Steps

### Step 1: Performance Patterns
- [ ] 캐싱 패턴 설계 (Ehcache)
- [ ] N+1 문제 해결 패턴 설계
- [ ] Connection Pool 최적화 패턴
- [ ] 비동기 처리 패턴

### Step 2: Security Patterns
- [ ] JWT 인증 패턴 설계
- [ ] 비밀번호 해싱 패턴
- [ ] CORS 설정 패턴
- [ ] 입력 검증 패턴

### Step 3: Resilience Patterns
- [ ] Circuit Breaker 패턴 설계
- [ ] Retry 패턴 설계
- [ ] Timeout 패턴 설계
- [ ] Fallback 패턴 설계

### Step 4: Data Access Patterns
- [ ] Repository 패턴 설계
- [ ] DTO 변환 패턴 설계
- [ ] 트랜잭션 관리 패턴
- [ ] 페이지네이션 패턴

### Step 5: Error Handling Patterns
- [ ] 전역 에러 처리 패턴
- [ ] 커스텀 예외 설계
- [ ] 에러 응답 표준화 패턴
- [ ] 에러 로깅 패턴

### Step 6: Logical Components
- [ ] JWT Utility 설계
- [ ] Cache Manager 설계
- [ ] Error Handler 설계
- [ ] Audit Logger 설계

---

## Context-Specific Questions

Backend Unit의 NFR 설계를 위해 몇 가지 패턴 선택이 필요합니다.

### 1. Performance Patterns

#### Q1.1: 비동기 처리 범위
어떤 작업을 비동기로 처리하시겠습니까?

A) 주문 상태 변경 (타이머 기반)만 비동기
B) 주문 상태 변경 + 이메일 알림 비동기
C) 비동기 처리 불필요 (모두 동기)

[Answer]:c

#### Q1.2: 캐시 Eviction 전략
캐시를 언제 삭제하시겠습니까?

A) TTL 만료 시에만 삭제
B) TTL 만료 + 데이터 수정 시 즉시 삭제
C) TTL 만료 + 데이터 수정 시 + 수동 삭제 API

[Answer]:a

---

### 2. Security Patterns

#### Q2.1: JWT 토큰 저장 위치
JWT 토큰을 어디에 저장하시겠습니까? (클라이언트 관점)

A) LocalStorage
B) Cookie (HttpOnly)
C) Memory (변수)

[Answer]:b

#### Q2.2: API 인증 제외 경로
인증이 필요 없는 API 경로는?

A) /api/customer/** (고객 API 모두 제외)
B) /api/customer/login, /api/customer/menus (일부만 제외)
C) /api/admin/** 만 인증 필요

[Answer]:c

---

### 3. Resilience Patterns

#### Q3.1: Circuit Breaker 적용 범위
Circuit Breaker를 어디에 적용하시겠습니까?

A) 데이터베이스 연결에만 적용
B) 데이터베이스 + 외부 API 호출에 적용
C) 적용 불필요

[Answer]:a

#### Q3.2: Retry 정책
API 요청 실패 시 재시도 정책은?

A) 재시도 없음
B) 최대 3회 재시도 (고정 간격)
C) 최대 3회 재시도 (지수 백오프)

[Answer]:a

---

### 4. Data Access Patterns

#### Q4.1: Fetch 전략
기본 Fetch 전략은?

A) LAZY (지연 로딩)
B) EAGER (즉시 로딩)
C) 관계별 다르게 설정

[Answer]:b

#### Q4.2: DTO 변환 시점
Entity를 DTO로 언제 변환하시겠습니까?

A) Service Layer에서 변환
B) Controller Layer에서 변환
C) Entity 직접 반환 (변환 없음)

[Answer]:c

---

### 5. Error Handling Patterns

#### Q5.1: 예외 계층 구조
커스텀 예외를 어떻게 구성하시겠습니까?

A) 단일 예외 클래스 (BusinessException)
B) 도메인별 예외 클래스 (MenuException, OrderException 등)
C) 계층별 예외 클래스 (ServiceException, RepositoryException 등)

[Answer]:b

#### Q5.2: 에러 로그 레벨
어떤 에러를 어떤 레벨로 로깅하시겠습니까?

A) 모든 에러를 ERROR 레벨
B) 4xx는 WARN, 5xx는 ERROR
C) 비즈니스 예외는 INFO, 시스템 예외는 ERROR

[Answer]:a

---

## Plan Approval

위 질문들에 답변해주시면, Backend Unit의 NFR 설계를 진행하겠습니다.

모든 질문에 답변을 완료하신 후, "DONE" 또는 "완료"라고 입력해주세요.

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 답변 대기


---

## Execution Checklist

- [x] 질문 생성 (12개 질문)
- [x] 사용자 답변 수집
- [x] NFR Design Patterns 생성 (21개 패턴)
- [x] Logical Components 생성 (10개 컴포넌트)

---

**상태**: 완료
