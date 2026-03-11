# Backend Unit - NFR Requirements Plan

## Plan Overview

Backend Unit의 비기능 요구사항(NFR)을 분석하고 기술 스택을 결정합니다. 확장성, 성능, 가용성, 보안, 신뢰성, 유지보수성 요구사항을 평가합니다.

**Technology Stack**: Java 17+, Spring Boot 3.x, Spring Data JPA, PostgreSQL/MySQL

---

## Execution Steps

### Step 1: Scalability Requirements
- [ ] 동시 요청 처리 능력 분석
- [ ] 데이터베이스 확장성 고려
- [ ] API 처리량 목표 설정

### Step 2: Performance Requirements
- [ ] API 응답 시간 목표 설정
- [ ] 데이터베이스 쿼리 최적화 방안
- [ ] 캐싱 전략 수립
- [ ] Connection Pool 설정

### Step 3: Availability Requirements
- [ ] 서비스 가용성 목표 설정
- [ ] 장애 복구 메커니즘
- [ ] Health Check 전략

### Step 4: Security Requirements
- [ ] 인증/인가 메커니즘
- [ ] 데이터 암호화 방안
- [ ] SQL Injection 방어
- [ ] API 보안 설정

### Step 5: Tech Stack Selection
- [ ] Spring Boot 버전 선택
- [ ] 데이터베이스 선택 (PostgreSQL vs MySQL)
- [ ] 추가 라이브러리 선택
- [ ] 개발 도구 선택

### Step 6: Reliability Requirements
- [ ] 에러 처리 전략
- [ ] 로깅 전략
- [ ] 모니터링 방안
- [ ] 트랜잭션 관리

### Step 7: Maintainability Requirements
- [ ] 코드 구조 및 아키텍처
- [ ] 문서화 요구사항
- [ ] 테스트 전략

---

## Context-Specific Questions

다음 질문들에 답변해주시면 Backend Unit의 NFR 요구사항을 더욱 정확하게 정의할 수 있습니다.

### 1. Scalability Requirements

#### Q1.1: 동시 요청 처리
동시 API 요청 처리 목표는 어떻게 설정하시겠습니까?

A) 50 TPS (Transactions Per Second) 이하
B) 100 TPS 이상
C) 특정 피크 시간대 더 높은 TPS 필요

[Answer]:c

#### Q1.2: 데이터베이스 확장성
데이터베이스 확장 전략은?

A) 단일 서버로 충분 (수직 확장만)
B) Read Replica 고려 (읽기 부하 분산)
C) Sharding 고려 (데이터 분산)

[Answer]:b

#### Q1.3: Connection Pool 크기
데이터베이스 Connection Pool 크기는?

A) 기본 설정 사용 (HikariCP 기본값)
B) 커스텀 설정 (최소 10, 최대 20)
C) 동적 조정 (부하에 따라)

[Answer]:a

---

### 2. Performance Requirements

#### Q2.1: API 응답 시간
API 응답 시간 목표는?

A) 평균 100ms 이내
B) 평균 500ms 이내
C) 평균 1초 이내

[Answer]:a

#### Q2.2: 데이터베이스 쿼리 최적화
N+1 문제 해결 방안은?

A) Fetch Join 사용
B) Entity Graph 사용
C) Batch Size 설정
D) 조합 사용

[Answer]:d

#### Q2.3: 캐싱 전략
어떤 데이터를 캐싱하시겠습니까?

A) 메뉴 데이터만 캐싱
B) 메뉴 + 카테고리 데이터 캐싱
C) 캐싱 불필요

[Answer]:b

#### Q2.4: 캐싱 구현 방식
캐싱을 어떻게 구현하시겠습니까?

A) Spring Cache (로컬 메모리)
B) Redis (분산 캐시)
C) Ehcache (로컬 캐시)

[Answer]:c

---

### 3. Availability Requirements

#### Q3.1: 서비스 가용성 목표
서비스 가용성 목표는?

A) 99% (연간 약 3.65일 다운타임)
B) 99.9% (연간 약 8.76시간 다운타임)
C) 99.99% (연간 약 52.56분 다운타임)

[Answer]:c

#### Q3.2: Health Check
Health Check 엔드포인트가 필요한가요?

A) 필요 (Spring Boot Actuator 사용)
B) 필요 (커스텀 구현)
C) 불필요

[Answer]:a

#### Q3.3: 장애 복구
데이터베이스 연결 실패 시 처리 방안은?

A) 자동 재연결 시도 (최대 3회)
B) 즉시 에러 반환
C) Circuit Breaker 패턴 사용

[Answer]:c

---

### 4. Security Requirements

#### Q4.1: JWT 토큰 보안
JWT 토큰 서명 알고리즘은?

A) HS256 (HMAC with SHA-256)
B) RS256 (RSA with SHA-256)
C) ES256 (ECDSA with SHA-256)

[Answer]:b

#### Q4.2: 비밀번호 해싱
비밀번호 해싱 알고리즘은?

A) BCrypt (기본 strength 10)
B) BCrypt (strength 12 이상)
C) Argon2

[Answer]:a

#### Q4.3: SQL Injection 방어
SQL Injection 방어 방안은?

A) JPA만 사용 (Native Query 금지)
B) JPA + Prepared Statement
C) JPA + 입력 검증

[Answer]:b

#### Q4.4: CORS 설정
CORS 설정은 어떻게 하시겠습니까?

A) 모든 Origin 허용 (개발 편의)
B) 특정 Origin만 허용 (프로덕션 환경)
C) 환경별 다른 설정 (dev: 모두 허용, prod: 제한)

[Answer]:b

#### Q4.5: API Rate Limiting
API Rate Limiting이 필요한가요?

A) 필요 (IP별 제한)
B) 필요 (사용자별 제한)
C) 불필요

[Answer]:c

---

### 5. Tech Stack Selection

#### Q5.1: Spring Boot 버전
Spring Boot 버전은?

A) 3.2.x (최신 안정 버전)
B) 3.1.x (이전 안정 버전)
C) 2.7.x (LTS 버전)

[Answer]:a

#### Q5.2: 데이터베이스 선택
데이터베이스는?

A) PostgreSQL (고급 기능, JSON 지원)
B) MySQL (범용성, 호환성)
C) H2 (개발용) + PostgreSQL/MySQL (프로덕션)

[Answer]:b

#### Q5.3: 추가 라이브러리
추가로 필요한 라이브러리는?

A) Lombok (보일러플레이트 코드 제거)
B) MapStruct (DTO 매핑)
C) Lombok + MapStruct
D) 기본 라이브러리만 사용

[Answer]: c

#### Q5.4: API 문서화
API 문서화 도구는?

A) Swagger/OpenAPI (Springdoc)
B) Spring REST Docs
C) 수동 문서화 (Markdown)

[Answer]:b

---

### 6. Reliability Requirements

#### Q6.1: 에러 처리
전역 에러 처리 방식은?

A) @ControllerAdvice + @ExceptionHandler
B) 커스텀 ErrorController
C) Spring Boot 기본 에러 처리

[Answer]:b

#### Q6.2: 로깅 전략
로깅 레벨 및 전략은?

A) INFO 레벨 (일반 정보 로깅)
B) DEBUG 레벨 (상세 로깅)
C) 환경별 다른 레벨 (dev: DEBUG, prod: INFO)

[Answer]:c

#### Q6.3: 로그 저장 방식
로그를 어떻게 저장하시겠습니까?

A) 파일 로그만 (Logback)
B) 파일 + 콘솔 로그
C) 파일 + 외부 로깅 서비스 (ELK, CloudWatch)

[Answer]:a

#### Q6.4: 트랜잭션 관리
트랜잭션 전파 전략은?

A) REQUIRED (기본값)
B) REQUIRES_NEW (독립 트랜잭션)
C) 상황별 다른 전략

[Answer]:a

---

### 7. Maintainability Requirements

#### Q7.1: 코드 구조
Backend 코드 구조는?

A) Layered Architecture (Controller → Service → Repository)
B) Hexagonal Architecture (Port & Adapter)
C) Clean Architecture

[Answer]:a

#### Q7.2: DTO 사용
DTO 사용 전략은?

A) Entity를 직접 반환 (DTO 없음)
B) Request/Response DTO 분리
C) Request/Response DTO + 내부 DTO

[Answer]:a

#### Q7.3: 테스트 전략
Backend 테스트 전략은?

A) 단위 테스트만 (JUnit 5)
B) 단위 테스트 + 통합 테스트 (Spring Boot Test)
C) 단위 테스트 + 통합 테스트 + API 테스트 (RestAssured)

[Answer]:a

#### Q7.4: 코드 품질 도구
코드 품질 관리 도구는?

A) Checkstyle + PMD
B) SonarQube
C) 도구 없음 (코드 리뷰만)

[Answer]:c

---

## Plan Approval

위 질문들에 답변해주시면, Backend Unit의 NFR 요구사항 및 기술 스택 결정을 진행하겠습니다.

모든 질문에 답변을 완료하신 후, "DONE" 또는 "완료"라고 입력해주세요.

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 답변 대기


---

## Execution Checklist

- [x] 질문 생성 (27개 질문)
- [x] 사용자 답변 수집
- [x] NFR Requirements 생성
- [x] Tech Stack Decisions 생성

---

**상태**: 완료
