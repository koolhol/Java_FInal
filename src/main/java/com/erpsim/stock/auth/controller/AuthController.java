package com.erpsim.stock.auth.controller;

import com.erpsim.stock.auth.dto.LoginRequestDto;
import com.erpsim.stock.auth.dto.LoginResponseDto;
import com.erpsim.stock.auth.dto.RegisterRequestDto;
import com.erpsim.stock.auth.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    // 1. 회원가입 요청 처리
    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterRequestDto requestDto) {
        try {
            authService.register(requestDto);
            return ResponseEntity.status(HttpStatus.CREATED).body("회원가입이 성공적으로 완료되었습니다.");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("서버 오류: 회원가입에 실패했습니다.");
        }
    }

    // 2. 로그인 요청 처리
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDto requestDto) {
        try {
            String token = authService.login(requestDto);
            // 프론트엔드에 토큰을 담아 응답
            return ResponseEntity.ok(LoginResponseDto.builder().token(token).build());
        } catch (BadCredentialsException e) {
            // 사용자 이름 또는 비밀번호 불일치 시
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(e.getMessage());
        } catch (Exception e) {
            // 기타 서버 오류
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("서버 오류: 로그인에 실패했습니다.");
        }
    }
}