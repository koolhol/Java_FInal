package com.erpsim.stock.auth.dto;

import lombok.Data;

// 회원가입 요청 시 프론트엔드에서 받는 데이터 (username, password)
@Data
public class RegisterRequestDto {
    private String username;
    private String password;
}