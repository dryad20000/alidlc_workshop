# Backend Unit - Entity Relationship Diagram

## ERD Overview

테이블오더 서비스의 데이터베이스 엔티티 관계도입니다.

---

## Entity Relationship Diagram (Mermaid)

```mermaid
erDiagram
    Store ||--o{ Table : "has"
    Store ||--o{ Category : "has"
    Store ||--o{ Menu : "has"
    Store ||--o{ Order : "has"
    Store ||--o{ Admin : "has"
    
    Category ||--o{ Category : "parent-child"
    Category ||--o{ Menu : "categorizes"
    
    Table ||--o{ Order : "places"
    
    Order ||--o{ OrderItem : "contains"
    Order ||--o{ OrderStatusHistory : "tracks"
    
    Menu ||--o{ OrderItem : "ordered_as"
    
    Store {
        UUID storeId PK
        String storeName
        LocalDateTime createdAt
        LocalDateTime updatedAt
    }
    
    Table {
        Long tableId PK
        UUID storeId FK
        String tableNumber
        String password
        UUID sessionId
        LocalDateTime createdAt
        LocalDateTime updatedAt
    }
    
    Category {
        Long categoryId PK
        UUID storeId FK
        String categoryName
        Integer level
        Long parentCategoryId FK
        Integer displayOrder
        LocalDateTime createdAt
        LocalDateTime updatedAt
    }
    
    Menu {
        Long menuId PK
        UUID storeId FK
        Long categoryId FK
        String menuName
        String description
        Integer price
        String imagePath
        Boolean isSoldOut
        Integer minQuantity
        Integer maxQuantity
        Integer displayOrder
        LocalDateTime createdAt
        LocalDateTime updatedAt
    }
    
    Order {
        Long orderId PK
        String orderNumber UK
        UUID storeId FK
        Long tableId FK
        UUID sessionId
        Integer totalAmount
        String orderStatus
        LocalDateTime completedAt
        LocalDateTime createdAt
        LocalDateTime updatedAt
    }
    
    OrderItem {
        Long orderItemId PK
        Long orderId FK
        Long menuId FK
        String menuName
        Integer quantity
        Integer unitPrice
        Integer subtotal
        LocalDateTime createdAt
    }
    
    OrderStatusHistory {
        Long historyId PK
        Long orderId FK
        String previousStatus
        String newStatus
        LocalDateTime changedAt
        String changedBy
    }
    
    Admin {
        Long adminId PK
        UUID storeId FK
        String username
        String passwordHash
        LocalDateTime createdAt
        LocalDateTime updatedAt
    }
```

---

## Relationship Details

### Store Relationships
- **Store → Table**: 1:N (한 매장은 여러 테이블을 가짐)
- **Store → Category**: 1:N (한 매장은 여러 카테고리를 가짐)
- **Store → Menu**: 1:N (한 매장은 여러 메뉴를 가짐)
- **Store → Order**: 1:N (한 매장은 여러 주문을 가짐)
- **Store → Admin**: 1:N (한 매장은 여러 관리자를 가짐)

### Category Relationships
- **Category → Category**: 1:N (Self-referencing, 대분류-소분류)
- **Category → Menu**: 1:N (한 카테고리는 여러 메뉴를 가짐)

### Table Relationships
- **Table → Order**: 1:N (한 테이블은 여러 주문을 가짐)

### Order Relationships
- **Order → OrderItem**: 1:N (한 주문은 여러 주문 항목을 가짐)
- **Order → OrderStatusHistory**: 1:N (한 주문은 여러 상태 이력을 가짐)

### Menu Relationships
- **Menu → OrderItem**: 1:N (한 메뉴는 여러 주문 항목에 포함됨)

---

## Cardinality Summary

| Relationship | Type | Description |
|--------------|------|-------------|
| Store - Table | 1:N | Mandatory (테이블은 반드시 매장에 속함) |
| Store - Category | 1:N | Mandatory (카테고리는 반드시 매장에 속함) |
| Store - Menu | 1:N | Mandatory (메뉴는 반드시 매장에 속함) |
| Store - Order | 1:N | Mandatory (주문은 반드시 매장에 속함) |
| Store - Admin | 1:N | Mandatory (관리자는 반드시 매장에 속함) |
| Category - Category | 1:N | Optional (대분류는 부모 없음, 소분류는 부모 있음) |
| Category - Menu | 1:N | Mandatory (메뉴는 반드시 카테고리에 속함) |
| Table - Order | 1:N | Mandatory (주문은 반드시 테이블에 속함) |
| Order - OrderItem | 1:N | Mandatory (주문 항목은 반드시 주문에 속함) |
| Order - OrderStatusHistory | 1:N | Mandatory (상태 이력은 반드시 주문에 속함) |
| Menu - OrderItem | 1:N | Mandatory (주문 항목은 반드시 메뉴를 참조함) |

---

## Key Constraints

### Primary Keys
- Store: `storeId` (UUID)
- Table: `tableId` (Long, Auto Increment)
- Category: `categoryId` (Long, Auto Increment)
- Menu: `menuId` (Long, Auto Increment)
- Order: `orderId` (Long, Auto Increment)
- OrderItem: `orderItemId` (Long, Auto Increment)
- OrderStatusHistory: `historyId` (Long, Auto Increment)
- Admin: `adminId` (Long, Auto Increment)

### Unique Keys
- Table: `(storeId, tableNumber)` - 매장 내 테이블 번호 중복 불가
- Order: `orderNumber` - 주문 번호 전역 유일
- Admin: `(storeId, username)` - 매장 내 관리자 이름 중복 불가

### Foreign Keys
- Table.storeId → Store.storeId
- Category.storeId → Store.storeId
- Category.parentCategoryId → Category.categoryId
- Menu.storeId → Store.storeId
- Menu.categoryId → Category.categoryId
- Order.storeId → Store.storeId
- Order.tableId → Table.tableId
- OrderItem.orderId → Order.orderId (CASCADE DELETE)
- OrderItem.menuId → Menu.menuId
- OrderStatusHistory.orderId → Order.orderId (CASCADE DELETE)
- Admin.storeId → Store.storeId

---

## Indexes

### Performance Optimization Indexes
- Table: `sessionId` (세션별 조회)
- Category: `(storeId, level)` (매장별 레벨별 조회)
- Category: `parentCategoryId` (계층 구조 조회)
- Menu: `(storeId, categoryId)` (카테고리별 메뉴 조회)
- Menu: `isSoldOut` (품절 메뉴 필터링)
- Order: `(storeId, tableId, sessionId)` (테이블별 세션별 주문 조회)
- Order: `(sessionId, orderStatus)` (세션별 상태별 조회)
- Order: `completedAt` (완료된 주문 조회)
- OrderItem: `orderId` (주문별 항목 조회)
- OrderItem: `menuId` (메뉴별 주문 이력)
- OrderStatusHistory: `orderId` (주문별 이력 조회)
- OrderStatusHistory: `changedAt` (시간별 이력 조회)

---

## Data Integrity Rules

### Check Constraints
- Category.level: `IN (1, 2)` - 레벨은 1 또는 2만 가능
- Category: `(level = 1 AND parentCategoryId IS NULL) OR (level = 2 AND parentCategoryId IS NOT NULL)` - 레벨에 따른 부모 관계 검증
- Menu.price: `>= 0` - 가격은 0 이상
- Menu.minQuantity: `>= 1` - 최소 수량은 1 이상
- Menu.maxQuantity: `>= minQuantity` - 최대 수량은 최소 수량 이상
- Order.orderStatus: `IN ('PENDING', 'PREPARING', 'COMPLETED')` - 주문 상태 제한
- Order.totalAmount: `>= 0` - 총 금액은 0 이상
- OrderItem.quantity: `> 0` - 수량은 1 이상
- OrderItem.unitPrice: `>= 0` - 단가는 0 이상
- OrderItem.subtotal: `= quantity * unitPrice` - 소계 검증
- OrderStatusHistory.newStatus: `IN ('PENDING', 'PREPARING', 'COMPLETED')` - 상태 제한

### Cascade Rules
- Order 삭제 시 OrderItem 자동 삭제 (CASCADE)
- Order 삭제 시 OrderStatusHistory 자동 삭제 (CASCADE)

---

## Entity Count Summary

- **Total Entities**: 8
- **Core Entities**: 5 (Store, Table, Menu, Order, Admin)
- **Supporting Entities**: 3 (Category, OrderItem, OrderStatusHistory)
- **Total Relationships**: 11

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 완료
