package com.erpsim.stock.controller;

import com.erpsim.stock.dto.LoginRequestDto;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import java.util.List;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final String ADMIN_ID = "admin";
    private static final String ADMIN_PW = "1234";

    @PostMapping("/login")
    public ResponseEntity<String> loginUser(@RequestBody LoginRequestDto requestDto, HttpSession session) {

        boolean isValidUser = ADMIN_ID.equals(requestDto.getUsername()) && ADMIN_PW.equals(requestDto.getPassword());

        if (isValidUser) {
            // 1. 인증 객체 (Authentication) 생성
            // 인증된 사용자를 나타내는 객체입니다. Spring Security가 인식합니다.
            Authentication authentication = new UsernamePasswordAuthenticationToken(
                    requestDto.getUsername(),
                    null,
                    List.of(new SimpleGrantedAuthority("ROLE_USER")) // 임시 권한 부여
            );

            // 2. SecurityContextHolder에 Authentication 객체 설정
            SecurityContextHolder.getContext().setAuthentication(authentication);

            // 3. SecurityContext를 세션에 저장 (JSESSIONID 발급 및 상태 유지)
            // 이를 통해 이후 요청 시 세션에서 사용자 정보를 읽어와 인증 상태를 유지합니다.
            session.setAttribute(HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY,
                    SecurityContextHolder.getContext());

            return ResponseEntity.ok("로그인 성공 (관리자 세션 생성)");
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("인증 실패: 사용자 이름 또는 비밀번호가 잘못되었습니다.");
        }
    }
}