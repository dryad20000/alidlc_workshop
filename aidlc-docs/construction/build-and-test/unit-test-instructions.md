# Unit Test Execution

## 프로젝트 상태

**중요**: 이 프로젝트는 Standard 코드 생성 방식을 사용했으며, 테스트 코드가 아직 생성되지 않았습니다.

- **TDD 사용 여부**: ❌ No (Standard 방식 사용)
- **Unit Test 상태**: ❌ 미생성
- **Test Coverage**: 0%

---

## Backend Unit Tests

### 현재 상태

Backend Unit은 10%만 완료되어 테스트 코드가 생성되지 않았습니다.

**생성된 코드**:
- ✅ Menu.java (Entity)
- ✅ MenuRepository.java (Repository)
- ✅ MenuService.java (Service)
- ✅ CustomerController.java (Controller)

**필요한 테스트**:
- ❌ MenuTest.java (Entity 테스트)
- ❌ MenuRepositoryTest.java (Repository 테스트)
- ❌ MenuServiceTest.java (Service 테스트)
- ❌ CustomerControllerTest.java (Controller 테스트)

### 테스트 작성 가이드

#### 1. Entity 테스트 예시

```java
// backend/src/test/java/com/tableorder/domain/MenuTest.java
package com.tableorder.domain;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class MenuTest {
    
    @Test
    void testMenuCreation() {
        Menu menu = new Menu();
        menu.setMenuName("Test Menu");
        menu.setPrice(10000);
        
        assertEquals("Test Menu", menu.getMenuName());
        assertEquals(10000, menu.getPrice());
    }
    
    @Test
    void testMenuValidation() {
        Menu menu = new Menu();
        // Validation 테스트
    }
}
```

#### 2. Repository 테스트 예시

```java
// backend/src/test/java/com/tableorder/repository/MenuRepositoryTest.java
package com.tableorder.repository;

import com.tableorder.domain.Menu;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class MenuRepositoryTest {
    
    @Autowired
    private MenuRepository menuRepository;
    
    @Test
    void testSaveMenu() {
        Menu menu = new Menu();
        menu.setMenuName("Test Menu");
        menu.setPrice(10000);
        
        Menu saved = menuRepository.save(menu);
        
        assertNotNull(saved.getMenuId());
        assertEquals("Test Menu", saved.getMenuName());
    }
    
    @Test
    void testFindByCategory() {
        // Category별 조회 테스트
    }
}
```

#### 3. Service 테스트 예시

```java
// backend/src/test/java/com/tableorder/service/MenuServiceTest.java
package com.tableorder.service;

import com.tableorder.domain.Menu;
import com.tableorder.repository.MenuRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class MenuServiceTest {
    
    @Mock
    private MenuRepository menuRepository;
    
    @InjectMocks
    private MenuService menuService;
    
    @Test
    void testGetMenuById() {
        Menu menu = new Menu();
        menu.setMenuId(1L);
        menu.setMenuName("Test Menu");
        
        when(menuRepository.findById(1L)).thenReturn(Optional.of(menu));
        
        Menu result = menuService.getMenuById(1L);
        
        assertNotNull(result);
        assertEquals("Test Menu", result.getMenuName());
        verify(menuRepository, times(1)).findById(1L);
    }
    
    @Test
    void testCaching() {
        // 캐싱 동작 테스트
    }
}
```

#### 4. Controller 테스트 예시

```java
// backend/src/test/java/com/tableorder/controller/CustomerControllerTest.java
package com.tableorder.controller;

import com.tableorder.service.MenuService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(CustomerController.class)
class CustomerControllerTest {
    
    @Autowired
    private MockMvc mockMvc;
    
    @MockBean
    private MenuService menuService;
    
    @Test
    void testGetMenus() throws Exception {
        mockMvc.perform(get("/api/customer/menus"))
               .andExpect(status().isOk())
               .andExpect(jsonPath("$.success").value(true));
    }
}
```

### 테스트 실행 (테스트 코드 생성 후)

```bash
cd backend

# 모든 테스트 실행
mvn test

# 특정 테스트 클래스 실행
mvn test -Dtest=MenuServiceTest

# 테스트 커버리지 리포트 생성
mvn test jacoco:report
```

**예상 출력**:
```
[INFO] Tests run: X, Failures: 0, Errors: 0, Skipped: 0
[INFO] BUILD SUCCESS
```

**커버리지 리포트 위치**:
- `backend/target/site/jacoco/index.html`

---

## Frontend Unit Tests

### 현재 상태

Frontend Unit은 60% 완료되었으나 테스트 코드가 생성되지 않았습니다.

**생성된 코드**:
- ✅ 8개 Shared Components
- ✅ 3개 UI Components
- ✅ 8개 Utilities
- ✅ 4개 Customer Components
- ✅ 4개 Admin Components

**필요한 테스트**:
- ❌ Jest 설정 (jest.config.js)
- ❌ 14개 Component 테스트 파일
- ❌ 9개 E2E 테스트 파일

### 테스트 설정

#### 1. Jest 설치 (필요 시)

```bash
cd frontend
npm init -y
npm install --save-dev jest @testing-library/dom @testing-library/jest-dom
```

#### 2. Jest 설정 파일 생성

```javascript
// frontend/jest.config.js
module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/*.test.js'],
  collectCoverageFrom: [
    'js/**/*.js',
    '!js/**/*.test.js'
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html']
};
```

### 테스트 작성 가이드

#### 1. Shared Component 테스트 예시

```javascript
// frontend/tests/shared/ApiClient.test.js
import ApiClient from '../../js/shared/ApiClient.js';

describe('ApiClient', () => {
  let apiClient;
  
  beforeEach(() => {
    apiClient = new ApiClient();
  });
  
  test('should create instance', () => {
    expect(apiClient).toBeDefined();
  });
  
  test('should make GET request', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ success: true, data: [] })
      })
    );
    
    const response = await apiClient.get('/api/test');
    
    expect(response.success).toBe(true);
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/test'),
      expect.any(Object)
    );
  });
  
  test('should handle errors', async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error('Network error')));
    
    await expect(apiClient.get('/api/test')).rejects.toThrow();
  });
});
```

#### 2. Utility 테스트 예시

```javascript
// frontend/tests/utils/ValidationHelper.test.js
import ValidationHelper from '../../js/utils/ValidationHelper.js';

describe('ValidationHelper', () => {
  let validator;
  
  beforeEach(() => {
    validator = new ValidationHelper();
  });
  
  test('should validate required field', () => {
    const result = validator.validateRequired('test', 'field');
    expect(result.isValid).toBe(true);
  });
  
  test('should fail on empty field', () => {
    const result = validator.validateRequired('', 'field');
    expect(result.isValid).toBe(false);
    expect(result.message).toContain('required');
  });
  
  test('should validate quantity', () => {
    const result = validator.validateQuantity(5);
    expect(result.isValid).toBe(true);
  });
});
```

#### 3. Customer Component 테스트 예시

```javascript
// frontend/tests/customer/CartComponent.test.js
import CartComponent from '../../js/customer/CartComponent.js';

describe('CartComponent', () => {
  let cart;
  
  beforeEach(() => {
    cart = new CartComponent();
    localStorage.clear();
  });
  
  test('should add item to cart', () => {
    const result = cart.addItem('menu1', 2, 10000);
    
    expect(result).toBe(true);
    expect(cart.cart).toHaveLength(1);
    expect(cart.cart[0].menuId).toBe('menu1');
    expect(cart.cart[0].quantity).toBe(2);
  });
  
  test('should calculate total', () => {
    cart.addItem('menu1', 2, 10000);
    cart.addItem('menu2', 1, 5000);
    
    const total = cart.calculateTotal();
    expect(total).toBe(25000);
  });
  
  test('should remove item', () => {
    cart.addItem('menu1', 2, 10000);
    cart.removeItem('menu1');
    
    expect(cart.cart).toHaveLength(0);
  });
});
```

### 테스트 실행 (테스트 코드 생성 후)

```bash
cd frontend

# 모든 테스트 실행
npm test

# Watch 모드로 실행
npm test -- --watch

# 커버리지 리포트 생성
npm test -- --coverage
```

**예상 출력**:
```
PASS  tests/shared/ApiClient.test.js
PASS  tests/utils/ValidationHelper.test.js
PASS  tests/customer/CartComponent.test.js

Test Suites: X passed, X total
Tests:       X passed, X total
Coverage:    XX%
```

**커버리지 리포트 위치**:
- `frontend/coverage/index.html`

---

## 테스트 커버리지 목표

### Backend
- **Entity**: 80% 이상
- **Repository**: 70% 이상
- **Service**: 85% 이상
- **Controller**: 80% 이상
- **전체**: 80% 이상

### Frontend
- **Shared Components**: 85% 이상
- **Utilities**: 90% 이상
- **Customer Components**: 80% 이상
- **Admin Components**: 80% 이상
- **전체**: 80% 이상

---

## 다음 단계

1. **테스트 코드 생성**: 위 가이드를 참고하여 테스트 코드 작성
2. **테스트 실행**: 모든 테스트가 통과하는지 확인
3. **커버리지 확인**: 목표 커버리지 달성 확인
4. **통합 테스트**: Integration Test로 진행

---

**문서 버전**: 1.0  
**작성일**: 2026-03-11  
**상태**: 테스트 코드 미생성 (가이드 제공)
