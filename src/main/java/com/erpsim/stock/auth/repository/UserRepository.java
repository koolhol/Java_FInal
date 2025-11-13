package com.erpsim.stock.auth.repository;

import com.erpsim.stock.auth.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    // 사용자 이름으로 User 객체를 조회하는 메서드
    Optional<User> findByUsername(String username);

    // 사용자 이름 존재 여부를 확인하는 메서드 (회원가입 중복 체크용)
    boolean existsByUsername(String username);
}