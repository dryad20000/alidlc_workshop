# Backend Unit - NFR Requirements

## Overview

Backend Unit의 비기능 요구사항(Non-Functional Requirements)을 정의합니다. 확장성, 성능, 가용성, 보안, 신뢰성, 유지보수성 측면의 요구사항을 포함합니다.

---

## 1. Scalability Requirements (확장성)

### 1.1 동시 요청 처리 능력

**Requirement**: 피크 시간대 높은 TPS 처리

**Details**:
- 일반 시간대: 50 TPS 이하
- 피크 시간대 (점심/저녁): 100+ TPS
- 동시 접속 테이블: 최대 50개
- 테이블당 평균 요청: 2-3 req/min

**Implementation**:
- Tomcat Thread Pool 설정: 최소 10, 최대 200
- 비동기 처리 고려 (주문 상태 변경)

---

### 1.2 데이터베이스 확장성

**Requirement**: Read Replica를 통한 읽기 부하 분산

**Details**:
- Primary DB: 쓰기 작업 (주문 생성, 메뉴 수정)
- Read Replica: 읽기 작업 (메뉴 조회, 주문 조회)
- 읽기:쓰기 비율 = 80:20

**Implementation**:
- Spring Data JPA @Transactional(readOnly = true) 활용
- 읽기 전용 트랜잭션은 Replica로 라우팅
- 향후 확장 시 Read Replica 추가 가능

---

### 1.3 Connection Pool

**Requirement**: HikariCP 기본 설정 사용

**Details**:
- HikariCP 기본값 사용 (자동 최적화)
- Maximum Pool Size: 10 (기본값)
- Minimum Idle: 10 (기본값)
- Connection Timeout: 30초

---

## 2. Performance Requirements (성능)

### 2.1 API 응답 시간

**Requirement**: 평균 100ms 이내

**Details**:
- 메뉴 조회 API: 50ms 이내
- 주문 생성 API: 100ms 이내
- 주문 조회 API: 80ms 이내
- 관리자 모니터링 API: 150ms 이내

**Measurement**:
- Spring Boot Actuator metrics 활용
- 응답 시간 로깅

---

### 2.2 데이터베이스 쿼리 최적화

**Requirement**: N+1 문제 해결 (조합 방식)

**Details**:
- Fetch Join: 1:N 관계 조회 시 사용
- Entity Graph: 복잡한 관계 조회 시 사용
- Batch Size: @BatchSize(size = 10) 설정

**Implementation**:
- Order + OrderItem 조회: Fetch Join
- Menu + Category 조회: Entity Graph
- 대량 데이터 조회: Batch Size

---

### 2.3 캐싱 전략

**Requirement**: 메뉴 + 카테고리 데이터 캐싱

**Details**:
- 캐싱 대상: 메뉴 목록, 카테고리 목록
- 캐싱 제외: 주문 데이터, 실시간 데이터
- TTL: 5분
- Eviction: 메뉴/카테고리 수정 시 즉시 삭제

**Implementation**:
- Ehcache (로컬 캐시)
- Spring Cache Abstraction
- @Cacheable, @CacheEvict 어노테이션

---

### 2.4 캐싱 구현 방식

**Requirement**: Ehcache (로컬 캐시)

**Details**:
- 단일 서버 환경에 적합
- 메모리 기반 캐시
- 설정 간단, 의존성 최소

**Configuration**:
```xml
<cache name="menus"
       maxEntriesLocalHeap="1000"
       timeToLiveSeconds="300"
       memoryStoreEvictionPolicy="LRU"/>
```

---

## 3. Availability Requirements (가용성)

### 3.1 서비스 가용성 목표

**Requirement**: 99.99% (연간 약 52.56분 다운타임)

**Details**:
- 계획된 유지보수: 월 1회, 새벽 시간대
- 비계획 다운타임: 최소화
- 장애 복구 시간: 5분 이내

**Monitoring**:
- Health Check 엔드포인트
- 데이터베이스 연결 상태 확인
- 디스크 공간 모니터링

---

### 3.2 Health Check

**Requirement**: Spring Boot Actuator 사용

**Details**:
- Endpoint: /actuator/health
- 확인 항목: DB 연결, 디스크 공간, 메모리
- 응답 형식: {"status": "UP"}

**Configuration**:
```yaml
management:
  endpoints:
    web:
      exposure:
        include: health, info
  health:
    db:
      enabled: true
```

---

### 3.3 장애 복구

**Requirement**: Circuit Breaker 패턴 사용

**Details**:
- 데이터베이스 연결 실패 시 Circuit Open
- Fallback: 캐시된 데이터 반환 또는 에러 응답
- Circuit Half-Open: 일정 시간 후 재시도

**Implementation**:
- Resilience4j Circuit Breaker
- Timeout: 5초
- Failure Rate Threshold: 50%
- Wait Duration in Open State: 60초

---

## 4. Security Requirements (보안)

### 4.1 JWT 토큰 보안

**Requirement**: RS256 (RSA with SHA-256) 알고리즘

**Details**:
- 비대칭 키 암호화 (공개키/개인키)
- 토큰 위조 방지
- 키 관리: 파일 시스템 또는 환경 변수

**Token Structure**:
- Access Token: 8시간 유효
- Refresh Token: 16시간 유효
- Payload: adminId, storeId, username, role

---

### 4.2 비밀번호 해싱

**Requirement**: BCrypt (기본 strength 10)

**Details**:
- Spring Security BCryptPasswordEncoder 사용
- Salt 자동 생성
- 해싱 시간: 약 100ms

**Implementation**:
```java
BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
String hashedPassword = encoder.encode(rawPassword);
```

---

### 4.3 SQL Injection 방어

**Requirement**: JPA + Prepared Statement

**Details**:
- JPA Query Methods 우선 사용
- Native Query 사용 시 Prepared Statement 필수
- 입력 검증: @Valid, @NotNull, @Size

**Example**:
```java
@Query("SELECT m FROM Menu m WHERE m.menuName = :name")
Menu findByMenuName(@Param("name") String name);
```

---

### 4.4 CORS 설정

**Requirement**: 특정 Origin만 허용 (프로덕션 환경)

**Details**:
- Allowed Origins: http://localhost:8080 (개발), https://yourdomain.com (프로덕션)
- Allowed Methods: GET, POST, PUT, DELETE
- Allowed Headers: Authorization, Content-Type
- Credentials: true

**Configuration**:
```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("https://yourdomain.com")
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowCredentials(true);
    }
}
```

---

### 4.5 API Rate Limiting

**Requirement**: 불필요 (소규모 서비스)

**Details**:
- 동시 접속자 50명 이하로 Rate Limiting 불필요
- 향후 확장 시 고려 (Bucket4j 라이브러리)

---

## 5. Tech Stack Selection (기술 스택)

### 5.1 Spring Boot 버전

**Selection**: Spring Boot 3.2.x (최신 안정 버전)

**Rationale**:
- 최신 기능 및 보안 패치
- Java 17+ 지원
- Spring Framework 6.x 기반
- 성능 개선 및 최적화

---

### 5.2 데이터베이스

**Selection**: MySQL (범용성, 호환성)

**Rationale**:
- 범용적으로 사용되는 RDBMS
- 풍부한 커뮤니티 및 문서
- 로컬 서버 환경에 적합
- 설치 및 관리 용이

**Version**: MySQL 8.0+

---

### 5.3 추가 라이브러리

**Selection**: Lombok + MapStruct

**Details**:
- **Lombok**: 보일러플레이트 코드 제거 (@Getter, @Setter, @Builder)
- **MapStruct**: DTO ↔ Entity 매핑 자동화

**Dependencies**:
```xml
<dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
</dependency>
<dependency>
    <groupId>org.mapstruct</groupId>
    <artifactId>mapstruct</artifactId>
    <version>1.5.5.Final</version>
</dependency>
```

---

### 5.4 API 문서화

**Selection**: Spring REST Docs

**Rationale**:
- 테스트 기반 문서 생성 (정확성 보장)
- AsciiDoc 또는 Markdown 출력
- 프로덕션 코드에 어노테이션 불필요

**Output**: HTML 문서 (build/docs/index.html)

---

## 6. Reliability Requirements (신뢰성)

### 6.1 에러 처리

**Requirement**: 커스텀 ErrorController

**Details**:
- 전역 에러 처리
- 표준화된 에러 응답 형식
- HTTP 상태 코드 매핑

**Error Response Format**:
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "ERROR_CODE",
    "message": "에러 메시지",
    "details": "상세 정보"
  }
}
```

---

### 6.2 로깅 전략

**Requirement**: 환경별 다른 레벨 (dev: DEBUG, prod: INFO)

**Details**:
- 개발 환경: DEBUG 레벨 (상세 로깅)
- 프로덕션 환경: INFO 레벨 (일반 정보)
- 에러 발생 시: ERROR 레벨 (스택 트레이스 포함)

**Configuration**:
```yaml
logging:
  level:
    root: INFO
    com.yourpackage: DEBUG  # 개발 환경
```

---

### 6.3 로그 저장 방식

**Requirement**: 파일 로그만 (Logback)

**Details**:
- 로그 파일 경로: /logs/application-{date}.log
- 로그 롤링: 일별 (Daily)
- 로그 보관 기간: 30일
- 최대 파일 크기: 10MB

**Configuration**:
```xml
<appender name="FILE" class="ch.qos.logback.core.rolling.RollingFileAppender">
    <file>logs/application.log</file>
    <rollingPolicy class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
        <fileNamePattern>logs/application-%d{yyyy-MM-dd}.log</fileNamePattern>
        <maxHistory>30</maxHistory>
    </rollingPolicy>
</appender>
```

---

### 6.4 트랜잭션 관리

**Requirement**: REQUIRED (기본값)

**Details**:
- 기존 트랜잭션이 있으면 참여
- 없으면 새로 생성
- 대부분의 비즈니스 로직에 적합

**Usage**:
```java
@Transactional
public void createOrder(OrderRequest request) {
    // 트랜잭션 내에서 실행
}
```

---

## 7. Maintainability Requirements (유지보수성)

### 7.1 코드 구조

**Requirement**: Layered Architecture (Controller → Service → Repository)

**Details**:
- **Controller Layer**: REST API 엔드포인트, 요청/응답 처리
- **Service Layer**: 비즈니스 로직, 트랜잭션 관리
- **Repository Layer**: 데이터 접근, JPA 쿼리
- **Domain Layer**: 엔티티, VO

**Package Structure**:
```
com.yourpackage
├── controller
├── service
├── repository
├── domain
├── dto
├── config
└── exception
```

---

### 7.2 DTO 사용

**Requirement**: Entity를 직접 반환 (DTO 없음)

**Rationale**:
- 소규모 프로젝트로 DTO 오버헤드 불필요
- Entity를 직접 반환하여 개발 속도 향상
- @JsonIgnore로 민감 정보 제외

**Note**: 향후 확장 시 DTO 도입 고려

---

### 7.3 테스트 전략

**Requirement**: 단위 테스트만 (JUnit 5)

**Details**:
- Service Layer 단위 테스트
- Repository Layer 단위 테스트
- Mockito를 사용한 Mock 객체 생성

**Test Coverage**: 70% 이상

---

### 7.4 코드 품질 도구

**Requirement**: 도구 없음 (코드 리뷰만)

**Rationale**:
- 소규모 팀으로 코드 리뷰로 충분
- 도구 설정 및 유지보수 오버헤드 회피

**Code Review Checklist**:
- 코딩 컨벤션 준수
- 비즈니스 로직 정확성
- 에러 처리 적절성
- 테스트 코드 작성 여부

---

## NFR Requirements Summary

### Scalability
- 피크 시간대 100+ TPS 처리
- Read Replica를 통한 읽기 부하 분산
- HikariCP 기본 설정 사용

### Performance
- API 응답 시간 평균 100ms 이내
- N+1 문제 해결 (Fetch Join, Entity Graph, Batch Size)
- 메뉴 + 카테고리 데이터 캐싱 (Ehcache)

### Availability
- 99.99% 가용성 목표
- Spring Boot Actuator Health Check
- Circuit Breaker 패턴 (Resilience4j)

### Security
- JWT RS256 알고리즘
- BCrypt 비밀번호 해싱
- JPA + Prepared Statement (SQL Injection 방어)
- 특정 Origin만 CORS 허용

### Tech Stack
- Spring Boot 3.2.x
- MySQL 8.0+
- Lombok + MapStruct
- Spring REST Docs

### Reliability
- 커스텀 ErrorController
- 환경별 로깅 레벨 (dev: DEBUG, prod: INFO)
- 파일 로그 (Logback, 30일 보관)
- REQUIRED 트랜잭션 전파

### Maintainability
- Layered Architecture
- Entity 직접 반환 (DTO 없음)
- 단위 테스트 (JUnit 5)
- 코드 리뷰 기반 품질 관리

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
