package com.tableorder.repository;

import com.tableorder.domain.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    Optional<Order> findByOrderNumber(String orderNumber);
    
    List<Order> findByTableNumberOrderByCreatedAtDesc(String tableNumber);
    
    List<Order> findBySessionIdOrderByCreatedAtDesc(String sessionId);
    
    @Query("SELECT o FROM Order o WHERE o.status IN :statuses ORDER BY o.createdAt DESC")
    List<Order> findByStatusIn(@Param("statuses") List<Order.OrderStatus> statuses);
    
    @Query("SELECT o FROM Order o WHERE o.tableNumber = :tableNumber AND o.status IN :statuses ORDER BY o.createdAt DESC")
    List<Order> findByTableNumberAndStatusIn(
        @Param("tableNumber") String tableNumber,
        @Param("statuses") List<Order.OrderStatus> statuses
    );
}
