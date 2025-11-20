package com.erpsim.stock.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

// Lombok 어노테이션 사용 가정
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LoginRequestDto {

    // 프론트엔드와 필드명을 일치시킵니다.
    private String username;
    private String password;
}