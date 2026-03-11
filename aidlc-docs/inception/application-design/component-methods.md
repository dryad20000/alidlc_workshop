# Component Methods

이 문서는 각 컴포넌트의 메서드 시그니처와 목적을 정의합니다. 상세한 비즈니스 로직은 Functional Design 단계에서 정의됩니다.

---

## Frontend Components

### Customer UI Components

#### LoginComponent

```javascript
class LoginComponent {
  /**
   * 자동 로그인 시도
   * @returns {Promise<boolean>} 로그인 성공 여부
   */
  async autoLogin()

  /**
   * 로그인 정보를 Cookie에 저장
   * @param {string} storeId - 매장 식별자
   * @param {string} tableNumber - 테이블 번호
   * @param {string} password - 테이블 비밀번호
   */
  saveLoginInfo(storeId, tableNumber, password)

  /**
   * Cookie에서 로그인 정보 읽기
   * @returns {Object|null} 로그인 정보 또는 null
   */
  getLoginInfo()

  /**
   * 로그인 정보 삭제
   */
  clearLoginInfo()
}
```

---

#### MenuComponent

```javascript
class MenuComponent {
  /**
   * 카테고리별 메뉴 로드
   * @param {string} categoryId - 카테고리 ID
   * @returns {Promise<Array>} 메뉴 목록
   */
  async loadMenus(categoryId)

  /**
   * 메뉴 카드 렌더링
   * @param {Array} menus - 메뉴 목록
   */
  renderMenuCards(menus)

  /**
   * 메뉴 상세 정보 표시
   * @param {string} menuId - 메뉴 ID
   */
  showMenuDetail(menuId)

  /**
   * 카테고리 목록 로드
   * @returns {Promise<Array>} 카테고리 목록
   */
  async loadCategories()

  /**
   * 카테고리 네비게이션 렌더링
   * @param {Array} categories - 카테고리 목록
   */
  renderCategoryNav(categories)
}
```

---

#### CartComponent

```javascript
class CartComponent {
  /**
   * 장바구니에 메뉴 추가
   * @param {string} menuId - 메뉴 ID
   * @param {number} quantity - 수량
   */
  addToCart(menuId, quantity)

  /**
   * 장바구니에서 메뉴 제거
   * @param {string} menuId - 메뉴 ID
   */
  removeFromCart(menuId)

  /**
   * 수량 변경
   * @param {string} menuId - 메뉴 ID
   * @param {number} quantity - 새 수량
   */
  updateQuantity(menuId, quantity)

  /**
   * 총 금액 계산
   * @returns {number} 총 금액
   */
  calculateTotal()

  /**
   * 장바구니 비우기
   */
  clearCart()

  /**
   * LocalStorage에 저장
   */
  saveToLocalStorage()

  /**
   * LocalStorage에서 로드
   * @returns {Array} 장바구니 항목
   */
  loadFromLocalStorage()

  /**
   * 장바구니 렌더링
   */
  renderCart()
}
```

---

#### OrderComponent

```javascript
class OrderComponent {
  /**
   * 주문 생성
   * @param {Array} cartItems - 장바구니 항목
   * @returns {Promise<Object>} 생성된 주문 정보
   */
  async createOrder(cartItems)

  /**
   * 주문 내역 조회
   * @returns {Promise<Array>} 주문 목록
   */
  async getOrderHistory()

  /**
   * 주문 목록 렌더링
   * @param {Array} orders - 주문 목록
   */
  renderOrderList(orders)

  /**
   * 주문 상세 정보 표시
   * @param {string} orderId - 주문 ID
   */
  showOrderDetail(orderId)

  /**
   * 주문 성공 메시지 표시
   * @param {string} orderNumber - 주문 번호
   */
  showSuccessMessage(orderNumber)
}
```

---

### Admin UI Components

#### AdminLoginComponent

```javascript
class AdminLoginComponent {
  /**
   * 로그인 수행
   * @param {string} storeId - 매장 식별자
   * @param {string} username - 사용자명
   * @param {string} password - 비밀번호
   * @returns {Promise<Object>} 로그인 결과 (토큰 포함)
   */
  async login(storeId, username, password)

  /**
   * JWT 토큰 저장
   * @param {string} token - JWT 토큰
   */
  saveToken(token)

  /**
   * 저장된 토큰 조회
   * @returns {string|null} JWT 토큰 또는 null
   */
  getToken()

  /**
   * 로그아웃
   */
  logout()

  /**
   * 토큰 유효성 검증
   * @returns {boolean} 토큰 유효 여부
   */
  isTokenValid()
}
```

---

#### OrderMonitorComponent

```javascript
class OrderMonitorComponent {
  /**
   * 주문 목록 로드
   * @returns {Promise<Array>} 주문 목록
   */
  async loadOrders()

  /**
   * Polling 시작
   * @param {number} interval - Polling 간격 (ms)
   */
  startPolling(interval)

  /**
   * Polling 중지
   */
  stopPolling()

  /**
   * 테이블 그리드 렌더링
   * @param {Array} tables - 테이블 목록
   */
  renderTableGrid(tables)

  /**
   * 신규 주문 강조
   * @param {string} orderId - 주문 ID
   */
  highlightNewOrder(orderId)

  /**
   * 주문 상태 변경
   * @param {string} orderId - 주문 ID
   * @param {string} status - 새 상태 (PENDING, PREPARING, COMPLETED)
   * @returns {Promise<void>}
   */
  async updateOrderStatus(orderId, status)

  /**
   * 주문 상세 모달 표시
   * @param {string} orderId - 주문 ID
   */
  showOrderDetailModal(orderId)
}
```

---

#### TableManagementComponent

```javascript
class TableManagementComponent {
  /**
   * 주문 삭제
   * @param {string} orderId - 주문 ID
   * @returns {Promise<void>}
   */
  async deleteOrder(orderId)

  /**
   * 테이블 세션 종료
   * @param {string} tableId - 테이블 ID
   * @returns {Promise<void>}
   */
  async completeTableSession(tableId)

  /**
   * 과거 주문 내역 조회
   * @param {string} tableId - 테이블 ID
   * @param {Object} dateFilter - 날짜 필터
   * @returns {Promise<Array>} 과거 주문 목록
   */
  async getOrderHistory(tableId, dateFilter)

  /**
   * 과거 주문 렌더링
   * @param {Array} orders - 주문 목록
   */
  renderOrderHistory(orders)

  /**
   * 확인 팝업 표시
   * @param {string} message - 확인 메시지
   * @returns {Promise<boolean>} 사용자 확인 여부
   */
  async showConfirmDialog(message)
}
```

---

#### MenuManagementComponent

```javascript
class MenuManagementComponent {
  /**
   * 메뉴 생성
   * @param {Object} menuData - 메뉴 데이터
   * @returns {Promise<Object>} 생성된 메뉴
   */
  async createMenu(menuData)

  /**
   * 메뉴 수정
   * @param {string} menuId - 메뉴 ID
   * @param {Object} menuData - 수정할 메뉴 데이터
   * @returns {Promise<Object>} 수정된 메뉴
   */
  async updateMenu(menuId, menuData)

  /**
   * 메뉴 삭제
   * @param {string} menuId - 메뉴 ID
   * @returns {Promise<void>}
   */
  async deleteMenu(menuId)

  /**
   * 품절 설정/해제
   * @param {string} menuId - 메뉴 ID
   * @returns {Promise<void>}
   */
  async toggleSoldOut(menuId)

  /**
   * 메뉴 순서 변경
   * @param {string} menuId - 메뉴 ID
   * @param {number} newOrder - 새 순서
   * @returns {Promise<void>}
   */
  async updateMenuOrder(menuId, newOrder)

  /**
   * 메뉴 이미지 업로드
   * @param {File} file - 이미지 파일
   * @returns {Promise<string>} 업로드된 이미지 경로
   */
  async uploadMenuImage(file)

  /**
   * 메뉴 목록 렌더링
   * @param {Array} menus - 메뉴 목록
   */
  renderMenuList(menus)

  /**
   * 메뉴 편집 폼 표시
   * @param {string} menuId - 메뉴 ID (null이면 신규 생성)
   */
  showMenuEditForm(menuId)
}
```

---

## Backend Components

### Controller Layer

#### CustomerController

```java
@RestController
@RequestMapping("/api/customer")
public class CustomerController {
  
  /**
   * 테이블 로그인
   * @param loginRequest 로그인 요청 (storeId, tableNumber, password)
   * @return ResponseEntity<LoginResponse> 로그인 결과
   */
  @PostMapping("/login")
  public ResponseEntity<LoginResponse> login(@RequestBody TableLoginRequest loginRequest)

  /**
   * 메뉴 목록 조회
   * @param storeId 매장 ID
   * @return ResponseEntity<List<MenuResponse>> 메뉴 목록
   */
  @GetMapping("/menus")
  public ResponseEntity<List<MenuResponse>> getMenus(@RequestParam String storeId)

  /**
   * 카테고리별 메뉴 조회
   * @param categoryId 카테고리 ID
   * @return ResponseEntity<List<MenuResponse>> 메뉴 목록
   */
  @GetMapping("/menus/{categoryId}")
  public ResponseEntity<List<MenuResponse>> getMenusByCategory(@PathVariable String categoryId)

  /**
   * 주문 생성
   * @param orderRequest 주문 요청
   * @return ResponseEntity<OrderResponse> 생성된 주문
   */
  @PostMapping("/orders")
  public ResponseEntity<OrderResponse> createOrder(@RequestBody CreateOrderRequest orderRequest)

  /**
   * 주문 내역 조회
   * @param tableId 테이블 ID
   * @param sessionId 세션 ID
   * @return ResponseEntity<List<OrderResponse>> 주문 목록
   */
  @GetMapping("/orders")
  public ResponseEntity<List<OrderResponse>> getOrders(
    @RequestParam String tableId,
    @RequestParam String sessionId
  )
}
```

---

#### AdminController

```java
@RestController
@RequestMapping("/api/admin")
public class AdminController {
  
  /**
   * 관리자 로그인
   * @param loginRequest 로그인 요청 (storeId, username, password)
   * @return ResponseEntity<AdminLoginResponse> 로그인 결과 (JWT 토큰 포함)
   */
  @PostMapping("/login")
  public ResponseEntity<AdminLoginResponse> login(@RequestBody AdminLoginRequest loginRequest)

  /**
   * 주문 목록 조회
   * @param storeId 매장 ID
   * @return ResponseEntity<List<OrderResponse>> 주문 목록
   */
  @GetMapping("/orders")
  public ResponseEntity<List<OrderResponse>> getOrders(@RequestParam String storeId)

  /**
   * 주문 상태 변경
   * @param orderId 주문 ID
   * @param statusRequest 상태 변경 요청
   * @return ResponseEntity<OrderResponse> 변경된 주문
   */
  @PutMapping("/orders/{orderId}/status")
  public ResponseEntity<OrderResponse> updateOrderStatus(
    @PathVariable String orderId,
    @RequestBody UpdateOrderStatusRequest statusRequest
  )

  /**
   * 주문 삭제
   * @param orderId 주문 ID
   * @return ResponseEntity<Void>
   */
  @DeleteMapping("/orders/{orderId}")
  public ResponseEntity<Void> deleteOrder(@PathVariable String orderId)

  /**
   * 테이블 세션 종료
   * @param tableId 테이블 ID
   * @return ResponseEntity<Void>
   */
  @PostMapping("/tables/{tableId}/complete")
  public ResponseEntity<Void> completeTableSession(@PathVariable String tableId)

  /**
   * 과거 주문 내역 조회
   * @param tableId 테이블 ID
   * @param startDate 시작 날짜
   * @param endDate 종료 날짜
   * @return ResponseEntity<List<OrderHistoryResponse>> 과거 주문 목록
   */
  @GetMapping("/tables/{tableId}/history")
  public ResponseEntity<List<OrderHistoryResponse>> getOrderHistory(
    @PathVariable String tableId,
    @RequestParam(required = false) LocalDate startDate,
    @RequestParam(required = false) LocalDate endDate
  )

  /**
   * 메뉴 목록 조회
   * @param storeId 매장 ID
   * @return ResponseEntity<List<MenuResponse>> 메뉴 목록
   */
  @GetMapping("/menus")
  public ResponseEntity<List<MenuResponse>> getMenus(@RequestParam String storeId)

  /**
   * 메뉴 생성
   * @param menuRequest 메뉴 생성 요청
   * @return ResponseEntity<MenuResponse> 생성된 메뉴
   */
  @PostMapping("/menus")
  public ResponseEntity<MenuResponse> createMenu(@RequestBody CreateMenuRequest menuRequest)

  /**
   * 메뉴 수정
   * @param menuId 메뉴 ID
   * @param menuRequest 메뉴 수정 요청
   * @return ResponseEntity<MenuResponse> 수정된 메뉴
   */
  @PutMapping("/menus/{menuId}")
  public ResponseEntity<MenuResponse> updateMenu(
    @PathVariable String menuId,
    @RequestBody UpdateMenuRequest menuRequest
  )

  /**
   * 메뉴 삭제
   * @param menuId 메뉴 ID
   * @return ResponseEntity<Void>
   */
  @DeleteMapping("/menus/{menuId}")
  public ResponseEntity<Void> deleteMenu(@PathVariable String menuId)

  /**
   * 메뉴 품절 설정
   * @param menuId 메뉴 ID
   * @param soldOutRequest 품절 설정 요청
   * @return ResponseEntity<MenuResponse> 변경된 메뉴
   */
  @PutMapping("/menus/{menuId}/soldout")
  public ResponseEntity<MenuResponse> updateSoldOutStatus(
    @PathVariable String menuId,
    @RequestBody UpdateSoldOutRequest soldOutRequest
  )
}
```

---

### Service Layer

#### AuthService

```java
@Service
public class AuthService {
  
  /**
   * 테이블 로그인 검증
   * @param storeId 매장 ID
   * @param tableNumber 테이블 번호
   * @param password 비밀번호
   * @return Table 테이블 엔티티
   * @throws AuthenticationException 인증 실패 시
   */
  public Table authenticateTable(String storeId, String tableNumber, String password)

  /**
   * 관리자 로그인 검증
   * @param storeId 매장 ID
   * @param username 사용자명
   * @param password 비밀번호
   * @return Admin 관리자 엔티티
   * @throws AuthenticationException 인증 실패 시
   */
  public Admin authenticateAdmin(String storeId, String username, String password)

  /**
   * JWT 토큰 생성
   * @param adminId 관리자 ID
   * @param storeId 매장 ID
   * @return String JWT 토큰
   */
  public String generateToken(String adminId, String storeId)

  /**
   * JWT 토큰 검증
   * @param token JWT 토큰
   * @return boolean 유효 여부
   */
  public boolean validateToken(String token)

  /**
   * 토큰에서 관리자 ID 추출
   * @param token JWT 토큰
   * @return String 관리자 ID
   */
  public String getAdminIdFromToken(String token)
}
```

---

#### MenuService

```java
@Service
public class MenuService {
  
  /**
   * 메뉴 생성
   * @param menuData 메뉴 데이터
   * @return Menu 생성된 메뉴
   */
  public Menu createMenu(CreateMenuRequest menuData)

  /**
   * 메뉴 수정
   * @param menuId 메뉴 ID
   * @param menuData 수정할 메뉴 데이터
   * @return Menu 수정된 메뉴
   */
  public Menu updateMenu(String menuId, UpdateMenuRequest menuData)

  /**
   * 메뉴 삭제
   * @param menuId 메뉴 ID
   */
  public void deleteMenu(String menuId)

  /**
   * 메뉴 조회
   * @param menuId 메뉴 ID
   * @return Menu 메뉴 엔티티
   */
  public Menu getMenu(String menuId)

  /**
   * 매장별 메뉴 목록 조회
   * @param storeId 매장 ID
   * @return List<Menu> 메뉴 목록
   */
  public List<Menu> getMenusByStore(String storeId)

  /**
   * 카테고리별 메뉴 조회
   * @param categoryId 카테고리 ID
   * @return List<Menu> 메뉴 목록
   */
  public List<Menu> getMenusByCategory(String categoryId)

  /**
   * 메뉴 품절 설정/해제
   * @param menuId 메뉴 ID
   * @param isSoldOut 품절 여부
   * @return Menu 변경된 메뉴
   */
  public Menu updateSoldOutStatus(String menuId, boolean isSoldOut)

  /**
   * 메뉴 순서 변경
   * @param menuId 메뉴 ID
   * @param newOrder 새 순서
   * @return Menu 변경된 메뉴
   */
  public Menu updateMenuOrder(String menuId, int newOrder)
}
```

---

#### OrderService

```java
@Service
public class OrderService {
  
  /**
   * 주문 생성
   * @param orderRequest 주문 요청
   * @return Order 생성된 주문
   */
  public Order createOrder(CreateOrderRequest orderRequest)

  /**
   * 주문 조회
   * @param orderId 주문 ID
   * @return Order 주문 엔티티
   */
  public Order getOrder(String orderId)

  /**
   * 테이블별 주문 목록 조회
   * @param tableId 테이블 ID
   * @param sessionId 세션 ID
   * @return List<Order> 주문 목록
   */
  public List<Order> getOrdersByTable(String tableId, String sessionId)

  /**
   * 매장별 주문 목록 조회
   * @param storeId 매장 ID
   * @return List<Order> 주문 목록
   */
  public List<Order> getOrdersByStore(String storeId)

  /**
   * 주문 상태 변경
   * @param orderId 주문 ID
   * @param newStatus 새 상태
   * @return Order 변경된 주문
   */
  public Order updateOrderStatus(String orderId, OrderStatus newStatus)

  /**
   * 주문 삭제
   * @param orderId 주문 ID
   */
  public void deleteOrder(String orderId)

  /**
   * 주문 번호 생성
   * @return String 주문 번호 (날짜 + 순번)
   */
  public String generateOrderNumber()
}
```

---

#### TableService

```java
@Service
public class TableService {
  
  /**
   * 테이블 조회
   * @param tableId 테이블 ID
   * @return Table 테이블 엔티티
   */
  public Table getTable(String tableId)

  /**
   * 테이블별 총 주문액 계산
   * @param tableId 테이블 ID
   * @param sessionId 세션 ID
   * @return BigDecimal 총 주문액
   */
  public BigDecimal calculateTotalAmount(String tableId, String sessionId)

  /**
   * 테이블 세션 종료
   * @param tableId 테이블 ID
   */
  public void completeTableSession(String tableId)

  /**
   * 과거 주문 내역 조회
   * @param tableId 테이블 ID
   * @param startDate 시작 날짜
   * @param endDate 종료 날짜
   * @return List<OrderHistory> 과거 주문 목록
   */
  public List<OrderHistory> getOrderHistory(String tableId, LocalDate startDate, LocalDate endDate)

  /**
   * 새 세션 ID 생성
   * @param tableId 테이블 ID
   * @return String 세션 ID
   */
  public String generateSessionId(String tableId)
}
```

---

### Repository Layer

각 Repository는 Spring Data JPA를 사용하며, 기본 CRUD 메서드는 JpaRepository에서 상속받습니다.

#### StoreRepository

```java
public interface StoreRepository extends JpaRepository<Store, String> {
  Optional<Store> findByStoreId(String storeId);
}
```

#### TableRepository

```java
public interface TableRepository extends JpaRepository<Table, String> {
  Optional<Table> findByStoreIdAndTableNumber(String storeId, String tableNumber);
  List<Table> findByStoreId(String storeId);
}
```

#### MenuRepository

```java
public interface MenuRepository extends JpaRepository<Menu, String> {
  List<Menu> findByStoreIdOrderByDisplayOrder(String storeId);
  List<Menu> findByParentCategoryIdAndChildCategoryIdOrderByDisplayOrder(
    String parentCategoryId, 
    String childCategoryId
  );
}
```

#### CategoryRepository

```java
public interface CategoryRepository extends JpaRepository<Category, String> {
  List<Category> findByStoreIdAndLevel(String storeId, int level);
  List<Category> findByParentCategoryId(String parentCategoryId);
}
```

#### OrderRepository

```java
public interface OrderRepository extends JpaRepository<Order, String> {
  List<Order> findByTableIdAndSessionIdOrderByCreatedAtDesc(String tableId, String sessionId);
  List<Order> findByStoreIdOrderByCreatedAtDesc(String storeId);
  Optional<Order> findTopByOrderByCreatedAtDesc();
}
```

#### OrderItemRepository

```java
public interface OrderItemRepository extends JpaRepository<OrderItem, String> {
  List<OrderItem> findByOrderId(String orderId);
}
```

#### OrderHistoryRepository

```java
public interface OrderHistoryRepository extends JpaRepository<OrderHistory, String> {
  List<OrderHistory> findByTableIdAndCompletedAtBetweenOrderByCompletedAtDesc(
    String tableId, 
    LocalDateTime startDate, 
    LocalDateTime endDate
  );
}
```

#### AdminRepository

```java
public interface AdminRepository extends JpaRepository<Admin, String> {
  Optional<Admin> findByStoreIdAndUsername(String storeId, String username);
}
```

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11
