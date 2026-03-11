# Build Instructions

## 프로젝트 상태

**중요**: 이 프로젝트는 부분적으로 완료된 상태입니다.
- **Frontend Unit**: 60% 완료 (38 files)
- **Backend Unit**: 10% 완료 (12 files)

이 문서는 현재 생성된 코드를 빌드하고 실행하는 방법을 설명합니다.

---

## Prerequisites

### Backend Prerequisites
- **Java**: JDK 17 이상
- **Build Tool**: Maven 3.8+
- **Database**: MySQL 8.0+ 또는 PostgreSQL 13+
- **IDE**: IntelliJ IDEA, Eclipse, 또는 VS Code (선택 사항)

### Frontend Prerequisites
- **Web Server**: 정적 파일 서버 (예: Live Server, http-server, nginx)
- **Browser**: Chrome, Firefox, Safari, Edge 최신 버전
- **Node.js**: 16+ (개발 도구용, 선택 사항)

### System Requirements
- **OS**: Windows, macOS, Linux
- **Memory**: 최소 4GB RAM
- **Disk Space**: 최소 1GB 여유 공간

---

## Backend Build

### 1. Database 설정

#### MySQL 사용 시
```sql
-- 데이터베이스 생성
CREATE DATABASE tableorder CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 사용자 생성 및 권한 부여
CREATE USER 'tableorder'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON tableorder.* TO 'tableorder'@'localhost';
FLUSH PRIVILEGES;
```

#### PostgreSQL 사용 시
```sql
-- 데이터베이스 생성
CREATE DATABASE tableorder;

-- 사용자 생성 및 권한 부여
CREATE USER tableorder WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE tableorder TO tableorder;
```

### 2. 환경 설정

`backend/src/main/resources/application.yml` 파일에서 데이터베이스 연결 정보 수정:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/tableorder
    username: tableorder
    password: your_password  # 실제 비밀번호로 변경
```

### 3. 의존성 설치

```bash
cd backend
mvn clean install -DskipTests
```

**예상 출력**:
```
[INFO] BUILD SUCCESS
[INFO] Total time: XX.XXX s
```

### 4. 애플리케이션 실행

```bash
mvn spring-boot:run
```

**예상 출력**:
```
Started TableOrderApplication in X.XXX seconds
```

**확인 방법**:
- 브라우저에서 `http://localhost:8080/actuator/health` 접속
- 응답: `{"status":"UP"}`

### 5. 생성된 Backend 아티팩트

현재 생성된 파일:
- ✅ `pom.xml` - Maven 프로젝트 설정
- ✅ `application.yml` - Spring Boot 설정
- ✅ `ehcache.xml` - 캐시 설정
- ✅ `TableOrderApplication.java` - 메인 애플리케이션
- ✅ `Menu.java` - 샘플 Entity
- ✅ `MenuRepository.java` - 샘플 Repository
- ✅ `MenuService.java` - 샘플 Service (캐싱, Circuit Breaker 포함)
- ✅ `CustomerController.java` - 샘플 Controller
- ✅ `ApiResponse.java` - API 응답 래퍼
- ✅ `ErrorResponse.java` - 에러 응답 래퍼
- ✅ `WebConfig.java` - CORS 설정

**미완성 부분**:
- ❌ 나머지 7개 Entity (Store, Table, Category, Order, OrderItem, OrderStatusHistory, Admin)
- ❌ 나머지 7개 Repository
- ❌ 나머지 3개 Service (OrderService, TableService, AdminService)
- ❌ 나머지 1개 Controller (AdminController)
- ❌ 20+ DTOs
- ❌ Security 설정 (JWT, BCrypt)
- ❌ Exception Handling (GlobalExceptionHandler)
- ❌ Scheduler (OrderStatusScheduler)

---

## Frontend Build

### 1. 파일 구조 확인

```
frontend/
├── index.html              ✅ 고객용 페이지
├── admin.html              ✅ 관리자용 페이지
├── config.js               ✅ 환경 설정
├── css/
│   ├── common.css          ✅ 공통 스타일
│   ├── customer.css        ✅ 고객용 스타일
│   ├── admin.css           ✅ 관리자용 스타일
│   └── themes/
│       ├── variables.css   ✅ CSS 변수
│       └── dark.css        ✅ 다크 테마
├── js/
│   ├── shared/             ✅ 8개 공유 컴포넌트
│   ├── utils/              ✅ 8개 유틸리티
│   ├── customer/           ✅ 4개 고객 컴포넌트
│   └── admin/              ✅ 4개 관리자 컴포넌트
└── assets/
    └── images/             (이미지 파일 추가 필요)
```

### 2. 환경 설정

`frontend/config.js` 파일에서 Backend API URL 확인:

```javascript
const CONFIG = {
  API_BASE_URL: 'http://localhost:8080',  // Backend 주소
  // ...
};
```

### 3. 정적 파일 서버 실행

#### Option 1: Live Server (VS Code Extension)
1. VS Code에서 `frontend/index.html` 열기
2. 우클릭 → "Open with Live Server"

#### Option 2: http-server (Node.js)
```bash
cd frontend
npx http-server -p 3000
```

#### Option 3: Python SimpleHTTPServer
```bash
cd frontend
python -m http.server 3000
```

**접속 URL**:
- 고객용: `http://localhost:3000/index.html`
- 관리자용: `http://localhost:3000/admin.html`

### 4. 생성된 Frontend 아티팩트

현재 생성된 파일 (38개):
- ✅ 설정 파일 (3개)
- ✅ 공유 컴포넌트 (8개)
- ✅ UI 컴포넌트 (3개)
- ✅ 유틸리티 (8개)
- ✅ CSS 테마 시스템 (3개)
- ✅ HTML 페이지 (2개)
- ✅ Customer 컴포넌트 (4개)
- ✅ Admin 컴포넌트 (4개)
- ✅ CSS 스타일 (2개)

**미완성 부분**:
- ❌ 테스트 설정 (Jest, Playwright)
- ❌ Unit tests (14개 파일)
- ❌ E2E tests (9개 파일)
- ❌ 문서화 (3개 파일)
- ❌ package.json (개발 의존성)

---

## Troubleshooting

### Backend 빌드 실패

#### 1. 의존성 다운로드 실패
**증상**: Maven이 의존성을 다운로드하지 못함
**해결**:
```bash
# Maven 캐시 정리
mvn clean
rm -rf ~/.m2/repository

# 다시 빌드
mvn clean install -DskipTests
```

#### 2. 데이터베이스 연결 실패
**증상**: `Cannot create PoolableConnectionFactory`
**해결**:
1. 데이터베이스가 실행 중인지 확인
2. `application.yml`의 연결 정보 확인
3. 방화벽 설정 확인

#### 3. 포트 충돌
**증상**: `Port 8080 is already in use`
**해결**:
```bash
# 포트 사용 중인 프로세스 확인 (Windows)
netstat -ano | findstr :8080

# 포트 사용 중인 프로세스 확인 (Linux/Mac)
lsof -i :8080

# 또는 application.yml에서 포트 변경
server:
  port: 8081
```

### Frontend 실행 문제

#### 1. CORS 에러
**증상**: `Access to fetch at 'http://localhost:8080' has been blocked by CORS policy`
**해결**:
- Backend의 `WebConfig.java`에서 CORS 설정 확인
- Frontend URL이 허용 목록에 있는지 확인

#### 2. 모듈 로드 실패
**증상**: `Failed to load module script`
**해결**:
- HTML 파일에서 `<script type="module">` 확인
- 파일 경로가 올바른지 확인
- 웹 서버를 통해 접근하는지 확인 (file:// 프로토콜 사용 불가)

#### 3. CSS 스타일 미적용
**증상**: 스타일이 적용되지 않음
**해결**:
- 브라우저 개발자 도구에서 CSS 파일 로드 확인
- CSS 파일 경로 확인
- 브라우저 캐시 삭제 (Ctrl+Shift+R)

---

## 다음 단계

1. **Backend 완성**: 나머지 90% 코드 생성
   - 7개 Entity, 7개 Repository, 3개 Service, 1개 Controller
   - Security 설정, Exception Handling, Scheduler
   - DTOs 및 Mapper

2. **Frontend 완성**: 나머지 40% 코드 생성
   - 테스트 설정 및 테스트 코드
   - 문서화 및 배포 아티팩트

3. **통합 테스트**: Frontend와 Backend 연동 테스트

4. **배포 준비**: Operations 단계로 진행

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 부분 완료 (Frontend 60%, Backend 10%)
