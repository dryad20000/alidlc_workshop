package com.tableorder.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth
                // 고객용 API - 인증 불필요
                .requestMatchers("/api/customer/**").permitAll()
                // 로그 API - 인증 불필요 (프론트엔드 에러 로깅용)
                .requestMatchers("/api/logs").permitAll()
                // Actuator health check - 인증 불필요
                .requestMatchers("/actuator/health").permitAll()
                // 관리자용 API - 인증 필요 (향후 구현)
                .requestMatchers("/api/admin/**").authenticated()
                // 기타 모든 요청 - 인증 필요
                .anyRequest().authenticated()
            )
            .httpBasic(basic -> basic.disable())
            .formLogin(form -> form.disable());
        
        return http.build();
    }
}
