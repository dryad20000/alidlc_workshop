# Frontend Unit - Tech Stack Decisions

## Overview

Frontend Unit의 기술 스택 결정 사항을 정의합니다. NFR 요구사항과 프로젝트 제약사항을 기반으로 최적의 기술을 선택합니다.

---

## 1. Core Technologies

### 1.1 JavaScript

**선택**: Vanilla JavaScript (ES6+)

**이유**:
- 요구사항에 명시됨
- 프레임워크 학습 곡선 없음
- 가벼운 번들 크기
- 빠른 개발 가능

**버전**: ES6+ (ES2015 이상)

**주요 기능 사용**:
- Arrow Functions
- Template Literals
- Destructuring
- Promises / Async-Await
- Classes
- Modules (import/export)

---

### 1.2 HTML

**선택**: HTML5

**주요 기능 사용**:
- 시맨틱 태그 (`<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`, `<section>`)
- Form 요소 (`<input>`, `<button>`, `<select>`, `<textarea>`)
- 데이터 속성 (`data-*`)
- Template 태그 (선택 사항)

---

### 1.3 CSS

**선택**: Bootstrap 5.x

**이유**:
- 빠른 UI 개발
- 반응형 그리드 시스템
- 풍부한 컴포넌트 (버튼, 카드, 모달, 토스트)
- 터치 친화적 UI 지원
- 접근성 기본 지원

**추가 CSS**:
- Custom CSS 파일 (customer.css, admin.css, common.css)
- Bootstrap 커스터마이징 (색상, 간격 등)

**CSS 변수 사용**:
```css
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  --success-color: #28a745;
  --danger-color: #dc3545;
  --warning-color: #ffc107;
}
```

---

## 2. Additional Libraries

### 2.1 UI 라이브러리

**선택**: Bootstrap 5.x

**포함 컴포넌트**:
- Grid System (반응형 레이아웃)
- Cards (메뉴 카드, 테이블 카드)
- Modals (주문 상세, 메뉴 폼)
- Toasts (알림 메시지)
- Buttons (다양한 스타일)
- Forms (입력 폼)
- Spinners (로딩 스피너)
- Progress Bars (로딩 프로그레스)

**CDN 사용**:
```html
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
```

---

### 2.2 유틸리티 라이브러리

**선택**: 최소한의 유틸리티 라이브러리

**Day.js** (날짜/시간 처리):
- 경량 라이브러리 (2KB gzipped)
- 날짜 포맷팅
- 날짜 계산 (과거 주문 내역 필터링)

**사용 예시**:
```javascript
import dayjs from 'dayjs';

const formattedDate = dayjs(order.createdAt).format('YYYY-MM-DD HH:mm:ss');
const isToday = dayjs(order.createdAt).isSame(dayjs(), 'day');
```

**Lodash 미사용**:
- Vanilla JavaScript로 충분
- 번들 크기 증가 방지

---

## 3. Build Tools

### 3.1 빌드 도구

**선택**: 빌드 도구 없음 (정적 파일 그대로 배포)

**이유**:
- 프로젝트 규모 작음
- Vanilla JavaScript 사용
- 번들링 불필요
- 배포 단순화

**파일 구조**:
```
frontend/
├── customer/
│   └── index.html             # 직접 브라우저에서 열기
├── admin/
│   └── index.html             # 직접 브라우저에서 열기
└── shared/
    └── ...
```

**모듈 로딩**:
- ES6 Modules 사용 (`<script type="module">`)
- 브라우저 네이티브 모듈 로딩

---

### 3.2 개발 도구

**선택**: ESLint + Prettier

**ESLint**:
- JavaScript 코드 품질 검사
- 일관된 코딩 스타일 유지
- 잠재적 버그 사전 발견

**ESLint 설정**:
```json
{
  "env": {
    "browser": true,
    "es2021": true
  },
  "extends": "eslint:recommended",
  "parserOptions": {
    "ecmaVersion": 12,
    "sourceType": "module"
  },
  "rules": {
    "no-console": "warn",
    "no-unused-vars": "error"
  }
}
```

**Prettier**:
- 코드 포맷팅 자동화
- 일관된 코드 스타일

**Prettier 설정**:
```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}
```

**Husky 미사용**:
- Git hooks 설정 복잡도 증가
- 수동 린트 실행으로 충분

---

## 4. Development Environment

### 4.1 로컬 개발 서버

**선택**: Live Server (VS Code Extension) 또는 Python HTTP Server

**Live Server**:
- VS Code Extension 설치
- 파일 변경 시 자동 새로고침
- 간단한 설정

**Python HTTP Server**:
```bash
# Python 3
python -m http.server 8000

# 브라우저에서 접속
http://localhost:8000/customer/index.html
```

---

### 4.2 API Mock Server (선택 사항)

**선택**: JSON Server 또는 MSW (Mock Service Worker)

**JSON Server**:
- 빠른 Mock API 구축
- RESTful API 자동 생성
- 개발 초기 단계에서 유용

**사용 예시**:
```bash
npm install -g json-server
json-server --watch db.json --port 3000
```

**MSW**:
- Service Worker 기반 Mock
- 실제 네트워크 요청 인터셉트
- 브라우저 개발자 도구에서 확인 가능

---

## 5. Testing Tools

### 5.1 단위 테스트

**선택**: Jest

**이유**:
- 가장 널리 사용되는 JavaScript 테스트 프레임워크
- 풍부한 Assertion 라이브러리
- Mock 기능 내장
- 코드 커버리지 리포트

**설치**:
```bash
npm install --save-dev jest @types/jest
```

**설정**:
```json
{
  "scripts": {
    "test": "jest",
    "test:coverage": "jest --coverage"
  }
}
```

---

### 5.2 E2E 테스트

**선택**: Playwright

**이유**:
- 크로스 브라우저 테스트 (Chrome, Firefox, Safari)
- 빠른 실행 속도
- 강력한 선택자 및 Assertion
- 스크린샷 및 비디오 녹화

**설치**:
```bash
npm install --save-dev @playwright/test
```

**테스트 예시**:
```javascript
test('고객 주문 프로세스', async ({ page }) => {
  await page.goto('http://localhost:8000/customer/');
  await page.fill('#tableNumber', '1');
  await page.fill('#password', '1234');
  await page.click('#loginButton');
  await expect(page).toHaveURL(/menu/);
});
```

---

## 6. Security Tools

### 6.1 Content Security Policy (CSP)

**설정 방법**: HTML meta 태그

**CSP 설정**:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' https://cdn.jsdelivr.net; 
               style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; 
               img-src 'self' data: https:; 
               connect-src 'self' http://localhost:8080;">
```

**정책 설명**:
- `default-src 'self'`: 기본적으로 같은 도메인만 허용
- `script-src`: Bootstrap CDN 허용
- `style-src`: Bootstrap CDN + 인라인 스타일 허용
- `img-src`: 모든 HTTPS 이미지 허용
- `connect-src`: Backend API 허용

---

### 6.2 Cookie 보안

**Cookie 속성**:
```javascript
// 고객 세션 Cookie
document.cookie = `sessionId=${sessionId}; Secure; SameSite=Lax; Path=/`;

// 관리자 JWT Cookie
document.cookie = `jwtToken=${token}; Secure; SameSite=Lax; Path=/admin; Max-Age=57600`;
```

**속성 설명**:
- `Secure`: HTTPS에서만 전송
- `SameSite=Lax`: CSRF 방어 (외부 POST 차단)
- `Path`: Cookie 범위 제한
- `Max-Age`: 유효기간 (초 단위)

**HttpOnly 미사용**:
- JavaScript에서 Cookie 접근 필요
- API Client에서 토큰 읽기 필요

---

## 7. Logging and Monitoring

### 7.1 클라이언트 에러 로깅

**로깅 방법**: Backend API로 에러 전송

**로거 구현**:
```javascript
class Logger {
  static logError(error, context) {
    const logData = {
      errorType: error.name,
      errorMessage: this.maskSensitiveInfo(error.message),
      errorStack: error.stack,
      url: window.location.href,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString(),
      tableId: context.tableId,
      sessionId: this.maskSensitiveInfo(context.sessionId)
    };
    
    // Backend API 호출
    fetch('/api/logs/client-errors', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(logData)
    });
    
    // 콘솔 로그 (개발 환경)
    if (process.env.NODE_ENV === 'development') {
      console.error('Error logged:', logData);
    }
  }
  
  static maskSensitiveInfo(value) {
    if (!value) return value;
    // 세션 ID, 토큰 마스킹
    return value.substring(0, 8) + '...';
  }
}
```

---

### 7.2 사용자 액션 로깅 (선택 사항)

**로깅 대상**:
- 주요 사용자 액션 (로그인, 주문 생성, 메뉴 추가)
- 페이지 뷰
- 버튼 클릭

**로깅 방법**:
- Backend API로 전송
- 또는 Google Analytics (선택 사항)

---

## 8. Configuration Management

### 8.1 환경 변수

**설정 파일**: `frontend/config/config.js`

**설정 내용**:
```javascript
const config = {
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:8080',
  environment: process.env.NODE_ENV || 'development',
  pollingInterval: {
    fast: 2000,    // 2초 (신규 주문 있을 때)
    slow: 5000     // 5초 (신규 주문 없을 때)
  },
  sessionTimeout: 16 * 60 * 60 * 1000,  // 16시간 (밀리초)
  apiTimeout: 30000,                     // 30초
  maxRetries: 3,                         // 최대 재시도 횟수
  imageMaxSize: 5 * 1024 * 1024,        // 5MB
  supportedImageFormats: ['image/jpeg', 'image/png', 'image/gif']
};

export default config;
```

**환경별 설정**:
- 개발 환경: `config.dev.js`
- 프로덕션 환경: `config.prod.js`

---

## 9. Tech Stack Summary

### 9.1 선택된 기술 스택

| 카테고리 | 기술 | 버전 | 이유 |
|---------|------|------|------|
| **Core** | Vanilla JavaScript | ES6+ | 요구사항, 가벼움 |
| **Core** | HTML | HTML5 | 시맨틱 태그 지원 |
| **UI Framework** | Bootstrap | 5.3.x | 빠른 개발, 반응형 |
| **Utility** | Day.js | 1.11.x | 날짜 처리 |
| **Build Tool** | None | - | 정적 파일 배포 |
| **Linter** | ESLint | 8.x | 코드 품질 |
| **Formatter** | Prettier | 3.x | 코드 포맷팅 |
| **Unit Test** | Jest | 29.x | 단위 테스트 |
| **E2E Test** | Playwright | 1.40.x | E2E 테스트 |
| **Dev Server** | Live Server | - | 로컬 개발 |

---

### 9.2 의존성 관리

**Package Manager**: npm

**package.json**:
```json
{
  "name": "table-order-frontend",
  "version": "1.0.0",
  "description": "Table Order Service Frontend",
  "scripts": {
    "lint": "eslint js/**/*.js",
    "format": "prettier --write js/**/*.js",
    "test": "jest",
    "test:coverage": "jest --coverage",
    "test:e2e": "playwright test"
  },
  "devDependencies": {
    "eslint": "^8.0.0",
    "prettier": "^3.0.0",
    "jest": "^29.0.0",
    "@playwright/test": "^1.40.0",
    "dayjs": "^1.11.0"
  }
}
```

---

## 10. Browser Compatibility

### 10.1 지원 브라우저

**데스크톱**:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**모바일**:
- iOS Safari 14+
- Android Chrome 90+

---

### 10.2 Polyfill 전략

**Polyfill 불필요**:
- 최신 브라우저만 지원
- ES6+ 기능 네이티브 지원

**브라우저 감지**:
```javascript
function checkBrowserCompatibility() {
  const isModernBrowser = 
    'fetch' in window &&
    'Promise' in window &&
    'IntersectionObserver' in window;
  
  if (!isModernBrowser) {
    alert('이 브라우저는 지원되지 않습니다. 최신 브라우저를 사용해주세요.');
  }
}
```

---

## 11. Security Implementation

### 11.1 XSS 방어

**방어 방법**: Content Security Policy (CSP)

**구현**:
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' https://cdn.jsdelivr.net; 
               style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; 
               img-src 'self' data: https:; 
               connect-src 'self' http://localhost:8080;">
```

**추가 방어**:
- `textContent` 사용 (innerHTML 최소화)
- `createElement` 사용 (DOM 조작)
- 사용자 입력 HTML 이스케이프

---

### 11.2 CSRF 방어

**방어 방법**: Cookie SameSite 속성

**Cookie 설정**:
```javascript
document.cookie = `sessionId=${sessionId}; Secure; SameSite=Lax; Path=/`;
```

**SameSite=Lax**:
- 외부 사이트에서 POST 요청 차단
- GET 요청은 허용 (일반 네비게이션)

---

### 11.3 민감 정보 보호

**마스킹 함수**:
```javascript
function maskSensitiveInfo(value, type) {
  if (!value) return value;
  
  switch (type) {
    case 'password':
      return '****';
    case 'token':
      return value.substring(0, 10) + '...';
    case 'sessionId':
      return value.substring(0, 8) + '...';
    default:
      return value;
  }
}
```

**로깅 정책**:
- 개발 환경: 전체 로그 출력 (민감 정보 마스킹)
- 프로덕션 환경: 에러 로그만 출력 (민감 정보 마스킹)

---

## 12. Internationalization (i18n)

### 12.1 다국어 지원

**지원 언어**: 한국어 (기본), 영어

**구현 방법**: 간단한 i18n 패턴

**언어 파일**:
```javascript
// shared/i18n/ko.js
export const ko = {
  common: {
    confirm: '확인',
    cancel: '취소',
    save: '저장',
    delete: '삭제'
  },
  menu: {
    title: '메뉴',
    addToCart: '장바구니 담기',
    soldOut: '품절'
  },
  cart: {
    title: '장바구니',
    total: '총 금액',
    order: '주문하기',
    empty: '장바구니가 비어있습니다'
  },
  order: {
    title: '주문 내역',
    orderNumber: '주문 번호',
    status: {
      PENDING: '대기중',
      PREPARING: '준비중',
      COMPLETED: '완료'
    }
  }
};

// shared/i18n/en.js
export const en = {
  common: {
    confirm: 'Confirm',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete'
  },
  menu: {
    title: 'Menu',
    addToCart: 'Add to Cart',
    soldOut: 'Sold Out'
  },
  // ...
};
```

**i18n 유틸리티**:
```javascript
class I18n {
  constructor() {
    this.currentLang = localStorage.getItem('lang') || 'ko';
    this.translations = {};
  }
  
  async loadLanguage(lang) {
    const module = await import(`./i18n/${lang}.js`);
    this.translations = module[lang];
    this.currentLang = lang;
    localStorage.setItem('lang', lang);
  }
  
  t(key) {
    const keys = key.split('.');
    let value = this.translations;
    for (const k of keys) {
      value = value[k];
      if (!value) return key;
    }
    return value;
  }
}

// 사용 예시
const i18n = new I18n();
await i18n.loadLanguage('ko');
console.log(i18n.t('menu.title'));  // "메뉴"
```

---

## 13. Performance Optimization

### 13.1 이미지 최적화

**Lazy Loading**:
```javascript
// Intersection Observer 사용
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      imageObserver.unobserve(img);
    }
  });
});

// 이미지 요소에 적용
document.querySelectorAll('img[data-src]').forEach(img => {
  imageObserver.observe(img);
});
```

**HTML 구조**:
```html
<img data-src="/images/menu1.jpg" alt="메뉴 이미지" class="lazy">
```

---

### 13.2 대량 메뉴 렌더링 최적화

**가상 스크롤** (메뉴 100개 이상 시):
```javascript
class VirtualScroll {
  constructor(container, items, renderItem) {
    this.container = container;
    this.items = items;
    this.renderItem = renderItem;
    this.visibleItems = 20;  // 화면에 보이는 항목 수
    this.itemHeight = 150;   // 각 항목 높이 (px)
  }
  
  render() {
    const scrollTop = this.container.scrollTop;
    const startIndex = Math.floor(scrollTop / this.itemHeight);
    const endIndex = startIndex + this.visibleItems;
    
    const visibleItems = this.items.slice(startIndex, endIndex);
    this.container.innerHTML = '';
    visibleItems.forEach(item => {
      this.container.appendChild(this.renderItem(item));
    });
  }
}
```

---

## 14. Accessibility Implementation

### 14.1 WCAG 2.1 Level A 준수

**요구사항**:
1. **시맨틱 HTML**:
```html
<header>
  <nav aria-label="Main navigation">
    <ul>
      <li><a href="#menu">메뉴</a></li>
      <li><a href="#cart">장바구니</a></li>
    </ul>
  </nav>
</header>

<main>
  <section aria-labelledby="menu-title">
    <h1 id="menu-title">메뉴</h1>
    <!-- 메뉴 목록 -->
  </section>
</main>
```

2. **대체 텍스트**:
```html
<img src="/images/menu1.jpg" alt="아메리카노 - 4,000원">
<button aria-label="장바구니에 추가">
  <i class="icon-cart"></i>
</button>
```

3. **키보드 네비게이션**:
```javascript
// Tab 순서 관리
element.setAttribute('tabindex', '0');

// Enter 키 이벤트
element.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    handleClick();
  }
});
```

4. **색상 대비**:
- 텍스트와 배경 대비 4.5:1 이상
- Bootstrap 기본 색상 사용 (대비 충족)

5. **포커스 표시**:
```css
button:focus,
input:focus {
  outline: 2px solid #007bff;
  outline-offset: 2px;
}
```

---

## 15. Tech Stack Decision Summary

### 15.1 최종 기술 스택

**Frontend Core**:
- Vanilla JavaScript (ES6+)
- HTML5
- Bootstrap 5.3.x
- Day.js 1.11.x

**Development Tools**:
- ESLint 8.x
- Prettier 3.x
- Live Server (VS Code Extension)

**Testing Tools**:
- Jest 29.x (단위 테스트)
- Playwright 1.40.x (E2E 테스트)

**Security**:
- Content Security Policy (CSP)
- Cookie 보안 (Secure + SameSite=Lax)

**Monitoring**:
- Backend API 기반 에러 로깅

**Internationalization**:
- 간단한 i18n 패턴 (한국어 + 영어)

---

### 15.2 기술 선택 근거

| 기술 | 선택 이유 | 대안 | 대안 미선택 이유 |
|------|----------|------|----------------|
| Vanilla JS | 요구사항, 가벼움 | React, Vue | 프레임워크 불필요 |
| Bootstrap | 빠른 개발, 반응형 | Tailwind CSS | 컴포넌트 풍부 |
| Day.js | 경량, 날짜 처리 | Moment.js | 번들 크기 작음 |
| Jest | 널리 사용, 기능 풍부 | Vitest | 안정성 |
| Playwright | 크로스 브라우저 | Cypress | 빠른 실행 |
| No Build Tool | 단순 배포 | Webpack, Vite | 프로젝트 규모 작음 |

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
