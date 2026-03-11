# 빠른 시작 가이드

## Docker Desktop이 실행되지 않는 경우

### 1. Docker Desktop 수동 시작

1. **시작 메뉴**에서 "Docker Desktop" 검색
2. **Docker Desktop** 실행
3. 하단 상태 표시줄에서 **"Docker Desktop is running"** 확인
4. Docker 아이콘이 **초록색**으로 변경될 때까지 대기 (1-2분)

### 2. Docker 상태 확인

PowerShell에서 실행:
```powershell
docker info
```

성공하면 Docker 정보가 표시됩니다.

---

## 전체 환경 시작

### 방법 1: 한 번에 실행

```powershell
docker-compose up -d --build
```

### 방법 2: 단계별 실행

```powershell
# 1. 이미지 빌드
docker-compose build

# 2. 컨테이너 시작
docker-compose up -d

# 3. 상태 확인
docker-compose ps
```

---

## 로그 확인

```powershell
# 모든 서비스 로그
docker-compose logs -f

# 특정 서비스 로그
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mysql
```

**Ctrl+C**로 로그 확인 종료

---

## 서비스 접속

### Frontend
- 고객용: http://localhost:3000/index.html
- 관리자용: http://localhost:3000/admin.html

### Backend API
- 메뉴 조회: http://localhost:8080/api/customer/menus
- Health Check: http://localhost:8080/actuator/health

### MySQL
```powershell
docker exec -it tableorder-mysql mysql -u tableorder -ptableorder123 tableorder
```

---

## 문제 해결

### Docker Desktop이 시작되지 않음

**증상**: `error during connect: ... cannot find the file specified`

**해결**:
1. Docker Desktop 완전히 종료
2. 작업 관리자에서 Docker 프로세스 확인 및 종료
3. Docker Desktop 재시작
4. 1-2분 대기

### 포트 충돌

**증상**: `Bind for 0.0.0.0:8080 failed: port is already allocated`

**해결**:
```powershell
# 포트 사용 중인 프로세스 확인
netstat -ano | findstr :8080

# 프로세스 종료
taskkill /PID <PID> /F
```

### 빌드 실패

**해결**:
```powershell
# 캐시 없이 재빌드
docker-compose build --no-cache

# 또는 전체 정리 후 재시작
docker-compose down -v
docker-compose up -d --build
```

---

## 환경 중지 및 정리

```powershell
# 컨테이너 중지
docker-compose stop

# 컨테이너 중지 및 삭제
docker-compose down

# 볼륨까지 삭제 (데이터베이스 데이터 삭제)
docker-compose down -v
```

---

## 수동 실행 단계 (Docker 없이)

Docker를 사용할 수 없는 경우:

1. **WINDOWS-INSTALLATION-GUIDE.md** 참고
2. Java, Maven, MySQL 설치
3. **LOCAL-SETUP-GUIDE.md** 참고하여 실행

---

## 다음 단계

1. ✅ Docker Desktop 시작
2. ✅ `docker-compose up -d --build` 실행
3. ✅ 브라우저에서 http://localhost:3000/index.html 접속
4. ✅ 메뉴 조회 → 장바구니 → 주문 테스트

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11
