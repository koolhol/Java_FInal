package com.erpsim.stock.config;

import com.erpsim.stock.auth.filter.JwtAuthenticationFilter; // 새로 임포트
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy; // 새로 임포트
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter; // 새로 임포트
import org.springframework.web.cors.CorsConfiguration; // CORS 임포트
import org.springframework.web.cors.CorsConfigurationSource; // CORS 임포트
import org.springframework.web.cors.UrlBasedCorsConfigurationSource; // CORS 임포트

import java.util.List;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter; // JWT 필터 주입

    // 1. 비밀번호 암호화를 담당하는 Bean 등록
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // 2. CORS 설정: 'Access-Control-Allow-Origin' 오류 해결
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        // 프론트엔드 주소 http://localhost:5173 허용
        configuration.setAllowedOrigins(List.of("http://localhost:5173"));
        configuration.setAllowedMethods(List.of("*")); // 모든 메소드 허용
        configuration.setAllowedHeaders(List.of("*")); // 모든 헤더 허용 (Authorization 헤더 포함)
        configuration.setAllowCredentials(true); // 인증 정보 전송 허용

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration); // 모든 경로에 적용
        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                // 1. CORS 설정 적용
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))

                // 2. CSRF 비활성화 (JWT 사용 시)
                .csrf(AbstractHttpConfigurer::disable)

                // 3. 세션 관리 방식 설정: JWT는 STATELESS (상태 없음) 방식 사용
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                // 4. HTTP 요청에 대한 접근 권한 설정
                .authorizeHttpRequests(authorize -> authorize
                        // 로그인/회원가입 경로는 인증 없이 누구나 접근 허용
                        .requestMatchers("/api/auth/**").permitAll()

                        // 나머지 모든 요청 (예: /api/stock)은 인증된 사용자만 접근 허용
                        .anyRequest().authenticated()
                )

                // 5. JWT 필터를 UsernamePasswordAuthenticationFilter 이전에 추가하여 토큰 검증
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}