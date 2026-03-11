# Docker 환경 구성 가이드

## 목차
1. [사전 요구사항](#사전-요구사항)
2. [Docker 설치](#docker-설치)
3. [프로젝트 실행](#프로젝트-실행)
4. [서비스 확인](#서비스-확인)
5. [문제 해결](#문제-해결)
6. [유용한 명령어](#유용한-명령어)

---

## 사전 요구사항

### Windows에 Docker Desktop 설치

1. **시스템 요구사항**
   - Windows 10 64-bit: Pro, Enterprise, Education (Build 19041 이상)
   - Windows 11 64-bit
   - WSL 2 활성화 필요

2. **Docker Desktop 다운로드**
   - URL: https://www.docker.com/products/docker-desktop/
   - "Download for Windows" 클릭
   - 파일: `Docker Desktop Installer.exe` 다운로드

3. **설치 실행**
   - 다운로드한 파일 실행
   - "Use WSL 2 instead of Hyper-V" 옵션 체크 ✅
   - 설치 완료 후 시스템 재부팅

4. **Docker Desktop 시작**
   - Docker Desktop 실행
   - 초기 설정 완료
   - 하단 상태 표시줄에 "Docker Desktop is running" 확인

5. **설치 확인**
   ```powershell
   docker --version
   # 출력: Docker version 24.x.x
   
   docker-compose --version
   # 출력: Docker Compose version v2.x.x
   ```

---

## 프로젝트 구조

```
project-root/
├── docker-compose.yml          # Docker Compose 설정
├── .dockerignore              # Docker 빌드 제외 파일
├── backend/
│   ├── Dockerfile             # Backend 이미지 빌드 파일
│   ├── pom.xml
│   └── src/
├── frontend/
│   ├── Dockerfile             # Frontend 이미지 빌드 파일
│   ├── nginx.conf             # Nginx 설정
│   └── (HTML, CSS, JS files)
└── DOCKER-SETUP-GUIDE.md      # 이 문서
```

---

## 프로젝트 실행

### 1. 프로젝트 디렉토리로 이동

```powershell
# 현재 프로젝트 디렉토리로 이동
cd C:\Kiro\workplace\alidlc_workshop-main\alidlc_workshop-main

# 또는 원하는 위치로 프로젝트 복사
# xcopy /E /I . C:\localDev\tableorder
# cd C:\localDev\tableorder
```

### 2. Docker Compose로 전체 환경 실행

```powershell
# 모든 서비스 빌드 및 시작 (최초 실행)
docker-compose up --build

# 백그라운드로 실행
docker-compose up -d --build
```

**예상 출력**:
```
[+] Building 120.5s (25/25) FINISHED
[+] Running 4/4
 ✔ Network tableorder-network    Created
 ✔ Container tableorder-mysql     Started
 ✔ Container tableorder-backend   Started
 ✔ Container tableorder-frontend  Started
```

### 3. 서비스 시작 대기

```powershell
# 로그 확인 (Ctrl+C로 종료)
docker-compose logs -f

# 특정 서비스 로그만 확인
docker-compose logs -f backend
```

**MySQL 초기화 완료 확인**:
```
tableorder-mysql     | [Server] /usr/sbin/mysqld: ready for connections
```

**Backend 시작 완료 확인**:
```
tableorder-backend   | Started TableOrderApplication in X.XXX seconds
```

---

## 서비스 확인

### 1. 컨테이너 상태 확인

```powershell
docker-compose ps
```

**예상 출력**:
```
NAME                   STATUS              PORTS
tableorder-mysql       Up (healthy)        0.0.0.0:3306->3306/tcp
tableorder-backend     Up (healthy)        0.0.0.0:8080->8080/tcp
tableorder-frontend    Up                  0.0.0.0:3000->80/tcp
```

### 2. Health Check

```powershell
# Backend health check
curl http://localhost:8080/actuator/health

# 예상 응답: {"status":"UP"}

# Frontend health check
curl http://localhost:3000/health

# 예상 응답: healthy
```

### 3. 브라우저에서 접속

**Frontend (고객용)**:
- http://localhost:3000/index.html

**Frontend (관리자용)**:
- http://localhost:3000/admin.html

**Backend API**:
- http://localhost:8080/api/customer/menus

### 4. 데이터베이스 확인

```powershell
# MySQL 컨테이너 접속
docker exec -it tableorder-mysql mysql -u tableorder -ptableorder123 tableorder

# 테이블 확인
SHOW TABLES;

# 메뉴 데이터 확인
SELECT * FROM menus LIMIT 5;

# 종료
EXIT;
```

---

## 서비스 관리

### 서비스 중지

```powershell
# 모든 서비스 중지 (컨테이너 유지)
docker-compose stop

# 모든 서비스 중지 및 컨테이너 삭제
docker-compose down

# 볼륨까지 삭제 (데이터베이스 데이터 삭제)
docker-compose down -v
```

### 서비스 재시작

```powershell
# 모든 서비스 재시작
docker-compose restart

# 특정 서비스만 재시작
docker-compose restart backend
```

### 서비스 재빌드

```powershell
# 코드 변경 후 재빌드
docker-compose up -d --build

# 특정 서비스만 재빌드
docker-compose up -d --build backend
```

---

## 개발 워크플로우

### 1. Backend 코드 수정 후

```powershell
# Backend만 재빌드 및 재시작
docker-compose up -d --build backend

# 로그 확인
docker-compose logs -f backend
```

### 2. Frontend 코드 수정 후

```powershell
# Frontend만 재빌드 및 재시작
docker-compose up -d --build frontend

# 브라우저 새로고침 (Ctrl+Shift+R)
```

### 3. 데이터베이스 초기화

```powershell
# MySQL 컨테이너 중지 및 삭제
docker-compose stop mysql
docker-compose rm -f mysql

# 볼륨 삭제 (데이터 삭제)
docker volume rm tableorder_mysql-data

# MySQL 재시작 (자동으로 schema.sql, data.sql 실행)
docker-compose up -d mysql

# 초기화 완료 대기
docker-compose logs -f mysql
```

---

## 문제 해결

### 1. 포트 충돌

**증상**: `Bind for 0.0.0.0:8080 failed: port is already allocated`

**해결**:
```powershell
# 포트 사용 중인 프로세스 확인
netstat -ano | findstr :8080

# 프로세스 종료
taskkill /PID <PID> /F

# 또는 docker-compose.yml에서 포트 변경
# ports:
#   - "8081:8080"  # 호스트:컨테이너
```

### 2. 빌드 실패

**증상**: `ERROR: failed to solve`

**해결**:
```powershell
# Docker 캐시 삭제 후 재빌드
docker-compose build --no-cache

# 또는 전체 정리 후 재시작
docker-compose down
docker system prune -a
docker-compose up --build
```

### 3. MySQL 연결 실패

**증상**: Backend 로그에 `Cannot create PoolableConnectionFactory`

**해결**:
```powershell
# MySQL 컨테이너 상태 확인
docker-compose ps mysql

# MySQL 로그 확인
docker-compose logs mysql

# MySQL health check 확인
docker inspect tableorder-mysql | grep -A 10 Health

# MySQL 재시작
docker-compose restart mysql
```

### 4. 컨테이너가 계속 재시작됨

**증상**: `Restarting (1) X seconds ago`

**해결**:
```powershell
# 로그 확인
docker-compose logs <service-name>

# 컨테이너 내부 접속하여 디버깅
docker exec -it tableorder-backend sh

# 또는 bash
docker exec -it tableorder-backend bash
```

### 5. 디스크 공간 부족

**해결**:
```powershell
# 사용하지 않는 이미지, 컨테이너, 볼륨 정리
docker system prune -a --volumes

# 확인 후 y 입력
```

---

## 유용한 명령어

### 컨테이너 관리

```powershell
# 실행 중인 컨테이너 목록
docker ps

# 모든 컨테이너 목록 (중지된 것 포함)
docker ps -a

# 컨테이너 로그 확인
docker logs tableorder-backend

# 실시간 로그 확인
docker logs -f tableorder-backend

# 컨테이너 내부 접속
docker exec -it tableorder-backend sh

# 컨테이너 리소스 사용량 확인
docker stats
```

### 이미지 관리

```powershell
# 이미지 목록
docker images

# 이미지 삭제
docker rmi <image-id>

# 사용하지 않는 이미지 정리
docker image prune -a
```

### 볼륨 관리

```powershell
# 볼륨 목록
docker volume ls

# 볼륨 상세 정보
docker volume inspect tableorder_mysql-data

# 볼륨 삭제
docker volume rm tableorder_mysql-data
```

### 네트워크 관리

```powershell
# 네트워크 목록
docker network ls

# 네트워크 상세 정보
docker network inspect tableorder-network
```

---

## 테스트 시나리오

### 1. API 테스트

```powershell
# 메뉴 조회
curl http://localhost:8080/api/customer/menus

# 자동 로그인
curl -X POST http://localhost:8080/api/customer/auto-login `
  -H "Content-Type: application/json" `
  -d '{\"tableNumber\":\"T01\",\"sessionId\":\"\"}'

# 주문 생성
curl -X POST http://localhost:8080/api/customer/orders `
  -H "Content-Type: application/json" `
  -H "X-Session-Id: test-session-token-001" `
  -d '{\"items\":[{\"menuId\":1,\"quantity\":2,\"unitPrice\":4500}]}'
```

### 2. Frontend 테스트

1. 브라우저에서 http://localhost:3000/index.html 접속
2. 개발자 도구 (F12) 열기
3. Network 탭에서 API 요청 확인
4. Console 탭에서 에러 확인

### 3. 데이터베이스 테스트

```powershell
# MySQL 접속
docker exec -it tableorder-mysql mysql -u tableorder -ptableorder123 tableorder

# 주문 데이터 확인
SELECT * FROM orders;
SELECT * FROM order_items;

# 세션 데이터 확인
SELECT * FROM table_sessions;
```

---

## 성능 최적화

### 1. 빌드 캐시 활용

```dockerfile
# Dockerfile에서 의존성 먼저 다운로드
COPY pom.xml .
RUN mvn dependency:go-offline

# 그 다음 소스 코드 복사
COPY src ./src
RUN mvn package
```

### 2. Multi-stage Build

Backend Dockerfile은 이미 multi-stage build를 사용하여:
- Build 단계: Maven으로 빌드
- Runtime 단계: JRE만 포함하여 이미지 크기 최소화

### 3. 리소스 제한

```yaml
# docker-compose.yml에 추가
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '1.0'
          memory: 1G
        reservations:
          cpus: '0.5'
          memory: 512M
```

---

## 프로덕션 배포 고려사항

### 1. 환경 변수 분리

```powershell
# .env 파일 생성
echo "MYSQL_ROOT_PASSWORD=secure_password" > .env
echo "MYSQL_PASSWORD=secure_password" >> .env

# docker-compose.yml에서 사용
# env_file:
#   - .env
```

### 2. 볼륨 백업

```powershell
# 데이터베이스 백업
docker exec tableorder-mysql mysqldump -u root -proot123 tableorder > backup.sql

# 복원
docker exec -i tableorder-mysql mysql -u root -proot123 tableorder < backup.sql
```

### 3. 로그 관리

```yaml
# docker-compose.yml에 추가
services:
  backend:
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"
```

---

## 빠른 시작 요약

```powershell
# 1. Docker Desktop 설치 및 실행

# 2. 프로젝트 디렉토리로 이동
cd C:\Kiro\workplace\alidlc_workshop-main\alidlc_workshop-main

# 3. 전체 환경 실행
docker-compose up -d --build

# 4. 로그 확인
docker-compose logs -f

# 5. 브라우저에서 접속
# http://localhost:3000/index.html

# 6. 종료
docker-compose down
```

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**대상**: 개발자, DevOps 엔지니어
