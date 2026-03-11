# Frontend Unit - Code Generation Plan

## Overview

Frontend Unit의 코드 생성 계획입니다. Standard 접근 방식을 사용하여 Vanilla JavaScript 기반의 테이블오더 서비스 프론트엔드를 구현합니다.

---

## Unit Context

### Unit Information
- **Unit Name**: Frontend
- **Technology Stack**: Vanilla JavaScript ES6+, HTML5, CSS3, Bootstrap 5.3.x
- **Deployment**: Static files (웹 서버 또는 Spring Boot static 폴더)
- **Primary Responsibility**: 고객용 및 관리자용 사용자 인터페이스

### Assigned Stories
- Story 1: 테이블 자동 로그인 및 세션 관리 (Frontend)
- Story 2: 메뉴 조회 및 탐색 (Frontend)
- Story 3: 장바구니 관리 (Frontend only)
- Story 4: 주문 생성 (Frontend)
- Story 5: 주문 내역 조회 (Frontend)
- Story 6: 관리자 인증 (Frontend)
- Story 7: 실시간 주문 모니터링 (Frontend)
- Story 8: 테이블 관리 (Frontend)
- Story 9: 메뉴 관리 (Frontend)

### Dependencies
- Backend API (REST endpoints)
- 브라우저 API (LocalStorage, Cookie, Fetch)

---

## Code Location

**Application Code**: `frontend/` (workspace root)
**Documentation**: `aidlc-docs/construction/frontend/code/`

---

## Generation Steps

### Step 1: Project Structure Setup
- [x] Create directory structure
  - `frontend/` (root)
  - `frontend/css/` (스타일시트)
  - `frontend/css/themes/` (테마 파일)
  - `frontend/js/` (JavaScript 코드)
  - `frontend/js/customer/` (고객용 컴포넌트)
  - `frontend/js/admin/` (관리자용 컴포넌트)
  - `frontend/js/shared/` (공유 컴포넌트)
  - `frontend/js/utils/` (유틸리티)
  - `frontend/assets/` (정적 자산)
  - `frontend/assets/images/` (이미지)
- [ ] Create HTML files
  - `frontend/index.html` (고객용 메인 페이지)
  - `frontend/admin.html` (관리자용 메인 페이지)
- [x] Create configuration files
  - `frontend/config.js` (환경 설정)
  - `frontend/.eslintrc.json` (ESLint 설정)
  - `frontend/.prettierrc` (Prettier 설정)

**Story Mapping**: 모든 Stories (기본 구조)

---

### Step 2: Shared Components Generation

#### Step 2.1: ApiClient
- [x] Create `frontend/js/shared/ApiClient.js`
  - HTTP 요청 메서드 (get, post, put, delete, upload)
  - JWT 토큰 자동 헤더 추가
  - 에러 처리 및 재시도 로직
  - 타임아웃 처리 (10초)
  - 로딩 상태 관리

**Story Mapping**: 모든 Stories (API 통신)

#### Step 2.2: PollingService
- [x] Create `frontend/js/shared/PollingService.js`
  - Polling 시작/중지
  - 동적 간격 조정 (2초 ~ 5초)
  - 데이터 변경 감지
  - 에러 처리 (에러 무시 + 계속 Polling)

**Story Mapping**: Story 5, Story 7 (주문 상태 업데이트)

#### Step 2.3: Store
- [x] Create `frontend/js/shared/Store.js`
  - 전역 상태 관리
  - 상태 변경 이벤트 발생
  - 리스너 등록/해제

**Story Mapping**: 모든 Stories (상태 관리)

#### Step 2.4: CookieManager
- [x] Create `frontend/js/shared/CookieManager.js`
  - Cookie 저장/조회/삭제
  - 보안 속성 자동 설정 (SameSite, Secure)

**Story Mapping**: Story 1, Story 6 (로그인 정보 저장)

#### Step 2.5: StorageManager
- [x] Create `frontend/js/shared/StorageManager.js`
  - LocalStorage 저장/조회/삭제
  - 에러 처리 (용량 초과 등)

**Story Mapping**: Story 3 (장바구니 저장)

#### Step 2.6: Logger
- [ ] Create `frontend/js/shared/Logger.js`
  - JavaScript 에러 로깅
  - API 에러 로깅
  - Backend로 에러 전송
  - 민감 정보 마스킹

**Story Mapping**: 모든 Stories (에러 로깅)

#### Step 2.7: ErrorTracker
- [ ] Create `frontend/js/shared/ErrorTracker.js`
  - API endpoint별 에러 카운트
  - 3회 이상 실패 시 관리자 알림
  - 에러 카운트 리셋

**Story Mapping**: 모든 Stories (에러 추적)

#### Step 2.8: FileUploadService
- [ ] Create `frontend/js/shared/FileUploadService.js`
  - 파일 검증 (형식, 크기)
  - FormData 생성
  - 파일 업로드 API 호출

**Story Mapping**: Story 9 (메뉴 이미지 업로드)

---

### Step 3: Utility Components Generation

#### Step 3.1: I18nService
- [ ] Create `frontend/js/utils/I18nService.js`
  - 언어 파일 로드
  - 번역 텍스트 조회
  - 언어 변경 이벤트 발생
- [ ] Create language files
  - `frontend/js/utils/i18n/ko.json` (한국어)
  - `frontend/js/utils/i18n/en.json` (영어)

**Story Mapping**: 모든 Stories (다국어 지원)

#### Step 3.2: ThemeManager
- [ ] Create `frontend/js/utils/ThemeManager.js`
  - 테마 전환 기능
  - 테마 설정 LocalStorage 저장
  - 시스템 테마 감지 (prefers-color-scheme)
  - 테마 변경 이벤트 발생

**Story Mapping**: 모든 Stories (테마 관리)

#### Step 3.3: ValidationHelper
- [ ] Create `frontend/js/utils/ValidationHelper.js`
  - 필드별 검증 규칙
  - 검증 에러 메시지 생성

**Story Mapping**: Story 1, Story 4, Story 6, Story 9 (입력 검증)

#### Step 3.4: AccessibilityHelper
- [ ] Create `frontend/js/utils/AccessibilityHelper.js`
  - 접근 가능한 버튼 생성
  - 스크린 리더 알림
  - 키보드 네비게이션 지원

**Story Mapping**: 모든 Stories (접근성)

#### Step 3.5: XSSDefense
- [ ] Create `frontend/js/utils/XSSDefense.js`
  - HTML 이스케이프
  - 안전한 DOM 요소 생성

**Story Mapping**: 모든 Stories (보안)

#### Step 3.6: SensitiveInfoMasker
- [ ] Create `frontend/js/utils/SensitiveInfoMasker.js`
  - 민감 정보 마스킹
  - 객체 내 민감 정보 자동 마스킹

**Story Mapping**: Story 1, Story 6 (민감 정보 보호)

---

### Step 4: UI Components Generation

#### Step 4.1: LoadingSpinner
- [x] Create `frontend/js/shared/LoadingSpinner.js`
  - 전체 화면 오버레이 표시
  - 프로그레스 바 + 로딩 메시지
  - 로딩 상태 숨김

**Story Mapping**: 모든 Stories (로딩 상태)

#### Step 4.2: ToastNotification
- [ ] Create `frontend/js/shared/ToastNotification.js`
  - 화면 상단 중앙에 토스트 표시
  - 타입별 색상 (success, error, info, warning)
  - 자동 숨김 (3초)

**Story Mapping**: 모든 Stories (사용자 피드백)

#### Step 4.3: ConfirmModal
- [ ] Create `frontend/js/shared/ConfirmModal.js`
  - 확인 모달 표시
  - 확인/취소 버튼 처리
  - 콜백 함수 실행

**Story Mapping**: Story 8, Story 9 (확인 모달)

---

### Step 5: Customer Components Generation

#### Step 5.1: LoginComponent
- [x] Create `frontend/js/customer/LoginComponent.js`
  - Cookie에서 로그인 정보 읽기
  - 자동 로그인 API 호출
  - 로그인 실패 시 관리자 알림
  - 초기 설정 화면 표시

**Story Mapping**: Story 1 (테이블 자동 로그인)

#### Step 5.2: MenuComponent
- [x] Create `frontend/js/customer/MenuComponent.js`
  - 메뉴 목록 조회 API 호출
  - Nested 구조로 변환
  - 카테고리 네비게이션 렌더링
  - 메뉴 카드 그리드 렌더링
  - 메뉴 상세 모달 표시
  - 장바구니 추가 기능

**Story Mapping**: Story 2 (메뉴 조회 및 탐색)

#### Step 5.3: CartComponent
- [x] Create `frontend/js/customer/CartComponent.js`
  - LocalStorage에서 장바구니 로드
  - 메뉴 정보 재조회
  - 수량 변경 (증가/감소)
  - 메뉴 제거
  - 총 금액 계산
  - 수량 제한 검증
  - LocalStorage 저장

**Story Mapping**: Story 3 (장바구니 관리)

#### Step 5.4: OrderComponent
- [x] Create `frontend/js/customer/OrderComponent.js`
  - 주문 생성 API 호출
  - 주문 내역 조회 API 호출
  - Polling으로 주문 상태 업데이트
  - 주문 완료 메시지 표시 (3초)
  - 주문 내역 화면으로 자동 리다이렉트
  - 장바구니 비우기

**Story Mapping**: Story 4 (주문 생성), Story 5 (주문 내역 조회)

---

### Step 6: Admin Components Generation

#### Step 6.1: AdminLoginComponent
- [x] Create `frontend/js/admin/AdminLoginComponent.js`
  - 로그인 폼 렌더링
  - 로그인 API 호출
  - JWT 토큰 Cookie 저장
  - 세션 관리 (16시간)
  - 로그인 실패 시 에러 메시지

**Story Mapping**: Story 6 (관리자 인증)

#### Step 6.2: OrderMonitorComponent
- [x] Create `frontend/js/admin/OrderMonitorComponent.js`
  - 주문 목록 조회 API 호출
  - 테이블 그리드 렌더링
  - Polling으로 주문 업데이트
  - 신규 주문 강조 표시
  - 주문 상태 변경 API 호출
  - 주문 상세 모달 표시

**Story Mapping**: Story 7 (실시간 주문 모니터링)

#### Step 6.3: TableManagementComponent
- [x] Create `frontend/js/admin/TableManagementComponent.js`
  - 주문 삭제 API 호출
  - 주문 삭제 확인 모달
  - 테이블 세션 종료 API 호출
  - 세션 종료 확인 모달
  - 과거 주문 내역 조회 API 호출
  - 과거 주문 내역 모달 표시
  - 날짜 필터링 UI

**Story Mapping**: Story 8 (테이블 관리)

#### Step 6.4: MenuManagementComponent
- [x] Create `frontend/js/admin/MenuManagementComponent.js`
  - 메뉴 목록 조회 API 호출
  - 메뉴 생성 API 호출
  - 메뉴 수정 API 호출
  - 메뉴 삭제 API 호출
  - 품절 설정/해제 API 호출
  - 메뉴 폼 모달 표시
  - 메뉴 삭제 확인 모달
  - 이미지 업로드 기능
  - 메뉴 폼 검증

**Story Mapping**: Story 9 (메뉴 관리)

---

### Step 7: CSS Styling (Theme-Ready Architecture)

#### Step 7.1: Theme Variables
- [ ] Create `frontend/css/themes/variables.css`
  - CSS 변수 정의 (색상, 폰트, 간격, 그림자 등)
  - 기본 테마 (Light Theme) 변수
  - 시맨틱 색상 변수 (primary, secondary, success, error, warning, info)
  - 타이포그래피 변수 (폰트 크기, 줄 높이, 폰트 패밀리)
  - 간격 변수 (padding, margin, gap)
  - 그림자 변수 (box-shadow)
  - 애니메이션 변수 (transition, duration)

**Story Mapping**: 모든 Stories (테마 시스템 기반)

#### Step 7.2: Dark Theme
- [ ] Create `frontend/css/themes/dark.css`
  - 다크 테마 CSS 변수 오버라이드
  - 다크 모드 색상 팔레트
  - 대비 조정 (접근성 고려)

**Story Mapping**: 모든 Stories (다크 테마 지원)

#### Step 7.3: Theme Manager
- [ ] Create `frontend/js/utils/ThemeManager.js`
  - 테마 전환 기능
  - 테마 설정 LocalStorage 저장
  - 시스템 테마 감지 (prefers-color-scheme)
  - 테마 변경 이벤트 발생

**Story Mapping**: 모든 Stories (테마 관리)

#### Step 7.4: Common Styles
- [ ] Create `frontend/css/common.css`
  - 전역 스타일 (CSS 변수 사용)
  - Bootstrap 커스터마이징 (CSS 변수 기반)
  - 반응형 디자인 (Tablet + Desktop)
  - 접근성 스타일 (포커스 표시, 최소 터치 영역)
  - 레이아웃 유틸리티 클래스

**Story Mapping**: 모든 Stories (공통 스타일)

#### Step 7.5: Customer Styles
- [x] Create `frontend/css/customer.css`
  - 고객용 UI 스타일 (CSS 변수 사용)
  - 메뉴 카드 스타일
  - 장바구니 스타일
  - 주문 내역 스타일

**Story Mapping**: Story 1, Story 2, Story 3, Story 4, Story 5

#### Step 7.6: Admin Styles
- [x] Create `frontend/css/admin.css`
  - 관리자용 UI 스타일 (CSS 변수 사용)
  - 테이블 그리드 스타일
  - 주문 모니터링 스타일
  - 메뉴 관리 스타일

**Story Mapping**: Story 6, Story 7, Story 8, Story 9

---

### Step 8: HTML Pages

#### Step 8.1: Customer Page
- [ ] Create `frontend/index.html`
  - HTML 구조
  - Bootstrap CDN 링크
  - Day.js CDN 링크
  - CSS 파일 링크
  - JavaScript 모듈 로드
  - CSP 메타 태그
  - 접근성 속성 (lang, role, aria-*)

**Story Mapping**: Story 1, Story 2, Story 3, Story 4, Story 5

#### Step 8.2: Admin Page
- [ ] Create `frontend/admin.html`
  - HTML 구조
  - Bootstrap CDN 링크
  - Day.js CDN 링크
  - CSS 파일 링크
  - JavaScript 모듈 로드
  - CSP 메타 태그
  - 접근성 속성 (lang, role, aria-*)

**Story Mapping**: Story 6, Story 7, Story 8, Story 9

---

### Step 9: Configuration Files

#### Step 9.1: Environment Configuration
- [ ] Create `frontend/config.js`
  - API Base URL
  - Polling 간격 설정
  - 파일 업로드 제한 설정
  - 기타 환경 변수

**Story Mapping**: 모든 Stories (환경 설정)

#### Step 9.2: ESLint Configuration
- [ ] Create `frontend/.eslintrc.json`
  - ESLint 규칙 설정
  - ES6+ 문법 지원
  - 코드 품질 규칙

**Story Mapping**: 모든 Stories (코드 품질)

#### Step 9.3: Prettier Configuration
- [ ] Create `frontend/.prettierrc`
  - Prettier 포맷팅 규칙
  - 일관된 코드 스타일

**Story Mapping**: 모든 Stories (코드 스타일)

---

### Step 10: Testing Setup

#### Step 10.1: Jest Configuration
- [ ] Create `frontend/jest.config.js`
  - Jest 설정
  - 테스트 환경 설정 (jsdom)
  - 커버리지 설정

**Story Mapping**: 모든 Stories (단위 테스트)

#### Step 10.2: Playwright Configuration
- [ ] Create `frontend/playwright.config.js`
  - Playwright 설정
  - 브라우저 설정 (Chrome, Firefox, Safari, Edge)
  - 테스트 타임아웃 설정

**Story Mapping**: 모든 Stories (E2E 테스트)

---

### Step 11: Unit Tests Generation

#### Step 11.1: Shared Components Tests
- [ ] Create `frontend/tests/shared/ApiClient.test.js`
- [ ] Create `frontend/tests/shared/PollingService.test.js`
- [ ] Create `frontend/tests/shared/Store.test.js`
- [ ] Create `frontend/tests/shared/CookieManager.test.js`
- [ ] Create `frontend/tests/shared/StorageManager.test.js`
- [ ] Create `frontend/tests/shared/Logger.test.js`
- [ ] Create `frontend/tests/shared/ErrorTracker.test.js`
- [ ] Create `frontend/tests/shared/FileUploadService.test.js`

**Story Mapping**: 모든 Stories (공유 컴포넌트 테스트)

#### Step 11.2: Utility Components Tests
- [ ] Create `frontend/tests/utils/I18nService.test.js`
- [ ] Create `frontend/tests/utils/ThemeManager.test.js`
- [ ] Create `frontend/tests/utils/ValidationHelper.test.js`
- [ ] Create `frontend/tests/utils/AccessibilityHelper.test.js`
- [ ] Create `frontend/tests/utils/XSSDefense.test.js`
- [ ] Create `frontend/tests/utils/SensitiveInfoMasker.test.js`

**Story Mapping**: 모든 Stories (유틸리티 테스트)

#### Step 11.3: Customer Components Tests
- [ ] Create `frontend/tests/customer/LoginComponent.test.js`
- [ ] Create `frontend/tests/customer/MenuComponent.test.js`
- [ ] Create `frontend/tests/customer/CartComponent.test.js`
- [ ] Create `frontend/tests/customer/OrderComponent.test.js`

**Story Mapping**: Story 1, Story 2, Story 3, Story 4, Story 5

#### Step 11.4: Admin Components Tests
- [ ] Create `frontend/tests/admin/AdminLoginComponent.test.js`
- [ ] Create `frontend/tests/admin/OrderMonitorComponent.test.js`
- [ ] Create `frontend/tests/admin/TableManagementComponent.test.js`
- [ ] Create `frontend/tests/admin/MenuManagementComponent.test.js`

**Story Mapping**: Story 6, Story 7, Story 8, Story 9

---

### Step 12: E2E Tests Generation

#### Step 12.1: Customer Flow Tests
- [ ] Create `frontend/tests/e2e/customer-login.spec.js`
- [ ] Create `frontend/tests/e2e/menu-browsing.spec.js`
- [ ] Create `frontend/tests/e2e/cart-management.spec.js`
- [ ] Create `frontend/tests/e2e/order-creation.spec.js`
- [ ] Create `frontend/tests/e2e/order-history.spec.js`

**Story Mapping**: Story 1, Story 2, Story 3, Story 4, Story 5

#### Step 12.2: Admin Flow Tests
- [ ] Create `frontend/tests/e2e/admin-login.spec.js`
- [ ] Create `frontend/tests/e2e/order-monitoring.spec.js`
- [ ] Create `frontend/tests/e2e/table-management.spec.js`
- [ ] Create `frontend/tests/e2e/menu-management.spec.js`

**Story Mapping**: Story 6, Story 7, Story 8, Story 9

---

### Step 13: Documentation Generation

#### Step 13.1: Code Summary
- [ ] Create `aidlc-docs/construction/frontend/code/code-summary.md`
  - 생성된 파일 목록
  - 컴포넌트 개요
  - 디렉토리 구조

**Story Mapping**: 모든 Stories

#### Step 13.2: API Integration Guide
- [ ] Create `aidlc-docs/construction/frontend/code/api-integration-guide.md`
  - API endpoint 목록
  - 요청/응답 예시
  - 에러 처리 가이드

**Story Mapping**: 모든 Stories

#### Step 13.3: Component Usage Guide
- [ ] Create `aidlc-docs/construction/frontend/code/component-usage-guide.md`
  - 컴포넌트별 사용법
  - Props/State 설명
  - 예제 코드

**Story Mapping**: 모든 Stories

#### Step 13.4: Testing Guide
- [ ] Create `aidlc-docs/construction/frontend/code/testing-guide.md`
  - 단위 테스트 실행 방법
  - E2E 테스트 실행 방법
  - 테스트 커버리지 확인

**Story Mapping**: 모든 Stories

---

### Step 14: Deployment Artifacts

#### Step 14.1: README
- [ ] Create `frontend/README.md`
  - 프로젝트 개요
  - 설치 방법
  - 실행 방법
  - 빌드 방법 (선택 사항)
  - 배포 방법

**Story Mapping**: 모든 Stories

#### Step 14.2: Package.json (선택 사항)
- [ ] Create `frontend/package.json`
  - 개발 의존성 (ESLint, Prettier, Jest, Playwright)
  - 스크립트 (lint, format, test)

**Story Mapping**: 모든 Stories

---

## Completion Criteria

- [ ] 모든 단계 완료
- [ ] 모든 Stories 구현
- [ ] 단위 테스트 작성 완료
- [ ] E2E 테스트 작성 완료
- [ ] 문서 작성 완료
- [ ] 배포 아티팩트 생성 완료

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 승인 대기
