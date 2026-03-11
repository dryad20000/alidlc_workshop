package com.tableorder.repository;

import com.tableorder.domain.TableSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TableSessionRepository extends JpaRepository<TableSession, Long> {
    
    Optional<TableSession> findBySessionToken(String sessionToken);
    
    Optional<TableSession> findByTableNumberAndIsActiveTrue(String tableNumber);
}
