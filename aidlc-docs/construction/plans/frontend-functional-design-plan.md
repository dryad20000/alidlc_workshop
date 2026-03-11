# Frontend Unit - Functional Design Plan

## Plan Overview

Frontend Unit의 상세 기능 설계를 수행합니다. 이 계획은 비즈니스 로직, 도메인 모델, 비즈니스 규칙, 프론트엔드 컴포넌트 구조를 정의합니다.

---

## Execution Steps

### Step 1: Business Logic Model
- [x] 고객용 UI 비즈니스 로직 정의
- [x] 관리자용 UI 비즈니스 로직 정의
- [x] 공통 비즈니스 로직 정의 (API 통신, Polling)
- [x] 데이터 흐름 및 상태 관리 패턴 정의

### Step 2: Domain Entities (Frontend)
- [x] 클라이언트 측 도메인 모델 정의
- [x] DTO 구조 정의 (API 요청/응답)
- [x] LocalStorage 데이터 구조 정의
- [x] Cookie 데이터 구조 정의

### Step 3: Business Rules
- [x] 입력 검증 규칙 정의
- [x] 장바구니 비즈니스 규칙 정의
- [x] 주문 생성 규칙 정의
- [x] 세션 관리 규칙 정의
- [x] 에러 처리 규칙 정의

### Step 4: Frontend Components Design
- [x] 컴포넌트 계층 구조 정의
- [x] 각 컴포넌트의 Props 및 State 정의
- [x] 사용자 상호작용 흐름 정의
- [x] 폼 검증 규칙 정의
- [x] API 통합 포인트 정의 (각 컴포넌트가 사용하는 Backend endpoint)

---

## Context-Specific Questions

다음 질문들에 답변해주시면 Frontend Unit의 기능 설계를 더욱 정확하게 수행할 수 있습니다.

### 1. Business Logic Modeling

#### Q1.1: 장바구니 데이터 저장 방식
장바구니 데이터를 LocalStorage에 저장할 때, 어떤 형식으로 저장하시겠습니까?

A) 메뉴 ID와 수량만 저장 (최소 데이터)
B) 메뉴 전체 정보 저장 (이름, 가격, 이미지 포함)
C) 메뉴 정보 + 추가 메타데이터 (추가 시각, 수정 시각)

[Answer]: 메뉴ID, 수량, 단가 함께 저장 

#### Q1.2: 자동 로그인 실패 시 동작
테이블 자동 로그인이 실패했을 때, 사용자에게 어떤 옵션을 제공하시겠습니까?

A) 초기 설정 화면으로 이동 (매장 ID, 테이블 번호, 비밀번호 입력)
B) 에러 메시지만 표시하고 재시도 버튼 제공
C) 관리자에게 문의하라는 메시지 표시

[Answer]: C 로그인 실패시 관리자에게 노티 추가

#### Q1.3: 주문 생성 후 리다이렉트 타이밍
주문 생성 성공 후 메뉴 화면으로 자동 리다이렉트하는 시점은?

A) 5초 고정 (요구사항대로)
B) 사용자가 "확인" 버튼 클릭 시
C) 5초 대기 + "확인" 버튼 제공 (둘 중 먼저 발생하는 것)

[Answer]: C 주문완료시 테이블 현재 주문내역 확인하는 화면으로 리다이렉트 하도록 (이후 확인시 메뉴 화면으로)

#### Q1.4: Polling 간격 설정
실시간 주문 모니터링에서 Polling 간격을 어떻게 설정하시겠습니까?

A) 고정 간격 (예: 3초)
B) 동적 간격 (신규 주문 있으면 짧게, 없으면 길게)
C) 사용자 설정 가능 (2-5초 범위)

[Answer]: B

---

### 2. Domain Model (Frontend)

#### Q2.1: 메뉴 카테고리 데이터 구조
2단계 계층 카테고리를 프론트엔드에서 어떻게 표현하시겠습니까?

A) Flat 구조 (각 메뉴에 parentCategoryId, childCategoryId 포함)
B) Nested 구조 (대분류 안에 소분류 배열)
C) 별도 카테고리 객체 + 메뉴 객체 (참조 관계)

[Answer]: B

#### Q2.2: 주문 상태 표현
주문 상태를 프론트엔드에서 어떻게 표현하시겠습니까?

A) 문자열 (PENDING, PREPARING, COMPLETED)
B) 숫자 코드 (1, 2, 3)
C) 객체 (status, statusText, statusColor)

[Answer]: A

#### Q2.3: 세션 정보 저장 위치
테이블 세션 정보를 어디에 저장하시겠습니까?

A) Cookie만 사용
B) LocalStorage만 사용
C) Cookie + LocalStorage 병행 (Cookie: 자동 로그인, LocalStorage: 세션 데이터)

[Answer]: A

---

### 3. Business Rules

#### Q3.1: 장바구니 수량 제한
장바구니에서 메뉴 수량에 제한을 두시겠습니까?

A) 제한 없음
B) 최대 수량 제한 (예: 99개)
C) 최소/최대 수량 제한 (예: 1-99개)

[Answer]: C 품목별 최대 최소 관리(음료 1~20, 식사 1~4) (초과시 주문확인 후 제한 해제)

#### Q3.2: 품절 메뉴 처리
품절 메뉴를 장바구니에 담으려고 할 때 어떻게 처리하시겠습니까?

A) 장바구니 추가 불가 (버튼 비활성화)
B) 장바구니 추가 가능하지만 주문 시 에러
C) 품절 메뉴는 메뉴 목록에서 숨김

[Answer]: A 품절메뉴는 메뉴에서 품절 표시함 

#### Q3.3: 주문 최소 금액
주문 생성 시 최소 금액 제한이 있습니까?

A) 제한 없음 (1개 메뉴만 있어도 주문 가능)
B) 최소 금액 제한 (예: 5,000원)
C) 최소 메뉴 개수 제한 (예: 2개 이상)

[Answer]: A

#### Q3.4: 관리자 세션 만료 처리
관리자 세션이 만료되었을 때 어떻게 처리하시겠습니까?

A) 자동 로그아웃 + 로그인 화면으로 이동
B) 세션 만료 알림 + 재로그인 버튼 제공
C) 자동 토큰 갱신 시도 (Refresh Token 사용)

[Answer]: A

---

### 4. Data Flow

#### Q4.1: API 에러 처리 방식
Backend API 호출 실패 시 어떻게 처리하시겠습니까?

A) 에러 메시지만 표시
B) 에러 메시지 + 재시도 버튼 제공
C) 에러 메시지 + 자동 재시도 (최대 3회)

[Answer]: B 3회이상 오류시 관리자 확인 메시지 및 관리자에게 노티 

#### Q4.2: 네트워크 오프라인 처리
네트워크가 오프라인 상태일 때 어떻게 처리하시겠습니까?

A) 에러 메시지 표시
B) 오프라인 모드 전환 (LocalStorage 데이터만 사용)
C) 네트워크 복구 시 자동 재연결

[Answer]: A

#### Q4.3: 로딩 상태 표시
API 호출 중 로딩 상태를 어떻게 표시하시겠습니까?

A) 전체 화면 로딩 스피너
B) 컴포넌트별 로딩 스피너
C) 프로그레스 바 + 로딩 메시지

[Answer]: C

---

### 5. Integration Points

#### Q5.1: API Base URL 설정
Backend API Base URL을 어떻게 설정하시겠습니까?

A) 하드코딩 (예: http://localhost:8080)
B) 환경 변수 또는 설정 파일
C) 자동 감지 (현재 호스트 기준)

[Answer]: B 

#### Q5.2: API 인증 헤더 처리
JWT 토큰을 API 요청에 어떻게 포함하시겠습니까?

A) 각 API 호출마다 수동으로 헤더 추가
B) API Client에서 자동으로 헤더 추가
C) Interceptor 패턴 사용 (모든 요청에 자동 추가)

[Answer]: B

#### Q5.3: 파일 업로드 방식
메뉴 이미지 업로드를 어떻게 처리하시겠습니까?

A) Base64 인코딩 후 JSON으로 전송
B) FormData 사용 (multipart/form-data)
C) 별도 파일 업로드 API 호출 후 URL 반환

[Answer]: B

---

### 6. Error Handling

#### Q6.1: 입력 검증 실패 메시지
입력 검증 실패 시 에러 메시지를 어떻게 표시하시겠습니까?

A) 입력 필드 아래에 인라인 메시지
B) 화면 상단에 토스트 메시지
C) 모달 팝업으로 표시

[Answer]: B

#### Q6.2: 주문 생성 실패 처리
주문 생성이 실패했을 때 어떻게 처리하시겠습니까?

A) 에러 메시지만 표시
B) 에러 메시지 + 장바구니 유지
C) 에러 메시지 + 재시도 버튼 + 장바구니 유지

[Answer]: B

---

### 7. Frontend Components

#### Q7.1: 컴포넌트 렌더링 방식
컴포넌트를 어떻게 렌더링하시겠습니까?

A) Vanilla JavaScript DOM 조작 (createElement, appendChild)
B) Template Literal + innerHTML
C) Template 태그 + cloneNode

[Answer]: A

#### Q7.2: 컴포넌트 상태 관리
컴포넌트 상태를 어떻게 관리하시겠습니까?

A) 각 컴포넌트가 독립적으로 상태 관리
B) 전역 상태 객체 사용 (간단한 Store 패턴)
C) 이벤트 기반 통신 (CustomEvent)

[Answer]: B

#### Q7.3: 폼 검증 타이밍
폼 입력 검증을 언제 수행하시겠습니까?

A) 제출 시에만 검증
B) 실시간 검증 (입력할 때마다)
C) Blur 이벤트 시 검증 (포커스 이동 시)

[Answer]: A

#### Q7.4: 메뉴 이미지 표시
메뉴 이미지가 없을 때 어떻게 표시하시겠습니까?

A) 기본 이미지 (placeholder) 표시
B) 이미지 영역 숨김
C) 텍스트로 "이미지 없음" 표시

[Answer]: A

---

## Plan Approval

위 질문들에 답변해주시면, Frontend Unit의 상세 기능 설계를 진행하겠습니다.

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 답변 대기
