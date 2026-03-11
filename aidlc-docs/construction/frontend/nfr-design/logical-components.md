# Frontend Unit - Logical Components

## Overview

Frontend Unit의 논리적 컴포넌트를 정의합니다. NFR 요구사항을 충족하기 위한 인프라 컴포넌트와 유틸리티 컴포넌트를 포함합니다.

---

## 1. API Communication Components

### 1.1 ApiClient

**목적**: Backend API 통신 처리

**책임**:
- HTTP 요청 처리 (GET, POST, PUT, DELETE)
- JWT 토큰 자동 헤더 추가
- 에러 처리 및 재시도
- 타임아웃 처리
- 로딩 상태 관리

**주요 메서드**:
- `get(url, params)`: GET 요청
- `post(url, data)`: POST 요청
- `put(url, data)`: PUT 요청
- `delete(url)`: DELETE 요청
- `upload(url, formData)`: 파일 업로드
- `setAuthToken(token)`: JWT 토큰 설정
- `getAuthToken()`: JWT 토큰 조회

**NFR 패턴 적용**:
- API Error Handling Pattern
- Retry Mechanism Pattern
- Loading State Pattern

---

### 1.2 PollingService

**목적**: 주문 상태 실시간 업데이트

**책임**:
- 동적 Polling 간격 조정
- 데이터 변경 감지
- Polling 시작/중지
- 에러 처리 (에러 무시 + 계속 Polling)

**주요 메서드**:
- `start(callback, initialInterval)`: Polling 시작
- `stop()`: Polling 중지
- `updateInterval(newInterval)`: 간격 변경
- `detectChanges(oldData, newData)`: 변경 감지

**NFR 패턴 적용**:
- Dynamic Polling Pattern
- Polling Error Handling Pattern

---

## 2. State Management Components

### 2.1 Store

**목적**: 전역 상태 관리

**책임**:
- 상태 저장 및 조회
- 상태 변경 이벤트 발생
- 리스너 등록 및 해제

**상태 구조**:
```javascript
{
  auth: { isLoggedIn, sessionId, tableId, jwtToken },
  cart: { items, totalAmount },
  menu: { categories, selectedCategoryId, menus },
  orders: { currentOrders, isPolling, pollingInterval },
  ui: { isLoading, loadingMessage, toastMessage }
}
```

**주요 메서드**:
- `setState(key, value)`: 상태 설정
- `getState(key)`: 상태 조회
- `subscribe(key, callback)`: 리스너 등록
- `unsubscribe(key, callback)`: 리스너 해제

**NFR 패턴 적용**: 없음 (기본 상태 관리)

---

### 2.2 CookieManager

**목적**: Cookie 관리

**책임**:
- Cookie 저장 (보안 속성 자동 설정)
- Cookie 조회
- Cookie 삭제

**주요 메서드**:
- `set(name, value, options)`: Cookie 저장
- `get(name)`: Cookie 조회
- `delete(name)`: Cookie 삭제

**NFR 패턴 적용**:
- Cookie Security Pattern

---

### 2.3 StorageManager

**목적**: LocalStorage 관리

**책임**:
- LocalStorage 저장
- LocalStorage 조회
- LocalStorage 삭제
- 에러 처리 (용량 초과 등)

**주요 메서드**:
- `save(key, value)`: 저장
- `restore(key, defaultValue)`: 조회
- `clear(key)`: 삭제

**NFR 패턴 적용**:
- State Restoration Pattern

---

## 3. Logging and Monitoring Components

### 3.1 Logger

**목적**: 클라이언트 에러 로깅

**책임**:
- JavaScript 에러 로깅
- API 에러 로깅
- Backend로 에러 전송
- 민감 정보 마스킹

**주요 메서드**:
- `logError(error, context)`: 에러 로깅
- `logInfo(message, context)`: 정보 로깅
- `maskSensitiveInfo(value, type)`: 민감 정보 마스킹

**로그 데이터 구조**:
```javascript
{
  errorType: string,
  errorMessage: string,
  errorStack: string,
  url: string,
  userAgent: string,
  timestamp: string,
  tableId: string,
  sessionId: string
}
```

**NFR 패턴 적용**:
- Sensitive Information Masking Pattern

---

### 3.2 ErrorTracker

**목적**: 에러 발생 횟수 추적

**책임**:
- API endpoint별 에러 카운트
- 3회 이상 실패 시 관리자 알림
- 에러 카운트 리셋

**주요 메서드**:
- `incrementErrorCount(endpoint)`: 에러 카운트 증가
- `resetErrorCount(endpoint)`: 에러 카운트 리셋
- `getErrorCount(endpoint)`: 에러 카운트 조회
- `notifyAdmin(endpoint, error)`: 관리자 알림

**NFR 패턴 적용**:
- Retry Mechanism Pattern

---

## 4. UI/UX Components

### 4.1 LoadingSpinner

**목적**: 로딩 상태 표시

**책임**:
- 전체 화면 오버레이 표시
- 프로그레스 바 + 로딩 메시지
- 로딩 상태 숨김

**주요 메서드**:
- `show(message)`: 로딩 표시
- `hide()`: 로딩 숨김

**NFR 패턴 적용**:
- Loading State Pattern

---

### 4.2 ToastNotification

**목적**: 사용자 피드백 메시지 표시

**책임**:
- 화면 상단 중앙에 토스트 표시
- 타입별 색상 (success, error, info, warning)
- 자동 숨김 (3초)

**주요 메서드**:
- `show(message, type, duration)`: 토스트 표시
- `hide()`: 토스트 숨김

**NFR 패턴 적용**:
- Toast Notification Pattern

---

### 4.3 ConfirmModal

**목적**: 확인 모달 표시

**책임**:
- 확인 모달 표시
- 확인/취소 버튼 처리
- 콜백 함수 실행

**주요 메서드**:
- `show(message, onConfirm, onCancel)`: 모달 표시
- `hide()`: 모달 숨김

**NFR 패턴 적용**: 없음 (기본 UI 컴포넌트)

---

## 5. Utility Components

### 5.1 I18nService

**목적**: 다국어 지원

**책임**:
- 언어 파일 로드
- 번역 텍스트 조회
- 언어 변경 이벤트 발생

**주요 메서드**:
- `init()`: 초기화
- `loadLanguage(lang)`: 언어 로드
- `t(key, params)`: 번역 조회
- `interpolate(text, params)`: 파라미터 치환

**NFR 패턴 적용**:
- Internationalization Pattern

---

### 5.2 ValidationHelper

**목적**: 입력 검증

**책임**:
- 필드별 검증 규칙 적용
- 검증 에러 메시지 생성

**주요 메서드**:
- `validateRequired(value, fieldName)`: 필수 입력 검증
- `validateNumber(value, min, max)`: 숫자 범위 검증
- `validateEmail(value)`: 이메일 형식 검증
- `validateUUID(value)`: UUID 형식 검증

**NFR 패턴 적용**: 없음 (기본 검증)

---

### 5.3 AccessibilityHelper

**목적**: 접근성 지원

**책임**:
- 접근 가능한 버튼 생성
- 스크린 리더 알림
- 키보드 네비게이션 지원

**주요 메서드**:
- `createAccessibleButton(text, onClick, ariaLabel)`: 접근 가능한 버튼 생성
- `announceToScreenReader(message)`: 스크린 리더 알림

**NFR 패턴 적용**:
- Accessibility Pattern

---

### 5.4 XSSDefense

**목적**: XSS 방어

**책임**:
- HTML 이스케이프
- 안전한 DOM 요소 생성

**주요 메서드**:
- `escapeHtml(text)`: HTML 이스케이프
- `sanitizeInput(input)`: 입력 정제
- `createSafeElement(tag, text, attributes)`: 안전한 요소 생성

**NFR 패턴 적용**:
- XSS Defense Pattern

---

### 5.5 SensitiveInfoMasker

**목적**: 민감 정보 마스킹

**책임**:
- 민감 정보 마스킹
- 객체 내 민감 정보 자동 마스킹

**주요 메서드**:
- `mask(value, type)`: 값 마스킹
- `maskObject(obj, sensitiveKeys)`: 객체 마스킹

**NFR 패턴 적용**:
- Sensitive Information Masking Pattern

---

## 6. File Management Components

### 6.1 FileUploadService

**목적**: 파일 업로드 처리

**책임**:
- 파일 검증 (형식, 크기)
- FormData 생성
- 파일 업로드 API 호출
- 업로드 진행률 표시

**주요 메서드**:
- `upload(file, url)`: 파일 업로드
- `validateFile(file)`: 파일 검증
- `createFormData(file, additionalData)`: FormData 생성

**검증 규칙**:
- 파일 형식: JPG, PNG, GIF
- 최대 크기: 5MB

**NFR 패턴 적용**: 없음 (기본 파일 처리)

---

## 7. Component Architecture

### 7.1 Component Dependency

```
UI Components
├── Customer Components
│   ├── LoginComponent
│   ├── MenuComponent
│   ├── CartComponent
│   └── OrderComponent
└── Admin Components
    ├── AdminLoginComponent
    ├── OrderMonitorComponent
    ├── TableManagementComponent
    └── MenuManagementComponent

↓ depends on ↓

Logical Components
├── ApiClient
├── PollingService
├── Store
├── CookieManager
├── StorageManager
├── Logger
├── ErrorTracker
├── I18nService
├── LoadingSpinner
├── ToastNotification
├── ConfirmModal
├── ValidationHelper
├── AccessibilityHelper
├── XSSDefense
├── SensitiveInfoMasker
└── FileUploadService
```

---

## 8. Component Integration

### 8.1 API Communication Flow

```
UI Component
  → ApiClient.get/post/put/delete()
    → ApiErrorHandler.handle()
      → HTTP Request (with JWT token)
        → Response
      → ErrorTracker (on error)
      → Logger (on error)
    → LoadingSpinner.show/hide()
    → ToastNotification.show() (on error)
  → Update UI
```

---

### 8.2 State Management Flow

```
UI Component
  → Store.setState(key, value)
    → State Change Event
      → Subscribed Components
        → Update UI
```

---

### 8.3 Polling Flow

```
OrderComponent / OrderMonitorComponent
  → PollingService.start()
    → ApiClient.get()
      → Detect Changes
        → Update Interval (2s or 5s)
      → On Error: Continue Polling
    → Update UI
```

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
