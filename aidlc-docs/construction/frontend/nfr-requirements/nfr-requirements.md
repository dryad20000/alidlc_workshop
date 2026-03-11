# Frontend Unit - NFR Requirements

## Overview

Frontend Unit의 비기능 요구사항(Non-Functional Requirements)을 정의합니다. 확장성, 성능, 가용성, 보안, 신뢰성, 유지보수성, 사용성 요구사항을 포함합니다.

---

## 1. Scalability Requirements

### 1.1 동시 사용자 수

**현재 요구사항**: 동시 접속자 50명 이하

**피크 시간대 고려**:
- 점심/저녁 시간대 더 많은 사용자 예상
- 피크 시간대 목표: 100명 동시 접속 지원
- 평상시: 50명 이하

**Frontend 최적화 전략**:
- 효율적인 DOM 조작으로 렌더링 성능 확보
- 메모리 누수 방지 (이벤트 리스너 정리)
- Polling 최적화 (동적 간격 조정)

---

### 1.2 브라우저 호환성

**지원 브라우저**:
- **데스크톱**:
  - Chrome (최신 버전)
  - Firefox (최신 버전)
  - Safari (최신 버전)
  - Edge (최신 버전)
  
- **모바일** (우선 지원):
  - iOS Safari (iOS 14+)
  - Android Chrome (Android 10+)

**미지원 브라우저**:
- Internet Explorer 11 이하

**호환성 전략**:
- ES6+ 문법 사용 (모던 브라우저 타겟)
- Polyfill 불필요 (최신 브라우저만 지원)
- 브라우저 감지 및 경고 메시지 (구형 브라우저 접속 시)

---

### 1.3 디바이스 지원

**지원 디바이스**:
- **태블릿** (주요 타겟):
  - iPad (10.2인치 이상)
  - Android 태블릿 (10인치 이상)
  
- **데스크톱**:
  - 최소 해상도: 1280x720
  - 권장 해상도: 1920x1080

**디바이스별 최적화**:
- 태블릿: 터치 친화적 UI (최소 44x44px 버튼)
- 데스크톱: 마우스 호버 효과, 키보드 단축키

---

## 2. Performance Requirements

### 2.1 페이지 로드 시간

**목표**: 초기 페이지 로드 3초 이내

**측정 기준**:
- First Contentful Paint (FCP): 1.5초 이내
- Time to Interactive (TTI): 3초 이내
- Largest Contentful Paint (LCP): 2.5초 이내

**최적화 전략**:
- HTML/CSS/JS 파일 최소화
- 이미지 최적화 (압축, 적절한 형식)
- 불필요한 라이브러리 제거
- 브라우저 캐싱 활용

---

### 2.2 메뉴 이미지 로딩

**최적화 방안**: 이미지 지연 로딩 (Lazy Loading)

**구현 방법**:
- Intersection Observer API 사용
- 화면에 보이는 이미지만 로드
- 스크롤 시 추가 이미지 로드

**이미지 최적화**:
- 이미지 압축 (Backend에서 처리)
- 적절한 이미지 크기 (예: 300x300px 썸네일)
- WebP 형식 사용 (지원 브라우저)

---

### 2.3 대량 메뉴 렌더링

**최적화 필요**: 메뉴 100개 이상 시

**최적화 방안**:
- **가상 스크롤** (Virtual Scrolling):
  - 화면에 보이는 메뉴만 렌더링
  - 스크롤 시 동적으로 렌더링
  
- **페이지네이션**:
  - 페이지당 20~30개 메뉴 표시
  - "더 보기" 버튼 또는 무한 스크롤

**선택 기준**:
- 메뉴 수 < 50개: 최적화 불필요
- 메뉴 수 50~100개: 카테고리별 필터링으로 충분
- 메뉴 수 > 100개: 가상 스크롤 또는 페이지네이션 적용

---

### 2.4 API 응답 대기 시간

**목표**:
- 메뉴 조회: 1초 이내
- 주문 생성: 2초 이내
- 주문 목록 조회: 1초 이내

**처리 방안**:
- 로딩 스피너 표시 (프로그레스 바 + 메시지)
- 타임아웃 설정 (30초)
- 타임아웃 시 에러 메시지 및 재시도 버튼

---

### 2.5 Polling 성능 최적화

**동적 간격 조정**:
- 신규 주문 있을 때: 2초 간격
- 신규 주문 없을 때: 5초 간격

**최적화 전략**:
- 변경된 데이터만 업데이트 (전체 재렌더링 방지)
- 화면 이탈 시 Polling 중지
- 메모리 누수 방지 (타이머 정리)

---

## 3. Availability Requirements

### 3.1 오프라인 모드

**지원 여부**: 미지원

**처리 방법**:
- 네트워크 연결 끊김 시 에러 메시지 표시
- "네트워크 연결을 확인해주세요" 메시지
- 자동 재연결 시도 없음 (사용자가 수동 재시도)

**이유**:
- 모든 기능이 Backend API 의존
- 오프라인 모드 구현 복잡도 높음
- 로컬 서버 환경으로 네트워크 안정성 높음

---

### 3.2 상태 복원

**복원 대상**: 장바구니만 복원

**복원 방법**:
- LocalStorage에서 장바구니 데이터 로드
- 페이지 새로고침 시 자동 복원

**미복원 대상**:
- 선택된 카테고리 (기본 카테고리로 초기화)
- 마지막 페이지 (메뉴 화면으로 초기화)
- Polling 상태 (새로 시작)

---

### 3.3 에러 복구

**복구 메커니즘**:
- API 에러 시 재시도 버튼 제공
- 3회 이상 실패 시 관리자 알림
- 세션 만료 시 자동 로그아웃

---

## 4. Security Requirements

### 4.1 XSS 방어

**방어 방안**: Content Security Policy (CSP) 설정

**CSP 설정**:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self'; 
               style-src 'self' 'unsafe-inline'; 
               img-src 'self' data: https:; 
               connect-src 'self' https://api.example.com;">
```

**추가 방어**:
- 사용자 입력 데이터 HTML 이스케이프
- `textContent` 사용 (innerHTML 최소화)
- DOM 조작 시 `createElement` 사용

---

### 4.2 CSRF 방어

**Cookie 보안 설정**: Secure + SameSite=Lax

**Cookie 속성**:
```javascript
document.cookie = "sessionId=uuid; Secure; SameSite=Lax; Path=/";
document.cookie = "jwtToken=token; Secure; SameSite=Lax; Path=/admin";
```

**SameSite=Lax 선택 이유**:
- 외부 사이트에서 POST 요청 차단
- GET 요청은 허용 (일반적인 네비게이션)
- Strict보다 사용성 좋음

**추가 방어**:
- Backend에서 CSRF 토큰 검증
- Origin 헤더 검증

---

### 4.3 민감 정보 보호

**민감 정보 로깅**: 민감 정보만 마스킹

**마스킹 대상**:
- 비밀번호: `****`
- JWT 토큰: `eyJhbG...` (앞 10자만 표시)
- 세션 ID: `550e8400-...` (앞 8자만 표시)

**로깅 정책**:
- 개발 환경: 전체 로그 출력 (민감 정보 마스킹)
- 프로덕션 환경: 에러 로그만 출력 (민감 정보 마스킹)

**민감 정보 저장**:
- 비밀번호: Cookie에 저장 (평문, 로컬 서버 환경)
- JWT 토큰: Cookie에 저장 (Secure 속성)
- 세션 ID: Cookie에 저장

---

## 5. Reliability Requirements

### 5.1 에러 로깅

**로깅 방법**: Backend API로 에러 전송

**로깅 대상**:
- JavaScript 에러 (try-catch)
- API 에러 (네트워크, 서버 에러)
- 사용자 액션 에러 (입력 검증 실패)

**로그 데이터**:
```javascript
{
  errorType: string,           // JS_ERROR, API_ERROR, VALIDATION_ERROR
  errorMessage: string,        // 에러 메시지
  errorStack: string,          // 스택 트레이스 (nullable)
  url: string,                 // 에러 발생 URL
  userAgent: string,           // 브라우저 정보
  timestamp: string,           // ISO 8601
  tableId: string,             // 테이블 ID (nullable)
  sessionId: string            // 세션 ID (nullable)
}
```

**Backend API**:
- `POST /api/logs/client-errors`: 클라이언트 에러 전송

---

### 5.2 API 재시도 정책

**재시도 방법**: 수동 재시도 (사용자가 버튼 클릭)

**재시도 버튼**:
- API 에러 발생 시 "재시도" 버튼 표시
- 사용자가 클릭 시 동일한 API 요청 재실행

**재시도 제한**:
- 재시도 횟수 제한 없음 (사용자가 원하는 만큼)
- 3회 이상 실패 시 관리자 알림 생성

**자동 재시도 없음**:
- 사용자 의도 없이 자동 재시도하지 않음
- 네트워크 비용 및 서버 부하 고려

---

## 6. Maintainability Requirements

### 6.1 코드 구조

**폴더 구조**: 혼합 구조 (기능별 + 타입별)

```
frontend/
├── customer/                  # 고객용 기능
│   ├── components/
│   │   ├── LoginComponent.js
│   │   ├── MenuComponent.js
│   │   ├── CartComponent.js
│   │   └── OrderComponent.js
│   ├── services/
│   │   └── CustomerService.js
│   └── index.html
├── admin/                     # 관리자용 기능
│   ├── components/
│   │   ├── AdminLoginComponent.js
│   │   ├── OrderMonitorComponent.js
│   │   ├── TableManagementComponent.js
│   │   └── MenuManagementComponent.js
│   ├── services/
│   │   └── AdminService.js
│   └── index.html
├── shared/                    # 공통 기능
│   ├── services/
│   │   ├── ApiClient.js
│   │   ├── PollingService.js
│   │   └── FileUploadService.js
│   ├── utils/
│   │   ├── storage.js
│   │   ├── validation.js
│   │   └── logger.js
│   └── store/
│       └── Store.js
├── css/
│   ├── customer.css
│   ├── admin.css
│   └── common.css
├── assets/
│   └── images/
└── config/
    └── config.js              # 환경 변수 설정
```

**모듈화 원칙**:
- 각 컴포넌트는 독립적인 파일
- 공통 로직은 shared/ 폴더에 분리
- 기능별로 폴더 구분 (customer, admin)

---

### 6.2 문서화

**문서화 수준**: 주석 + README + API 문서

**1. 코드 주석** (JSDoc 스타일):
```javascript
/**
 * 장바구니에 메뉴를 추가합니다.
 * @param {string} menuId - 메뉴 ID (UUID)
 * @param {number} quantity - 수량
 * @param {number} unitPrice - 단가 (원)
 * @returns {boolean} 성공 여부
 */
function addToCart(menuId, quantity, unitPrice) {
  // ...
}
```

**2. README 파일**:
- `frontend/README.md`: 프로젝트 개요, 설치 방법, 실행 방법
- `frontend/customer/README.md`: 고객용 UI 설명
- `frontend/admin/README.md`: 관리자용 UI 설명

**3. API 문서**:
- `docs/api-documentation.md`: Backend API 엔드포인트 문서
- 각 API의 요청/응답 형식, 에러 코드 설명

---

### 6.3 테스트 전략

**테스트 수준**: 단위 테스트 + E2E 테스트

**1. 단위 테스트** (Jest 또는 Vitest):
- 테스트 대상:
  - 비즈니스 로직 함수 (장바구니 계산, 검증 로직)
  - 유틸리티 함수 (storage, validation)
  - API Client (Mock 사용)
  
- 테스트 커버리지 목표: 80% 이상

**2. E2E 테스트** (Playwright 또는 Cypress):
- 테스트 시나리오:
  - 고객 주문 프로세스 (로그인 → 메뉴 선택 → 장바구니 → 주문)
  - 관리자 주문 모니터링 (로그인 → 주문 확인 → 상태 변경)
  - 관리자 메뉴 관리 (메뉴 추가 → 수정 → 삭제)
  
- 테스트 환경: 로컬 개발 환경

**3. 수동 테스트**:
- 브라우저 호환성 테스트
- 디바이스별 UI/UX 테스트
- 접근성 테스트

---

## 7. Usability Requirements

### 7.1 접근성 (Accessibility)

**준수 수준**: WCAG 2.1 Level A

**요구사항**:
1. **시맨틱 HTML**:
   - `<header>`, `<nav>`, `<main>`, `<footer>` 사용
   - `<button>`, `<input>`, `<label>` 적절히 사용
   
2. **대체 텍스트**:
   - 모든 이미지에 `alt` 속성 제공
   - 아이콘 버튼에 `aria-label` 제공
   
3. **키보드 네비게이션**:
   - 모든 인터랙티브 요소 키보드 접근 가능
   - Tab 순서 논리적으로 구성
   
4. **색상 대비**:
   - 텍스트와 배경 색상 대비 4.5:1 이상
   
5. **포커스 표시**:
   - 포커스된 요소 명확히 표시

---

### 7.2 반응형 디자인

**지원 범위**: 태블릿 + 데스크톱

**브레이크포인트**:
- 태블릿: 768px ~ 1024px
- 데스크톱: 1024px 이상

**반응형 전략**:
- Flexbox 또는 Grid 레이아웃
- 미디어 쿼리 사용
- 상대 단위 사용 (%, em, rem)

**모바일 미지원**:
- 화면 크기 < 768px: "태블릿 또는 데스크톱에서 이용해주세요" 메시지

---

### 7.3 다국어 지원

**지원 언어**: 한국어 + 영어

**구현 방법**:
- 언어 파일 분리 (i18n 패턴)
- 사용자 언어 선택 UI 제공
- 브라우저 언어 설정 자동 감지

**언어 파일 구조**:
```javascript
// lang/ko.js
export const ko = {
  menu: {
    title: "메뉴",
    addToCart: "장바구니 담기",
    soldOut: "품절"
  },
  cart: {
    title: "장바구니",
    total: "총 금액",
    order: "주문하기"
  }
};

// lang/en.js
export const en = {
  menu: {
    title: "Menu",
    addToCart: "Add to Cart",
    soldOut: "Sold Out"
  },
  cart: {
    title: "Cart",
    total: "Total",
    order: "Order"
  }
};
```

---

### 7.4 다크 모드

**지원 여부**: 향후 고려

**현재 상태**: 라이트 모드만 지원

**향후 구현 시 고려사항**:
- CSS 변수 사용 (색상 테마 관리)
- 사용자 선택 저장 (LocalStorage)
- 시스템 설정 자동 감지 (`prefers-color-scheme`)

---

## 8. Additional NFR Requirements

### 8.1 사용자 경험 (UX)

**터치 친화적 UI**:
- 최소 버튼 크기: 44x44px
- 터치 영역 충분히 확보
- 스와이프 제스처 지원 (선택 사항)

**명확한 피드백**:
- 버튼 클릭 시 시각적 피드백 (색상 변경, 애니메이션)
- 성공/실패 메시지 명확히 표시
- 로딩 상태 명확히 표시

**빠른 응답**:
- 사용자 액션에 즉각 반응
- 낙관적 UI 업데이트 (API 응답 전 UI 먼저 업데이트)

---

### 8.2 에러 메시지

**에러 메시지 원칙**:
- 명확하고 이해하기 쉬운 언어
- 해결 방법 제시
- 기술 용어 최소화

**에러 메시지 예시**:
- ❌ "Network error occurred"
- ✅ "네트워크 연결을 확인해주세요"

- ❌ "Validation failed"
- ✅ "가격은 0원 이상이어야 합니다"

---

### 8.3 로딩 상태

**로딩 표시 방법**: 프로그레스 바 + 로딩 메시지

**로딩 메시지**:
- "로그인 중..."
- "메뉴를 불러오는 중..."
- "주문을 생성하는 중..."
- "저장 중..."

**로딩 타임아웃**: 30초

---

## 9. NFR Summary

### 9.1 핵심 NFR 요구사항

| 카테고리 | 요구사항 | 목표 |
|---------|---------|------|
| Scalability | 동시 사용자 | 피크 시간대 100명 |
| Performance | 페이지 로드 | 3초 이내 |
| Performance | API 응답 | 메뉴 1초, 주문 2초 |
| Availability | 오프라인 모드 | 미지원 |
| Security | XSS 방어 | CSP 설정 |
| Security | Cookie 보안 | Secure + SameSite=Lax |
| Reliability | 에러 로깅 | Backend API 전송 |
| Maintainability | 테스트 | 단위 + E2E |
| Usability | 접근성 | WCAG 2.1 Level A |
| Usability | 반응형 | 태블릿 + 데스크톱 |
| Usability | 다국어 | 한국어 + 영어 |

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
