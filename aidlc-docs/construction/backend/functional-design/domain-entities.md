# Backend Unit - Domain Entities

## Overview

Backend Unit의 JPA 엔티티 정의입니다. 각 엔티티는 데이터베이스 테이블과 매핑되며, 필드, 관계, 제약조건을 포함합니다.

**Technology**: Spring Data JPA, Hibernate

---

## 1. Store (매장)

### Purpose
매장 정보를 저장하는 엔티티

### Table Name
`stores`

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| storeId | UUID | PK, NOT NULL | 매장 고유 ID |
| storeName | String(100) | NOT NULL | 매장 이름 |
| createdAt | LocalDateTime | NOT NULL | 생성 일시 |
| updatedAt | LocalDateTime | NOT NULL | 수정 일시 |

### Relationships
- One-to-Many: Table (1:N)
- One-to-Many: Menu (1:N)
- One-to-Many: Category (1:N)
- One-to-Many: Order (1:N)
- One-to-Many: Admin (1:N)

### Indexes
- PRIMARY KEY: storeId

---

## 2. Table (테이블)

### Purpose
매장의 테이블 정보 및 세션 관리

### Table Name
`tables`

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| tableId | Long | PK, AUTO_INCREMENT | 테이블 고유 ID |
| storeId | UUID | FK, NOT NULL | 매장 ID |
| tableNumber | String(10) | NOT NULL | 테이블 번호 |
| password | String(255) | NOT NULL | 비밀번호 해시 (bcrypt) |
| sessionId | UUID | NULL | 현재 세션 ID |
| createdAt | LocalDateTime | NOT NULL | 생성 일시 |
| updatedAt | LocalDateTime | NOT NULL | 수정 일시 |

### Relationships
- Many-to-One: Store (N:1)
- One-to-Many: Order (1:N)

### Indexes
- PRIMARY KEY: tableId
- UNIQUE KEY: (storeId, tableNumber)
- INDEX: sessionId

### Constraints
- FOREIGN KEY: storeId REFERENCES stores(storeId)

---

## 3. Category (카테고리)

### Purpose
메뉴 카테고리 정보 (2단계 계층 구조)

### Table Name
`categories`

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| categoryId | Long | PK, AUTO_INCREMENT | 카테고리 고유 ID |
| storeId | UUID | FK, NOT NULL | 매장 ID |
| categoryName | String(50) | NOT NULL | 카테고리 이름 |
| level | Integer | NOT NULL | 계층 레벨 (1: 대분류, 2: 소분류) |
| parentCategoryId | Long | FK, NULL | 부모 카테고리 ID (level=2인 경우만) |
| displayOrder | Integer | NOT NULL, DEFAULT 0 | 표시 순서 |
| createdAt | LocalDateTime | NOT NULL | 생성 일시 |
| updatedAt | LocalDateTime | NOT NULL | 수정 일시 |

### Relationships
- Many-to-One: Store (N:1)
- Self-referencing: Category (부모-자식)
- One-to-Many: Menu (1:N)

### Indexes
- PRIMARY KEY: categoryId
- INDEX: (storeId, level)
- INDEX: parentCategoryId

### Constraints
- FOREIGN KEY: storeId REFERENCES stores(storeId)
- FOREIGN KEY: parentCategoryId REFERENCES categories(categoryId)
- CHECK: level IN (1, 2)
- CHECK: (level = 1 AND parentCategoryId IS NULL) OR (level = 2 AND parentCategoryId IS NOT NULL)

---

## 4. Menu (메뉴)

### Purpose
메뉴 정보 및 가격, 이미지 관리

### Table Name
`menus`

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| menuId | Long | PK, AUTO_INCREMENT | 메뉴 고유 ID |
| storeId | UUID | FK, NOT NULL | 매장 ID |
| categoryId | Long | FK, NOT NULL | 소분류 카테고리 ID (level=2) |
| menuName | String(50) | NOT NULL | 메뉴 이름 |
| description | String(500) | NULL | 메뉴 설명 |
| price | Integer | NOT NULL | 가격 (원) |
| imagePath | String(255) | NULL | 이미지 파일 경로 |
| isSoldOut | Boolean | NOT NULL, DEFAULT false | 품절 여부 |
| minQuantity | Integer | NOT NULL, DEFAULT 1 | 최소 주문 수량 |
| maxQuantity | Integer | NOT NULL, DEFAULT 20 | 최대 주문 수량 |
| displayOrder | Integer | NOT NULL, DEFAULT 0 | 표시 순서 |
| createdAt | LocalDateTime | NOT NULL | 생성 일시 |
| updatedAt | LocalDateTime | NOT NULL | 수정 일시 |

### Relationships
- Many-to-One: Store (N:1)
- Many-to-One: Category (N:1)
- One-to-Many: OrderItem (1:N)

### Indexes
- PRIMARY KEY: menuId
- INDEX: (storeId, categoryId)
- INDEX: isSoldOut

### Constraints
- FOREIGN KEY: storeId REFERENCES stores(storeId)
- FOREIGN KEY: categoryId REFERENCES categories(categoryId)
- CHECK: price >= 0
- CHECK: minQuantity >= 1
- CHECK: maxQuantity >= minQuantity

---

## 5. Order (주문)

### Purpose
고객 주문 정보 및 상태 관리

### Table Name
`orders`

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| orderId | Long | PK, AUTO_INCREMENT | 주문 고유 ID |
| orderNumber | String(20) | NOT NULL, UNIQUE | 주문 번호 (YYYYMMDD-NNN) |
| storeId | UUID | FK, NOT NULL | 매장 ID |
| tableId | Long | FK, NOT NULL | 테이블 ID |
| sessionId | UUID | NOT NULL | 세션 ID |
| totalAmount | Integer | NOT NULL | 총 주문 금액 |
| orderStatus | String(20) | NOT NULL | 주문 상태 (PENDING, PREPARING, COMPLETED) |
| completedAt | LocalDateTime | NULL | 세션 종료 일시 |
| createdAt | LocalDateTime | NOT NULL | 주문 생성 일시 |
| updatedAt | LocalDateTime | NOT NULL | 수정 일시 |

### Relationships
- Many-to-One: Store (N:1)
- Many-to-One: Table (N:1)
- One-to-Many: OrderItem (1:N)
- One-to-Many: OrderStatusHistory (1:N)

### Indexes
- PRIMARY KEY: orderId
- UNIQUE KEY: orderNumber
- INDEX: (storeId, tableId, sessionId)
- INDEX: (sessionId, orderStatus)
- INDEX: completedAt

### Constraints
- FOREIGN KEY: storeId REFERENCES stores(storeId)
- FOREIGN KEY: tableId REFERENCES tables(tableId)
- CHECK: orderStatus IN ('PENDING', 'PREPARING', 'COMPLETED')
- CHECK: totalAmount >= 0

---

## 6. OrderItem (주문 항목)

### Purpose
주문에 포함된 메뉴 항목 정보

### Table Name
`order_items`

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| orderItemId | Long | PK, AUTO_INCREMENT | 주문 항목 고유 ID |
| orderId | Long | FK, NOT NULL | 주문 ID |
| menuId | Long | FK, NOT NULL | 메뉴 ID |
| menuName | String(50) | NOT NULL | 메뉴 이름 (스냅샷) |
| quantity | Integer | NOT NULL | 수량 |
| unitPrice | Integer | NOT NULL | 단가 (스냅샷) |
| subtotal | Integer | NOT NULL | 소계 (quantity * unitPrice) |
| createdAt | LocalDateTime | NOT NULL | 생성 일시 |

### Relationships
- Many-to-One: Order (N:1)
- Many-to-One: Menu (N:1)

### Indexes
- PRIMARY KEY: orderItemId
- INDEX: orderId
- INDEX: menuId

### Constraints
- FOREIGN KEY: orderId REFERENCES orders(orderId) ON DELETE CASCADE
- FOREIGN KEY: menuId REFERENCES menus(menuId)
- CHECK: quantity > 0
- CHECK: unitPrice >= 0
- CHECK: subtotal = quantity * unitPrice

---

## 7. OrderStatusHistory (주문 상태 이력)

### Purpose
주문 상태 변경 이력 추적

### Table Name
`order_status_history`

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| historyId | Long | PK, AUTO_INCREMENT | 이력 고유 ID |
| orderId | Long | FK, NOT NULL | 주문 ID |
| previousStatus | String(20) | NULL | 이전 상태 |
| newStatus | String(20) | NOT NULL | 새 상태 |
| changedAt | LocalDateTime | NOT NULL | 변경 일시 |
| changedBy | String(50) | NULL | 변경자 (SYSTEM 또는 adminId) |

### Relationships
- Many-to-One: Order (N:1)

### Indexes
- PRIMARY KEY: historyId
- INDEX: orderId
- INDEX: changedAt

### Constraints
- FOREIGN KEY: orderId REFERENCES orders(orderId) ON DELETE CASCADE
- CHECK: newStatus IN ('PENDING', 'PREPARING', 'COMPLETED')

---

## 8. Admin (관리자)

### Purpose
관리자 계정 정보 및 인증

### Table Name
`admins`

### Fields

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| adminId | Long | PK, AUTO_INCREMENT | 관리자 고유 ID |
| storeId | UUID | FK, NOT NULL | 매장 ID |
| username | String(50) | NOT NULL | 사용자 이름 |
| passwordHash | String(255) | NOT NULL | 비밀번호 해시 (bcrypt) |
| createdAt | LocalDateTime | NOT NULL | 생성 일시 |
| updatedAt | LocalDateTime | NOT NULL | 수정 일시 |

### Relationships
- Many-to-One: Store (N:1)

### Indexes
- PRIMARY KEY: adminId
- UNIQUE KEY: (storeId, username)

### Constraints
- FOREIGN KEY: storeId REFERENCES stores(storeId)

---

## Entity Relationship Diagram

상세한 ERD 다이어그램은 [entity-relationship-diagram.md](./entity-relationship-diagram.md)를 참조하세요.

### Relationship Summary

```
Store (1) ----< (N) Table
Store (1) ----< (N) Category
Store (1) ----< (N) Menu
Store (1) ----< (N) Order
Store (1) ----< (N) Admin

Category (1) ----< (N) Category (Self-referencing)
Category (1) ----< (N) Menu

Table (1) ----< (N) Order

Order (1) ----< (N) OrderItem
Order (1) ----< (N) OrderStatusHistory

Menu (1) ----< (N) OrderItem
```

---

## JPA Annotations Summary

### Common Annotations
- `@Entity`: 엔티티 클래스 선언
- `@Table(name = "...")`: 테이블 이름 지정
- `@Id`: Primary Key 지정
- `@GeneratedValue(strategy = GenerationType.IDENTITY)`: Auto Increment
- `@Column`: 컬럼 속성 지정
- `@CreationTimestamp`: 생성 일시 자동 설정
- `@UpdateTimestamp`: 수정 일시 자동 설정

### Relationship Annotations
- `@ManyToOne`: N:1 관계
- `@OneToMany`: 1:N 관계
- `@JoinColumn`: Foreign Key 지정
- `@OnDelete(action = OnDeleteAction.CASCADE)`: Cascade 삭제

### Validation Annotations
- `@NotNull`: NULL 불가
- `@Size(max = ...)`: 문자열 길이 제한
- `@Min`, `@Max`: 숫자 범위 제한

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
