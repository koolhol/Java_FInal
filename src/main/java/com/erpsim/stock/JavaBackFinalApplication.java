package com.erpsim.stock;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing; // ✅ 필요한 import 추가

@EnableJpaAuditing // 
@SpringBootApplication
public class JavaBackFinalApplication {

    public static void main(String[] args) {
        SpringApplication.run(JavaBackFinalApplication.class, args);
    }


}