// 로그인 시 사용자 이름과 비밀번호를 담는 DTO

package com.erpsim.stock.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LoginRequestDto {

    // 프론트엔드와 필드명을 일치
    private String username;
    private String password;
}