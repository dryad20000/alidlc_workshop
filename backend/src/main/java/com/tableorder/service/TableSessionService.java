package com.tableorder.service;

import com.tableorder.domain.TableSession;
import com.tableorder.repository.TableSessionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class TableSessionService {
    
    private final TableSessionRepository tableSessionRepository;
    
    /**
     * 자동 로그인 (세션 생성 또는 재사용)
     */
    @Transactional
    public TableSession autoLogin(String tableNumber, String existingSessionToken) {
        log.info("Auto login for table: {}", tableNumber);
        
        // 기존 세션 토큰이 있으면 검증
        if (existingSessionToken != null && !existingSessionToken.isEmpty()) {
            Optional<TableSession> existingSession = tableSessionRepository.findBySessionToken(existingSessionToken);
            if (existingSession.isPresent() && existingSession.get().getIsActive()) {
                log.info("Reusing existing session: {}", existingSessionToken);
                return existingSession.get();
            }
        }
        
        // 테이블의 활성 세션 확인
        Optional<TableSession> activeSession = tableSessionRepository.findByTableNumberAndIsActiveTrue(tableNumber);
        if (activeSession.isPresent()) {
            log.info("Found active session for table: {}", tableNumber);
            return activeSession.get();
        }
        
        // 새 세션 생성
        TableSession newSession = new TableSession();
        newSession.setTableNumber(tableNumber);
        newSession.setSessionToken(generateSessionToken());
        newSession.setIsActive(true);
        
        TableSession savedSession = tableSessionRepository.save(newSession);
        log.info("Created new session: {}", savedSession.getSessionToken());
        
        return savedSession;
    }
    
    /**
     * 세션 종료
     */
    @Transactional
    public void endSession(String sessionToken) {
        TableSession session = tableSessionRepository.findBySessionToken(sessionToken)
                .orElseThrow(() -> new IllegalArgumentException("Session not found"));
        
        session.setIsActive(false);
        session.setEndedAt(LocalDateTime.now());
        
        tableSessionRepository.save(session);
        log.info("Session ended: {}", sessionToken);
    }
    
    /**
     * 세션 토큰 생성
     */
    private String generateSessionToken() {
        return UUID.randomUUID().toString();
    }
}
