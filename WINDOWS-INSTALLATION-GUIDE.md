# Windows 설치 가이드

## 현재 상태
- ❌ Java (JDK) - 미설치
- ❌ Maven - 미설치
- ❌ MySQL - 미설치
- ❌ Node.js - 미설치

---

## 1. Java Development Kit (JDK) 설치

### 다운로드 및 설치

1. **Eclipse Temurin (추천)** 다운로드
   - URL: https://adoptium.net/
   - 버전: JDK 17 (LTS) 선택
   - OS: Windows x64 선택
   - 파일: `OpenJDK17U-jdk_x64_windows_hotspot_17.x.x.msi` 다운로드

2. **설치 실행**
   - 다운로드한 `.msi` 파일 실행
   - "Set JAVA_HOME variable" 옵션 체크 ✅
   - "Add to PATH" 옵션 체크 ✅
   - 설치 완료

3. **설치 확인**
   ```powershell
   # 새 PowerShell 창 열기
   java -version
   # 출력: openjdk version "17.0.x"
   
   echo $env:JAVA_HOME
   # 출력: C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot
   ```

### 수동 환경 변수 설정 (필요 시)

1. **시스템 환경 변수 열기**
   - Windows 검색 → "환경 변수" 입력
   - "시스템 환경 변수 편집" 클릭

2. **JAVA_HOME 설정**
   - "환경 변수" 버튼 클릭
   - "시스템 변수" → "새로 만들기"
   - 변수 이름: `JAVA_HOME`
   - 변수 값: `C:\Program Files\Eclipse Adoptium\jdk-17.x.x-hotspot`

3. **PATH 추가**
   - "시스템 변수" → "Path" 선택 → "편집"
   - "새로 만들기" → `%JAVA_HOME%\bin` 추가

---

## 2. Apache Maven 설치

### 다운로드 및 설치

1. **Maven 다운로드**
   - URL: https://maven.apache.org/download.cgi
   - 파일: `apache-maven-3.9.x-bin.zip` 다운로드

2. **압축 해제**
   - 다운로드한 zip 파일을 `C:\Program Files\Apache\` 에 압축 해제
   - 최종 경로: `C:\Program Files\Apache\apache-maven-3.9.x`

3. **환경 변수 설정**
   - "시스템 환경 변수 편집" 열기
   - "환경 변수" 버튼 클릭

4. **MAVEN_HOME 설정**
   - "시스템 변수" → "새로 만들기"
   - 변수 이름: `MAVEN_HOME`
   - 변수 값: `C:\Program Files\Apache\apache-maven-3.9.x`

5. **PATH 추가**
   - "시스템 변수" → "Path" 선택 → "편집"
   - "새로 만들기" → `%MAVEN_HOME%\bin` 추가

6. **설치 확인**
   ```powershell
   # 새 PowerShell 창 열기
   mvn -version
   # 출력: Apache Maven 3.9.x
   ```

---

## 3. MySQL 설치

### 다운로드 및 설치

1. **MySQL Installer 다운로드**
   - URL: https://dev.mysql.com/downloads/installer/
   - 파일: `mysql-installer-community-8.0.x.msi` 다운로드
   - "No thanks, just start my download" 클릭

2. **설치 실행**
   - 다운로드한 `.msi` 파일 실행
   - Setup Type: "Developer Default" 선택
   - "Execute" 클릭하여 필요한 구성 요소 설치

3. **MySQL Server 구성**
   - Type and Networking:
     - Config Type: "Development Computer"
     - Port: 3306 (기본값)
     - "Open Windows Firewall ports" 체크 ✅
   
   - Authentication Method:
     - "Use Strong Password Encryption" 선택 (권장)
   
   - Accounts and Roles:
     - Root Password: 설정 (예: `root123`)
     - 비밀번호 기억하기! 📝
   
   - Windows Service:
     - "Configure MySQL Server as a Windows Service" 체크 ✅
     - Service Name: MySQL80
     - "Start the MySQL Server at System Startup" 체크 ✅

4. **설치 완료**
   - "Execute" 클릭하여 구성 적용
   - "Finish" 클릭

5. **설치 확인**
   ```powershell
   # 새 PowerShell 창 열기
   mysql --version
   # 출력: mysql Ver 8.0.x
   
   # MySQL 서비스 상태 확인
   Get-Service MySQL80
   # 출력: Status: Running
   ```

### MySQL 데이터베이스 설정

```powershell
# MySQL 접속
mysql -u root -p
# 비밀번호 입력: root123 (설정한 비밀번호)
```

```sql
-- 데이터베이스 생성
CREATE DATABASE tableorder CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 사용자 생성
CREATE USER 'tableorder'@'localhost' IDENTIFIED BY 'tableorder123';

-- 권한 부여
GRANT ALL PRIVILEGES ON tableorder.* TO 'tableorder'@'localhost';
FLUSH PRIVILEGES;

-- 확인
SHOW DATABASES;
SELECT user, host FROM mysql.user WHERE user = 'tableorder';

-- 종료
EXIT;
```

---

## 4. Node.js 설치 (선택 사항)

### 다운로드 및 설치

1. **Node.js 다운로드**
   - URL: https://nodejs.org/
   - 버전: LTS (Long Term Support) 선택
   - 파일: `node-v20.x.x-x64.msi` 다운로드

2. **설치 실행**
   - 다운로드한 `.msi` 파일 실행
   - 모든 기본 옵션으로 설치
   - "Automatically install necessary tools" 체크 ✅

3. **설치 확인**
   ```powershell
   # 새 PowerShell 창 열기
   node --version
   # 출력: v20.x.x
   
   npm --version
   # 출력: 10.x.x
   ```

---

## 5. 설치 완료 확인

### 모든 도구 확인

```powershell
# 새 PowerShell 창 열기 (관리자 권한)

# Java 확인
java -version
javac -version

# Maven 확인
mvn -version

# MySQL 확인
mysql --version
Get-Service MySQL80

# Node.js 확인 (선택 사항)
node --version
npm --version
```

### 예상 출력

```
java -version
openjdk version "17.0.x" 2024-xx-xx
OpenJDK Runtime Environment Temurin-17.0.x+x (build 17.0.x+x)
OpenJDK 64-Bit Server VM Temurin-17.0.x+x (build 17.0.x+x, mixed mode, sharing)

mvn -version
Apache Maven 3.9.x
Maven home: C:\Program Files\Apache\apache-maven-3.9.x
Java version: 17.0.x, vendor: Eclipse Adoptium

mysql --version
mysql  Ver 8.0.x for Win64 on x86_64

node --version
v20.x.x
```

---

## 6. 프로젝트 디렉토리 준비

```powershell
# C:\localDev 디렉토리 생성
New-Item -ItemType Directory -Path "C:\localDev" -Force

# 현재 프로젝트를 C:\localDev로 복사 (선택 사항)
# 또는 현재 위치에서 계속 작업
```

---

## 7. 다음 단계

설치가 완료되면:

1. **PowerShell 재시작** (환경 변수 적용)
2. **MySQL 데이터베이스 설정** (위의 SQL 명령 실행)
3. **Backend 빌드 및 실행**
   ```powershell
   cd backend
   mvn clean install -DskipTests
   mvn spring-boot:run
   ```
4. **Frontend 실행** (새 PowerShell 창)
   ```powershell
   cd frontend
   npx http-server -p 3000
   ```

---

## 문제 해결

### Java 설치 후 명령어가 인식되지 않음

**해결**:
1. PowerShell 완전히 종료 후 재시작
2. 환경 변수 확인:
   ```powershell
   echo $env:JAVA_HOME
   echo $env:PATH
   ```
3. 시스템 재부팅

### Maven 설치 후 명령어가 인식되지 않음

**해결**:
1. PowerShell 재시작
2. MAVEN_HOME 환경 변수 확인
3. PATH에 `%MAVEN_HOME%\bin` 추가 확인

### MySQL 서비스가 시작되지 않음

**해결**:
```powershell
# 서비스 시작
Start-Service MySQL80

# 서비스 상태 확인
Get-Service MySQL80

# 수동 시작 (관리자 권한)
net start MySQL80
```

### 포트 충돌

**해결**:
```powershell
# 포트 8080 사용 중인 프로세스 확인
netstat -ano | findstr :8080

# 프로세스 종료 (PID 확인 후)
taskkill /PID <PID> /F
```

---

## 빠른 설치 체크리스트

- [ ] JDK 17 설치 및 JAVA_HOME 설정
- [ ] Maven 설치 및 MAVEN_HOME 설정
- [ ] MySQL 설치 및 서비스 시작
- [ ] Node.js 설치 (선택 사항)
- [ ] PowerShell 재시작
- [ ] 모든 명령어 확인 (`java`, `mvn`, `mysql`, `node`)
- [ ] MySQL 데이터베이스 및 사용자 생성
- [ ] C:\localDev 디렉토리 생성

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**대상**: Windows 사용자
