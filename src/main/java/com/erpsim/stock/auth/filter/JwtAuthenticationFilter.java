package com.erpsim.stock.auth.filter;

import com.erpsim.stock.auth.service.JwtService;
import com.erpsim.stock.auth.repository.UserRepository; // UserDetailsService를 대체하기 위해 필요
import com.erpsim.stock.auth.domain.User;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserRepository userRepository; // 사용자 정보를 DB에서 로드하기 위해 사용

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {
        final String authHeader = request.getHeader("Authorization");
        final String jwt;
        final String username;

        // 1. 토큰이 없거나 'Bearer '로 시작하지 않으면 다음 필터로 통과
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        // 2. JWT 토큰 추출 및 사용자 이름 추출
        jwt = authHeader.substring(7);
        try {
            username = jwtService.extractUsername(jwt);
        } catch (Exception e) {
            // 토큰 파싱 오류 (만료 등) 시 통과
            filterChain.doFilter(request, response);
            return;
        }


        // 3. 사용자 이름이 유효하고, 아직 인증 정보가 없을 경우
        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {

            // DB에서 UserDetails(User 객체) 로드
            User userDetails = userRepository.findByUsername(username)
                    .orElseThrow(() -> new UsernameNotFoundException("사용자를 찾을 수 없습니다."));

            // 토큰 유효성 검증은 JwtService에 구현되어 있다고 가정

            // 인증 객체 생성 및 SecurityContext에 저장 (인증된 사용자로 인식시킴)
            UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(
                    userDetails,
                    null,
                    userDetails.getAuthorities()
            );
            authToken.setDetails(
                    new WebAuthenticationDetailsSource().buildDetails(request)
            );
            SecurityContextHolder.getContext().setAuthentication(authToken);
        }

        filterChain.doFilter(request, response);
    }
}