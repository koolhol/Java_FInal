// src/main/java/com/erpsim/stock/JavaBackFinalApplication.java

package com.erpsim.stock;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class JavaBackFinalApplication {

    public static void main(String[] args) {
        SpringApplication.run(JavaBackFinalApplication.class, args);
    }

    // ⚠️ 수정: 기존의 CommandLineRunner Bean (initData 메소드)을 제거했습니다.
    // DB 초기 데이터 삽입은 src/main/resources/data.sql 파일이 담당합니다.
}