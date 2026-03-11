# Table Order Backend

Spring Boot 기반의 테이블 오더 서비스 Backend API

## Technology Stack

- Java 17
- Spring Boot 3.2.3
- Spring Data JPA
- Spring Security + JWT
- MySQL 8.0+
- Ehcache
- Resilience4j
- Lombok
- MapStruct
- Maven

## Project Structure

```
backend/
├── src/main/java/com/tableorder/
│   ├── TableOrderApplication.java      # Main application
│   ├── domain/                         # JPA Entities
│   │   └── Menu.java                   # ✅ Sample entity
│   ├── repository/                     # Data access layer
│   │   └── MenuRepository.java         # ✅ Sample repository
│   ├── service/                        # Business logic layer
│   │   └── MenuService.java            # ✅ Sample service
│   ├── controller/                     # REST API endpoints
│   │   └── CustomerController.java     # ✅ Sample controller
│   ├── config/                         # Configuration classes
│   │   └── WebConfig.java              # ✅ CORS configuration
│   └── util/                           # Utility classes
│       ├── ApiResponse.java            # ✅ Response wrapper
│       └── ErrorResponse.java          # ✅ Error response
└── src/main/resources/
    ├── application.yml                 # ✅ Main configuration
    └── ehcache.xml                     # ✅ Cache configuration
```

## Prerequisites

- JDK 17 or higher
- Maven 3.8+
- MySQL 8.0+

## Database Setup

1. Create database:
```sql
CREATE DATABASE tableorder CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Create tables (refer to domain-entities.md for schema)

3. Update database credentials in `application.yml` or set environment variables:
```bash
export DB_USERNAME=your_username
export DB_PASSWORD=your_password
```

## Build & Run

### Build
```bash
mvn clean install
```

### Run
```bash
mvn spring-boot:run
```

Or run with specific profile:
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

### Package
```bash
mvn clean package
java -jar target/tableorder-backend-1.0.0.jar
```

## API Endpoints

### Customer APIs
- `GET /api/customer/menus?storeId={storeId}` - Get all menus
- `GET /api/customer/menus/{categoryId}?storeId={storeId}` - Get menus by category

### Admin APIs
(To be implemented following the same pattern)

## Configuration

### Application Properties
- `application.yml` - Main configuration
- `application-dev.yml` - Development profile (to be created)
- `application-prod.yml` - Production profile (to be created)

### Environment Variables
- `DB_USERNAME` - Database username
- `DB_PASSWORD` - Database password
- `JWT_SECRET_KEY` - JWT secret key (change in production)

## Caching

Ehcache is configured for:
- `menus` cache - TTL: 5 minutes, Max entries: 1000
- `categories` cache - TTL: 5 minutes, Max entries: 100

## Circuit Breaker

Resilience4j Circuit Breaker is configured for database operations:
- Failure rate threshold: 50%
- Wait duration in open state: 60 seconds
- Sliding window size: 10

## Logging

Logs are written to:
- Console: `INFO` level
- File: `logs/application.log`
- Application package: `DEBUG` level

## Health Check

Spring Boot Actuator endpoints:
- `GET /actuator/health` - Health status
- `GET /actuator/info` - Application info

## Remaining Implementation

The following components need to be implemented following the generated samples:

### Domain Entities (7 remaining)
- Store.java
- Table.java
- Category.java
- Order.java
- OrderItem.java
- OrderStatusHistory.java
- Admin.java

### Repositories (7 remaining)
- StoreRepository.java
- TableRepository.java
- CategoryRepository.java
- OrderRepository.java
- OrderItemRepository.java
- OrderStatusHistoryRepository.java
- AdminRepository.java

### Services (3 remaining)
- AuthService.java
- OrderService.java
- TableService.java

### Controllers (1 remaining)
- AdminController.java

### DTOs
- Request DTOs (LoginRequest, MenuRequest, OrderRequest, etc.)
- Response DTOs (as needed)

### Security
- JwtUtil.java
- JwtAuthenticationFilter.java
- SecurityConfig.java

### Exception Handling
- BusinessException.java (base)
- Domain-specific exceptions
- GlobalExceptionHandler.java

### Additional Configurations
- CacheConfig.java
- JpaConfig.java

### Scheduler
- OrderStatusScheduler.java

## Reference Documentation

For detailed design and specifications, refer to:
- `aidlc-docs/construction/backend/functional-design/` - Functional design documents
- `aidlc-docs/construction/backend/nfr-requirements/` - NFR requirements
- `aidlc-docs/construction/backend/nfr-design/` - NFR design patterns

## License

Proprietary

## Contact

For questions or issues, please contact the development team.
