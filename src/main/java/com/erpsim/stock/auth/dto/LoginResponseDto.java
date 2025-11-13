package com.erpsim.stock.auth.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class LoginResponseDto {
    private String token; // 프론트엔드에서 저장할 JWT 토큰
}