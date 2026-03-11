# Requirements Verification Questions

아래 질문들에 답변해주세요. 각 질문의 [Answer]: 태그 뒤에 선택한 옵션의 문자(A, B, C 등)를 입력해주세요.

---

## Question 1
백엔드 서버 구현에 사용할 기술 스택은 무엇인가요?

A) Node.js + Express
B) Python + FastAPI/Django
C) Java + Spring Boot
D) Go
E) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 2
프론트엔드 구현에 사용할 기술 스택은 무엇인가요?

A) React
B) Vue.js
C) Angular
D) Vanilla JavaScript + HTML/CSS
E) Other (please describe after [Answer]: tag below)

[Answer]: D

---

## Question 3
데이터베이스는 어떤 종류를 사용하나요?

A) 관계형 데이터베이스 (PostgreSQL, MySQL)
B) NoSQL 문서 데이터베이스 (MongoDB, DynamoDB)
C) NoSQL Key-Value (Redis)
D) 혼합 (관계형 + NoSQL)
E) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 4
배포 환경은 어디인가요?

A) AWS (EC2, ECS, Lambda 등)
B) 로컬 서버 (On-premise)
C) 다른 클라우드 (Azure, GCP)
D) 컨테이너 환경 (Docker, Kubernetes)
E) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 5
메뉴 이미지는 어떻게 관리하나요?

A) 외부 URL 링크만 저장 (이미지는 외부 호스팅)
B) 서버에 직접 업로드 및 저장
C) 클라우드 스토리지 (S3, Cloud Storage 등)
D) 이미지 없이 텍스트만 사용
E) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 6
테이블 수는 매장당 몇 개 정도를 예상하나요?

A) 10개 이하
B) 11~30개
C) 31~50개
D) 51개 이상
E) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 7
동시 접속 사용자 수는 얼마나 예상하나요?

A) 50명 이하
B) 51~200명
C) 201~500명
D) 501명 이상
E) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 8
관리자 계정은 매장당 몇 개가 필요한가요?

A) 1개 (단일 관리자)
B) 2~5개 (매니저, 직원 등)
C) 6개 이상 (다수의 직원)
D) 역할별 권한 구분 필요 (관리자, 직원, 매니저 등)
E) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 9
메뉴 카테고리는 계층 구조가 필요한가요?

A) 단일 레벨 (예: 음료, 식사, 디저트)
B) 2단계 계층 (예: 음료 > 커피, 음료 > 주스)
C) 3단계 이상 계층
D) 계층 없이 태그 방식
E) Other (please describe after [Answer]: tag below)

[Answer]: B 음료> 커피, 주스, 식사>돼지국밥, 제육 

---

## Question 10
주문 상태 변경은 누가 수행하나요?

A) 관리자만 수동으로 변경
B) 시스템이 자동으로 변경 (타이머 기반)
C) 주방 직원이 별도 인터페이스에서 변경
D) 관리자와 시스템 모두 가능
E) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 11
테이블 태블릿의 자동 로그인 정보는 어디에 저장되나요?

A) 브라우저 LocalStorage
B) 브라우저 Cookie
C) 브라우저 SessionStorage
D) IndexedDB
E) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 12
실시간 주문 업데이트를 위한 Server-Sent Events(SSE) 외에 다른 방식도 고려하나요?

A) SSE만 사용
B) WebSocket도 고려
C) Polling 방식도 고려
D) Long Polling 방식도 고려
E) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 13
매장 식별자는 어떤 형식인가요?

A) 숫자 ID (예: 12345)
B) 문자열 코드 (예: STORE001)
C) UUID
D) 매장명 기반 슬러그 (예: my-restaurant)
E) Other (please describe after [Answer]: tag below)

[Answer]: C

---

## Question 14
주문 번호는 어떤 형식으로 생성하나요?

A) 순차적 숫자 (1, 2, 3...)
B) 날짜 + 순번 (20260311-001)
C) UUID
D) 랜덤 문자열 (ABC123)
E) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 15
API 인증 방식은 무엇인가요?

A) JWT 토큰만 사용
B) Session 기반 인증
C) API Key 방식
D) JWT + Refresh Token
E) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 16
에러 처리 및 로깅은 어떻게 하나요?

A) 콘솔 로그만 사용
B) 파일 기반 로깅
C) 클라우드 로깅 서비스 (CloudWatch, Stackdriver 등)
D) 로깅 라이브러리 사용 (Winston, Bunyan 등)
E) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 17
테스트 코드 작성이 필요한가요?

A) 필요 없음
B) 단위 테스트만 필요
C) 단위 + 통합 테스트 필요
D) 단위 + 통합 + E2E 테스트 필요
E) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 18
다중 매장 지원이 필요한가요?

A) 단일 매장만 지원
B) 다중 매장 지원 (각 매장 독립적 데이터)
C) 다중 매장 + 본사 통합 관리
D) 프랜차이즈 구조 (본사 + 가맹점)
E) Other (please describe after [Answer]: tag below)

[Answer]: A

---

## Question 19
장바구니 데이터 동기화가 필요한가요?

A) 로컬 저장만 (서버 동기화 없음)
B) 주문 시에만 서버 전송
C) 실시간 서버 동기화 (장바구니 변경 시마다)
D) 주기적 서버 동기화 (예: 30초마다)
E) Other (please describe after [Answer]: tag below)

[Answer]: B

---

## Question 20
메뉴 품절 처리 기능이 필요한가요?

A) 필요 없음
B) 관리자가 수동으로 품절 설정
C) 재고 기반 자동 품절 처리
D) 시간대별 품절 설정 (예: 아침 메뉴)
E) Other (please describe after [Answer]: tag below)

[Answer]: B

---

**모든 질문에 답변하신 후, "완료했습니다" 또는 "done"이라고 알려주세요.**
