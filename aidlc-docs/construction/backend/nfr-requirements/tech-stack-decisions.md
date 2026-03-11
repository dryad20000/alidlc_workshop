# Backend Unit - Tech Stack Decisions

## Overview

Backend Unit의 기술 스택 선정 근거 및 상세 설정을 문서화합니다.

---

## 1. Core Framework

### Spring Boot 3.2.x

**Selection Rationale**:
- 최신 안정 버전으로 최신 기능 및 보안 패치 제공
- Java 17+ 지원 (최신 언어 기능 활용)
- Spring Framework 6.x 기반 (성능 개선)
- 풍부한 생태계 및 커뮤니티 지원

**Key Features**:
- Auto-configuration
- Embedded Tomcat
- Spring Data JPA
- Spring Security
- Spring Boot Actuator

**Dependencies**:
```xml
<parent>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-parent</artifactId>
    <version>3.2.3</version>
</parent>

<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-actuator</artifactId>
    </dependency>
</dependencies>
```

---

## 2. Database

### MySQL 8.0+

**Selection Rationale**:
- 범용적으로 사용되는 RDBMS
- 풍부한 커뮤니티 및 문서
- 로컬 서버 환경에 적합
- 설치 및 관리 용이
- 성능 및 안정성 검증됨

**Key Features**:
- ACID 트랜잭션 지원
- InnoDB 스토리지 엔진
- 인덱스 최적화
- Replication 지원 (Read Replica)

**Configuration**:
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/tableorder?useSSL=false&serverTimezone=UTC&characterEncoding=UTF-8
    username: ${DB_USERNAME}
    driver-class-name: com.mysql.cj.jdbc.Driver
    hikari:
      maximum-pool-size: 10
      minimum-idle: 10
      connection-timeout: 30000
  jpa:
    hibernate:
      ddl-auto: validate
    properties:
      hibernate:
        dialect: org.hibernate.dialect.MySQL8Dialect
        format_sql: true
        show_sql: false
```

**Dependencies**:
```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-j</artifactId>
    <scope>runtime</scope>
</dependency>
```

---

## 3. ORM & Data Access

### Spring Data JPA + Hibernate

**Selection Rationale**:
- Spring Boot와 완벽한 통합
- 객체 지향적 데이터 접근
- 쿼리 메서드 자동 생성
- N+1 문제 해결 기능 (Fetch Join, Entity Graph)

**Key Features**:
- JPA Repository
- Query Methods
- @Query 어노테이션
- Pagination & Sorting
- Auditing (@CreatedDate, @LastModifiedDate)

**Configuration**:
```java
@Configuration
@EnableJpaAuditing
public class JpaConfig {
    // JPA Auditing 활성화
}
```

---

## 4. Security

### Spring Security + JWT

**Selection Rationale**:
- Spring Boot와 완벽한 통합
- 인증/인가 기능 제공
- JWT 토큰 기반 인증 지원
- BCrypt 비밀번호 해싱

**Key Features**:
- JWT 토큰 생성 및 검증
- RS256 알고리즘 (비대칭 키)
- BCrypt 비밀번호 해싱
- CORS 설정

**Dependencies**:
```xml
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-api</artifactId>
    <version>0.11.5</version>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-impl</artifactId>
    <version>0.11.5</version>
    <scope>runtime</scope>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-jackson</artifactId>
    <version>0.11.5</version>
    <scope>runtime</scope>
</dependency>
```

---

## 5. Caching

### Ehcache 3.x

**Selection Rationale**:
- 로컬 메모리 캐시 (단일 서버 환경에 적합)
- Spring Cache Abstraction과 통합
- 설정 간단, 의존성 최소
- TTL 및 Eviction 정책 지원

**Key Features**:
- 메모리 기반 캐시
- TTL (Time To Live) 설정
- LRU Eviction Policy
- @Cacheable, @CacheEvict 어노테이션

**Dependencies**:
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-cache</artifactId>
</dependency>
<dependency>
    <groupId>org.ehcache</groupId>
    <artifactId>ehcache</artifactId>
</dependency>
```

**Configuration**:
```xml
<!-- ehcache.xml -->
<config xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xmlns="http://www.ehcache.org/v3"
        xsi:schemaLocation="http://www.ehcache.org/v3 http://www.ehcache.org/schema/ehcache-core-3.0.xsd">
    
    <cache alias="menus">
        <expiry>
            <ttl unit="minutes">5</ttl>
        </expiry>
        <heap unit="entries">1000</heap>
    </cache>
    
    <cache alias="categories">
        <expiry>
            <ttl unit="minutes">5</ttl>
        </expiry>
        <heap unit="entries">100</heap>
    </cache>
</config>
```

---

## 6. Resilience

### Resilience4j

**Selection Rationale**:
- 경량 라이브러리 (Netflix Hystrix 대체)
- Circuit Breaker, Retry, Rate Limiter 지원
- Spring Boot와 통합 용이

**Key Features**:
- Circuit Breaker (장애 격리)
- Retry (재시도 정책)
- Timeout (타임아웃 설정)

**Dependencies**:
```xml
<dependency>
    <groupId>io.github.resilience4j</groupId>
    <artifactId>resilience4j-spring-boot3</artifactId>
    <version>2.1.0</version>
</dependency>
```

**Configuration**:
```yaml
resilience4j:
  circuitbreaker:
    instances:
      database:
        failure-rate-threshold: 50
        wait-duration-in-open-state: 60s
        sliding-window-size: 10
```

---

## 7. Utility Libraries

### Lombok

**Selection Rationale**:
- 보일러플레이트 코드 제거
- 코드 가독성 향상
- 개발 생산성 향상

**Key Features**:
- @Getter, @Setter
- @Builder
- @NoArgsConstructor, @AllArgsConstructor
- @Slf4j (로깅)

**Dependencies**:
```xml
<dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
    <optional>true</optional>
</dependency>
```

**Usage Example**:
```java
@Entity
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Menu {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long menuId;
    
    private String menuName;
    private Integer price;
}
```

---

### MapStruct

**Selection Rationale**:
- DTO ↔ Entity 매핑 자동화
- 컴파일 타임 코드 생성 (런타임 오버헤드 없음)
- 타입 안전성 보장

**Key Features**:
- @Mapper 어노테이션
- 자동 매핑
- 커스텀 매핑 메서드

**Dependencies**:
```xml
<dependency>
    <groupId>org.mapstruct</groupId>
    <artifactId>mapstruct</artifactId>
    <version>1.5.5.Final</version>
</dependency>
<dependency>
    <groupId>org.mapstruct</groupId>
    <artifactId>mapstruct-processor</artifactId>
    <version>1.5.5.Final</version>
    <scope>provided</scope>
</dependency>
```

**Usage Example**:
```java
@Mapper(componentModel = "spring")
public interface MenuMapper {
    MenuResponse toResponse(Menu menu);
    Menu toEntity(MenuRequest request);
}
```

---

## 8. API Documentation

### Spring REST Docs

**Selection Rationale**:
- 테스트 기반 문서 생성 (정확성 보장)
- 프로덕션 코드에 어노테이션 불필요
- AsciiDoc 또는 Markdown 출력

**Key Features**:
- MockMvc 테스트 기반
- Request/Response 자동 문서화
- HTML 문서 생성

**Dependencies**:
```xml
<dependency>
    <groupId>org.springframework.restdocs</groupId>
    <artifactId>spring-restdocs-mockmvc</artifactId>
    <scope>test</scope>
</dependency>
```

**Usage Example**:
```java
@Test
public void getMenus() throws Exception {
    mockMvc.perform(get("/api/customer/menus"))
        .andExpect(status().isOk())
        .andDo(document("get-menus",
            responseFields(
                fieldWithPath("success").description("성공 여부"),
                fieldWithPath("data").description("메뉴 목록")
            )
        ));
}
```

---

## 9. Logging

### Logback (Spring Boot 기본)

**Selection Rationale**:
- Spring Boot 기본 로깅 프레임워크
- 설정 간단
- 파일 롤링 지원

**Key Features**:
- 로그 레벨 설정 (DEBUG, INFO, WARN, ERROR)
- 파일 롤링 (일별, 크기별)
- 로그 패턴 커스터마이징

**Configuration**:
```xml
<!-- logback-spring.xml -->
<configuration>
    <appender name="FILE" class="ch.qos.logback.core.rolling.RollingFileAppender">
        <file>logs/application.log</file>
        <rollingPolicy class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
            <fileNamePattern>logs/application-%d{yyyy-MM-dd}.log</fileNamePattern>
            <maxHistory>30</maxHistory>
        </rollingPolicy>
        <encoder>
            <pattern>%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n</pattern>
        </encoder>
    </appender>
    
    <root level="INFO">
        <appender-ref ref="FILE"/>
    </root>
</configuration>
```

---

## 10. Testing

### JUnit 5 + Mockito

**Selection Rationale**:
- Spring Boot 기본 테스트 프레임워크
- 풍부한 어노테이션 및 기능
- Mockito를 통한 Mock 객체 생성

**Key Features**:
- @Test, @BeforeEach, @AfterEach
- @SpringBootTest (통합 테스트)
- @MockBean (Mock 객체)
- AssertJ (Assertion 라이브러리)

**Dependencies**:
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-test</artifactId>
    <scope>test</scope>
</dependency>
```

**Usage Example**:
```java
@SpringBootTest
class MenuServiceTest {
    @Autowired
    private MenuService menuService;
    
    @MockBean
    private MenuRepository menuRepository;
    
    @Test
    void testGetMenus() {
        // Given
        List<Menu> menus = Arrays.asList(new Menu());
        when(menuRepository.findAll()).thenReturn(menus);
        
        // When
        List<Menu> result = menuService.getMenus();
        
        // Then
        assertThat(result).hasSize(1);
    }
}
```

---

## 11. Build Tool

### Maven

**Selection Rationale**:
- Spring Boot 기본 빌드 도구
- 의존성 관리 용이
- 플러그인 생태계 풍부

**Key Features**:
- pom.xml 기반 설정
- 의존성 자동 다운로드
- 빌드 라이프사이클 관리

**pom.xml Structure**:
```xml
<project>
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.yourpackage</groupId>
    <artifactId>tableorder-backend</artifactId>
    <version>1.0.0</version>
    <packaging>jar</packaging>
    
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.3</version>
    </parent>
    
    <properties>
        <java.version>17</java.version>
    </properties>
    
    <dependencies>
        <!-- Dependencies here -->
    </dependencies>
    
    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>
```

---

## Tech Stack Summary

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| Framework | Spring Boot | 3.2.x | Core framework |
| Database | MySQL | 8.0+ | Relational database |
| ORM | Spring Data JPA | - | Data access |
| Security | Spring Security + JWT | - | Authentication & Authorization |
| Caching | Ehcache | 3.x | Local caching |
| Resilience | Resilience4j | 2.1.0 | Circuit breaker |
| Utility | Lombok | - | Boilerplate reduction |
| Mapping | MapStruct | 1.5.5 | DTO mapping |
| Documentation | Spring REST Docs | - | API documentation |
| Logging | Logback | - | Logging |
| Testing | JUnit 5 + Mockito | - | Unit testing |
| Build | Maven | - | Build tool |

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
