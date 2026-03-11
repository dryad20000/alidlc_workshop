# 로컬 테스트 환경 구성 가이드

## 목차
1. [사전 요구사항](#사전-요구사항)
2. [데이터베이스 설정](#데이터베이스-설정)
3. [Backend 설정 및 실행](#backend-설정-및-실행)
4. [Frontend 설정 및 실행](#frontend-설정-및-실행)
5. [테스트 시나리오](#테스트-시나리오)
6. [문제 해결](#문제-해결)

---

## 사전 요구사항

### 필수 소프트웨어

1. **Java Development Kit (JDK)**
   - 버전: JDK 17 이상
   - 다운로드: https://adoptium.net/
   - 설치 확인:
     ```bash
     java -version
     # 출력: openjdk version "17.0.x" 또는 그 이상
     ```

2. **Apache Maven**
   - 버전: 3.8 이상
   - 다운로드: https://maven.apache.org/download.cgi
   - 설치 확인:
     ```bash
     mvn -version
     # 출력: Apache Maven 3.8.x 또는 그 이상
     ```

3. **MySQL**
   - 버전: 8.0 이상
   - 다운로드: https://dev.mysql.com/downloads/mysql/
   - 설치 확인:
     ```bash
     mysql --version
     # 출력: mysql Ver 8.0.x
     ```

4. **Node.js** (선택 사항 - Frontend 개발 도구용)
   - 버전: 16 이상
   - 다운로드: https://nodejs.org/
   - 설치 확인:
     ```bash
     node --version
     # 출력: v16.x.x 또는 그 이상
     ```

5. **웹 브라우저**
   - Chrome, Firefox, Safari, Edge 최신 버전

---

## 데이터베이스 설정

### 1. MySQL 서버 시작

**Windows**:
```bash
# MySQL 서비스 시작
net start MySQL80
```

**macOS/Linux**:
```bash
# MySQL 서비스 시작
sudo systemctl start mysql
# 또는
sudo service mysql start
```

### 2. 데이터베이스 생성

MySQL에 접속:
```bash
mysql -u root -p
# 비밀번호 입력
```

데이터베이스 및 사용자 생성:
```sql
-- 데이터베이스 생성
CREATE DATABASE tableorder CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 사용자 생성 및 권한 부여
CREATE USER 'tableorder'@'localhost' IDENTIFIED BY 'tableorder123';
GRANT ALL PRIVILEGES ON tableorder.* TO 'tableorder'@'localhost';
FLUSH PRIVILEGES;

-- 확인
SHOW DATABASES;
SELECT user, host FROM mysql.user WHERE user = 'tableorder';

-- 종료
EXIT;
```

### 3. 연결 테스트

```bash
mysql -u tableorder -p tableorder
# 비밀번호: tableorder123

# 성공하면 MySQL 프롬프트가 표시됨
mysql> EXIT;
```

---

## Backend 설정 및 실행

### 1. 프로젝트 디렉토리로 이동

```bash
cd backend
```

### 2. 환경 설정 확인

`src/main/resources/application.yml` 파일 확인:
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/tableorder?useSSL=false&serverTimezone=UTC&characterEncoding=UTF-8
    username: tableorder
    password: tableorder123
```

**비밀번호가 다른 경우** 수정하거나 환경 변수 사용:
```bash
# Windows (PowerShell)
$env:DB_USERNAME="tableorder"
$env:DB_PASSWORD="your_password"

# macOS/Linux
export DB_USERNAME=tableorder
export DB_PASSWORD=your_password
```

### 3. 의존성 다운로드 및 빌드

```bash
# 의존성 다운로드 및 빌드 (테스트 제외)
mvn clean install -DskipTests
```

**예상 출력**:
```
[INFO] BUILD SUCCESS
[INFO] Total time: 30-60 seconds
```

### 4. 애플리케이션 실행

```bash
mvn spring-boot:run
```

**예상 출력**:
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::                (v3.2.x)

...
Started TableOrderApplication in X.XXX seconds
```

### 5. 서버 동작 확인

새 터미널을 열고:

```bash
# Health check
curl http://localhost:8080/actuator/health

# 예상 응답: {"status":"UP"}

# 메뉴 목록 조회 (샘플 데이터 확인)
curl http://localhost:8080/api/customer/menus

# 예상 응답: JSON 배열 (23개 메뉴)
```

**브라우저에서 확인**:
- http://localhost:8080/actuator/health

---

## Frontend 설정 및 실행

### 1. 프로젝트 디렉토리로 이동

새 터미널을 열고:
```bash
cd frontend
```

### 2. 환경 설정 확인

`config.js` 파일 확인:
```javascript
const CONFIG = {
  API_BASE_URL: 'http://localhost:8080',  // Backend 주소
  // ...
};
```

### 3. 정적 파일 서버 실행

#### Option 1: http-server (Node.js 필요)

```bash
# http-server 설치 (최초 1회)
npm install -g http-server

# 서버 실행
http-server -p 3000 -c-1

# -p 3000: 포트 3000 사용
# -c-1: 캐시 비활성화 (개발 시 권장)
```

#### Option 2: Python SimpleHTTPServer

```bash
# Python 3
python -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

#### Option 3: VS Code Live Server

1. VS Code에서 `frontend/index.html` 파일 열기
2. 우클릭 → "Open with Live Server"
3. 자동으로 브라우저가 열림

### 4. 브라우저에서 접속

**고객용 페이지**:
- http://localhost:3000/index.html

**관리자용 페이지**:
- http://localhost:3000/admin.html

---

## 테스트 시나리오

### 시나리오 1: 메뉴 조회 (Backend API)

```bash
# 모든 메뉴 조회
curl http://localhost:8080/api/customer/menus

# 특정 메뉴 조회
curl http://localhost:8080/api/customer/menus/1

# 메뉴 일괄 조회 (장바구니용)
curl -X POST http://localhost:8080/api/customer/menus/batch \
  -H "Content-Type: application/json" \
  -d '{"menuIds": [1, 2, 3]}'
```

### 시나리오 2: 자동 로그인

```bash
# 테이블 T01로 자동 로그인
curl -X POST http://localhost:8080/api/customer/auto-login \
  -H "Content-Type: application/json" \
  -d '{
    "tableNumber": "T01",
    "sessionId": ""
  }'

# 응답 예시:
# {
#   "success": true,
#   "data": {
#     "sessionId": "test-session-token-001",
#     "tableNumber": "T01"
#   }
# }
```

### 시나리오 3: 주문 생성

```bash
# 주문 생성 (세션 토큰 필요)
curl -X POST http://localhost:8080/api/customer/orders \
  -H "Content-Type: application/json" \
  -H "X-Session-Id: test-session-token-001" \
  -d '{
    "items": [
      {"menuId": 1, "quantity": 2, "unitPrice": 4500},
      {"menuId": 12, "quantity": 1, "unitPrice": 8000}
    ]
  }'

# 응답 예시:
# {
#   "success": true,
#   "data": {
#     "orderId": 1,
#     "orderNumber": "ORD-20260311-XXXX",
#     "status": "PENDING",
#     "totalAmount": 17000
#   }
# }
```

### 시나리오 4: 주문 내역 조회

```bash
# 주문 내역 조회
curl http://localhost:8080/api/customer/orders \
  -H "X-Session-Id: test-session-token-001"

# 주문 상세 조회
curl http://localhost:8080/api/customer/orders/1
```

### 시나리오 5: Frontend 통합 테스트

1. **브라우저에서 고객 페이지 접속**
   - http://localhost:3000/index.html

2. **개발자 도구 열기** (F12)
   - Console 탭: JavaScript 에러 확인
   - Network 탭: API 요청/응답 확인

3. **메뉴 조회 테스트**
   - 페이지 로드 시 메뉴 목록이 표시되는지 확인
   - Network 탭에서 `GET /api/customer/menus` 요청 확인

4. **장바구니 테스트**
   - 메뉴 카드에서 "장바구니 추가" 버튼 클릭
   - LocalStorage에 장바구니 데이터 저장 확인
   - Application 탭 → Local Storage → http://localhost:3000

5. **주문 생성 테스트**
   - 장바구니에서 "주문하기" 버튼 클릭
   - Network 탭에서 `POST /api/customer/orders` 요청 확인
   - 주문 완료 메시지 표시 확인

6. **주문 내역 테스트**
   - 주문 내역 페이지로 자동 리다이렉트 확인
   - 생성된 주문이 목록에 표시되는지 확인

---

## 문제 해결

### Backend 문제

#### 1. 포트 충돌 (Port 8080 already in use)

**증상**: `Port 8080 is already in use`

**해결**:
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :8080
kill -9 <PID>

# 또는 application.yml에서 포트 변경
server:
  port: 8081
```

#### 2. 데이터베이스 연결 실패

**증상**: `Cannot create PoolableConnectionFactory`

**해결**:
1. MySQL 서버가 실행 중인지 확인
   ```bash
   # Windows
   net start MySQL80
   
   # macOS/Linux
   sudo systemctl status mysql
   ```

2. 데이터베이스 및 사용자 존재 확인
   ```sql
   SHOW DATABASES;
   SELECT user, host FROM mysql.user WHERE user = 'tableorder';
   ```

3. 비밀번호 확인
   ```bash
   mysql -u tableorder -p tableorder
   ```

#### 3. Maven 빌드 실패

**증상**: `Failed to execute goal`

**해결**:
```bash
# Maven 캐시 정리
mvn clean

# 의존성 강제 업데이트
mvn clean install -U -DskipTests

# Maven 로컬 저장소 정리 (최후의 수단)
rm -rf ~/.m2/repository
mvn clean install -DskipTests
```

### Frontend 문제

#### 1. CORS 에러

**증상**: `Access to fetch at 'http://localhost:8080' has been blocked by CORS policy`

**해결**:
- Backend의 `WebConfig.java`에서 CORS 설정 확인
- Frontend URL이 허용 목록에 있는지 확인
- 이미 설정되어 있으므로 Backend 재시작

#### 2. 모듈 로드 실패

**증상**: `Failed to load module script`

**해결**:
- 웹 서버를 통해 접근하는지 확인 (file:// 프로토콜 사용 불가)
- http-server 또는 Live Server 사용
- HTML 파일에서 `<script type="module">` 확인

#### 3. API 요청 실패

**증상**: Network 탭에서 API 요청이 실패

**해결**:
1. Backend 서버가 실행 중인지 확인
   ```bash
   curl http://localhost:8080/actuator/health
   ```

2. `config.js`에서 API URL 확인
   ```javascript
   API_BASE_URL: 'http://localhost:8080'
   ```

3. 브라우저 Console에서 에러 메시지 확인

#### 4. 페이지가 비어있음

**증상**: 페이지가 로드되지만 내용이 없음

**해결**:
1. Console 탭에서 JavaScript 에러 확인
2. Network 탭에서 리소스 로드 확인
3. 파일 경로 확인 (대소문자 구분)

### 데이터베이스 문제

#### 1. 테이블이 생성되지 않음

**증상**: `Table 'tableorder.menus' doesn't exist`

**해결**:
1. `application.yml` 확인
   ```yaml
   jpa:
     hibernate:
       ddl-auto: update  # validate가 아닌 update
   sql:
     init:
       mode: always
   ```

2. Backend 재시작

3. 수동으로 테이블 생성
   ```bash
   mysql -u tableorder -p tableorder < backend/src/main/resources/schema.sql
   ```

#### 2. 샘플 데이터가 없음

**증상**: 메뉴 조회 시 빈 배열 반환

**해결**:
```bash
# 샘플 데이터 수동 삽입
mysql -u tableorder -p tableorder < backend/src/main/resources/data.sql
```

---

## 개발 팁

### 1. 로그 확인

**Backend 로그**:
```bash
# 실시간 로그 확인
tail -f backend/logs/application.log

# 에러 로그만 확인
tail -f backend/logs/application.log | grep ERROR
```

**Frontend 로그**:
- 브라우저 개발자 도구 → Console 탭

### 2. 데이터베이스 확인

```bash
mysql -u tableorder -p tableorder

# 테이블 목록
SHOW TABLES;

# 메뉴 데이터 확인
SELECT * FROM menus LIMIT 5;

# 주문 데이터 확인
SELECT * FROM orders;

# 주문 아이템 확인
SELECT o.order_number, oi.menu_name, oi.quantity, oi.subtotal
FROM orders o
JOIN order_items oi ON o.order_id = oi.order_id;
```

### 3. 캐시 정리

**브라우저 캐시**:
- Chrome: Ctrl+Shift+R (Windows) / Cmd+Shift+R (Mac)
- 개발자 도구 → Network 탭 → "Disable cache" 체크

**Backend 캐시**:
- Backend 재시작

---

## 다음 단계

1. **기본 플로우 테스트**
   - 메뉴 조회 → 장바구니 → 주문 생성 → 주문 내역

2. **관리자 기능 구현**
   - 관리자 로그인
   - 주문 모니터링
   - 주문 상태 변경

3. **추가 기능 구현**
   - 주문 상태 자동 변경
   - 실시간 업데이트 (Polling)
   - 통계/리포트

---

## 참고 문서

- **빌드 가이드**: `aidlc-docs/construction/build-and-test/build-instructions.md`
- **통합 테스트**: `aidlc-docs/construction/build-and-test/integration-test-instructions.md`
- **API 명세**: `aidlc-docs/construction/backend/functional-design/api-specifications.md`
- **Backend 완성 요약**: `aidlc-docs/construction/backend/code/essential-features-summary.md`

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**대상**: 개발자, QA 엔지니어
