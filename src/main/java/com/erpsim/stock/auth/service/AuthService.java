package com.erpsim.stock.auth.service;

import com.erpsim.stock.auth.domain.User;
import com.erpsim.stock.auth.dto.LoginRequestDto;
import com.erpsim.stock.auth.dto.RegisterRequestDto;
import com.erpsim.stock.auth.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService; // 토큰 발급에 필수

    // 1. 회원가입 로직
    @Transactional
    public void register(RegisterRequestDto requestDto) {
        if (userRepository.existsByUsername(requestDto.getUsername())) {
            throw new IllegalArgumentException("이미 사용 중인 사용자 이름입니다.");
        }

        User user = User.builder()
                .username(requestDto.getUsername())
                .password(passwordEncoder.encode(requestDto.getPassword()))
                .build();

        userRepository.save(user);
    }

    // 2. 로그인 로직 (DB 직접 검증 및 토큰 발급)
    public String login(LoginRequestDto requestDto) {
        // 1. 사용자 이름으로 DB에서 사용자 정보 조회
        User user = userRepository.findByUsername(requestDto.getUsername())
                .orElseThrow(() -> new BadCredentialsException("사용자를 찾을 수 없습니다."));

        // 2. 입력된 비밀번호와 DB의 암호화된 비밀번호가 일치하는지 확인
        // 보안을 무시할 수 없으므로, 암호화된 비밀번호와 비교하는 것은 유지합니다.
        if (!passwordEncoder.matches(requestDto.getPassword(), user.getPassword())) {
            throw new BadCredentialsException("비밀번호가 잘못되었습니다.");
        }

        // 3. 인증이 성공하면 JWT 토큰 생성 및 반환
        return jwtService.generateToken(user);
    }
}