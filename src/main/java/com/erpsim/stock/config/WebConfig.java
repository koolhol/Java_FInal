package com.erpsim.stock.config; // ⬅️ 이 부분이 정확해야 합니다.

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**") // 모든 경로에 대해
                .allowedOrigins("http://localhost:5173") // React 개발 서버 주소만 허용
                .allowedMethods("*") // GET, POST, PUT, DELETE 등 모든 메서드 허용
                .allowedHeaders("*"); // 모든 헤더 허용
    }
}