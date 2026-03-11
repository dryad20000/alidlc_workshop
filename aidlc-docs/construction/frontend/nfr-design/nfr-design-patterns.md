# Frontend Unit - NFR Design Patterns

## Overview

Frontend Unit의 NFR 요구사항을 충족하기 위한 디자인 패턴을 정의합니다. 성능, 보안, 복원력, 사용성 패턴을 포함합니다.

---

## 1. Performance Patterns

### 1.1 Image Lazy Loading Pattern

**목적**: 메뉴 이미지 로딩 최적화

**패턴**: Intersection Observer API

**구현 설계**:
```javascript
class LazyImageLoader {
  constructor() {
    this.observer = new IntersectionObserver(
      this.handleIntersection.bind(this),
      { rootMargin: '50px' }
    );
  }
  
  observe(imageElement) {
    this.observer.observe(imageElement);
  }
  
  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        this.observer.unobserve(img);
      }
    });
  }
}
```

**적용 위치**: MenuComponent, MenuManagementComponent

---

### 1.2 Virtual Scrolling Pattern

**목적**: 대량 메뉴 렌더링 최적화 (100개 이상)

**패턴**: 라이브러리 사용 (virtual-scroller)

**구현 설계**: 외부 라이브러리 또는 직접 구현

**적용 조건**: 메뉴 수 > 100개

**적용 위치**: MenuComponent

---

### 1.3 Dynamic Polling Pattern

**목적**: 주문 상태 실시간 업데이트 최적화

**패턴**: 동적 간격 조정 (2초 ~ 5초)

**구현 설계**:
```javascript
class DynamicPollingService {
  constructor(callback, fastInterval, slowInterval) {
    this.callback = callback;
    this.fastInterval = fastInterval;
    this.slowInterval = slowInterval;
    this.currentInterval = fastInterval;
  }
  
  async poll() {
    const newData = await this.callback();
    const hasChanges = this.detectChanges(this.previousData, newData);
    this.currentInterval = hasChanges ? this.fastInterval : this.slowInterval;
    this.previousData = newData;
    this.timerId = setTimeout(() => this.poll(), this.currentInterval);
  }
}
```

**적용 위치**: OrderComponent, OrderMonitorComponent

---

### 1.4 Memory Caching Pattern

**목적**: 메뉴 데이터 캐싱으로 API 호출 최소화

**패턴**: 메모리 캐싱 (페이지 새로고침 시 삭제)

**캐싱 대상**: 메뉴 목록 (TTL: 5분), 카테고리 목록 (TTL: 10분)

**적용 위치**: MenuComponent, MenuManagementComponent

---

## 2. Security Patterns

### 2.1 Content Security Policy (CSP) Pattern

**목적**: XSS 공격 방어

**패턴**: HTML meta 태그로 CSP 설정

**정책**: default-src 'self', script-src CDN 허용, style-src CDN + inline 허용

**적용 위치**: 모든 HTML 파일

---

### 2.2 Cookie Security Pattern

**목적**: CSRF 공격 방어 및 Cookie 보안

**패턴**: Secure + SameSite=Lax 속성 설정

**적용 위치**: LoginComponent, AdminLoginComponent

---

### 2.3 XSS Defense Pattern

**목적**: 사용자 입력 데이터 XSS 방어

**패턴**: HTML 이스케이프 + textContent 사용

**적용 위치**: 모든 사용자 입력 처리 컴포넌트

---

### 2.4 Sensitive Information Masking Pattern

**목적**: 민감 정보 보호

**패턴**: 로깅 시 자동 마스킹

**마스킹 대상**: 비밀번호, JWT 토큰, 세션 ID

**적용 위치**: Logger

---

## 3. Resilience Patterns

### 3.1 API Error Handling Pattern

**목적**: API 에러 처리 및 사용자 피드백

**패턴**: Try-Catch + Error Handler + 자동 재시도 (타임아웃 시 1회)

**적용 위치**: 모든 API 호출

---

### 3.2 Retry Mechanism Pattern

**목적**: API 실패 시 재시도 메커니즘

**패턴**: 수동 재시도 + 에러 카운트 (3회 이상 시 관리자 알림)

**적용 위치**: ApiClient

---

### 3.3 Polling Error Handling Pattern

**목적**: Polling 중 에러 처리

**패턴**: 에러 무시 + 계속 Polling

**이유**: 일시적 네트워크 에러로 Polling 중지하면 안 됨

**적용 위치**: PollingService

---

### 3.4 State Restoration Pattern

**목적**: 브라우저 새로고침 시 상태 복원

**패턴**: LocalStorage 기반 상태 복원

**복원 대상**: 장바구니 데이터만

**적용 위치**: CartComponent

---

## 4. Usability Patterns

### 4.1 Accessibility Pattern (WCAG 2.1 Level A)

**목적**: 웹 접근성 준수

**패턴**: 시맨틱 HTML + ARIA 속성

**적용 사항**: 시맨틱 태그, alt 속성, aria-label, 키보드 네비게이션, 포커스 표시

**적용 위치**: 모든 컴포넌트

---

### 4.2 Responsive Design Pattern

**목적**: 태블릿 + 데스크톱 반응형 지원

**패턴**: Bootstrap Grid + Media Queries

**브레이크포인트**: 태블릿 (768px ~ 1024px), 데스크톱 (1024px 이상)

**적용 위치**: 모든 CSS 파일

---

### 4.3 Internationalization (i18n) Pattern

**목적**: 한국어 + 영어 다국어 지원

**패턴**: 간단한 i18n 서비스

**적용 위치**: 모든 컴포넌트

---

### 4.4 Loading State Pattern

**목적**: 로딩 상태 명확히 표시

**패턴**: 전체 화면 오버레이 + 프로그레스 바

**적용 위치**: 모든 API 호출

---

### 4.5 Toast Notification Pattern

**목적**: 사용자 피드백 메시지 표시

**패턴**: 화면 상단 중앙 토스트

**적용 위치**: 모든 사용자 피드백

---

## 5. Pattern Summary

총 17개의 디자인 패턴이 정의되었습니다:
- Performance Patterns: 4개
- Security Patterns: 4개
- Resilience Patterns: 4개
- Usability Patterns: 5개

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
