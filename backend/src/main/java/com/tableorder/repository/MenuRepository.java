package com.tableorder.repository;

import com.tableorder.domain.Menu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface MenuRepository extends JpaRepository<Menu, Long> {

    List<Menu> findByStoreIdAndCategoryId(UUID storeId, Long categoryId);

    List<Menu> findByStoreId(UUID storeId);

    @Query("SELECT m FROM Menu m WHERE m.storeId = :storeId AND m.isSoldOut = false")
    List<Menu> findAvailableMenus(@Param("storeId") UUID storeId);

    @Query("SELECT m FROM Menu m WHERE m.storeId = :storeId AND m.categoryId = :categoryId AND m.isSoldOut = false")
    List<Menu> findAvailableMenusByCategory(@Param("storeId") UUID storeId, @Param("categoryId") Long categoryId);

}
