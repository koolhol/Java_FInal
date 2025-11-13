// src/main/java/com/erpsim/stock/JavaBackFinalApplication.java

package com.erpsim.stock;

import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.repository.StockRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import java.time.LocalDateTime;
import java.util.List; // List를 사용하기 위해 추가

@SpringBootApplication
public class JavaBackFinalApplication {

    public static void main(String[] args) {
        SpringApplication.run(JavaBackFinalApplication.class, args);
    }

    /**
     * 애플리케이션 시작 후 실행되어 초기 재고 데이터를 DB에 삽입하는 Bean
     * 이 코드를 사용하려면 Stock 엔티티에 @Builder, @NoArgsConstructor, @AllArgsConstructor가 필요합니다.
     */
    @Bean
    public CommandLineRunner initData(StockRepository stockRepository) {
        return (args) -> {
            System.out.println(">>> 초기 재고 데이터 삽입 시작...");

            // 이미 데이터가 있다면 삽입하지 않도록 확인
            if (stockRepository.count() == 0) {

                // 1. @Builder를 사용하여 Stock 객체 생성
                Stock stock1 = Stock.builder()
                        .productCode("P001")
                        .productName("노트북 Pro")
                        .quantity(50)
                        .warehouseLocation("A10")
                        .lastUpdatedDate(LocalDateTime.now())
                        .build();

                Stock stock2 = Stock.builder()
                        .productCode("P002")
                        .productName("모니터 32")
                        .quantity(120)
                        .warehouseLocation("B25")
                        .lastUpdatedDate(LocalDateTime.now())
                        .build();

                Stock stock3 = Stock.builder()
                        .productCode("P003")
                        .productName("기계식 키보드")
                        .quantity(75)
                        .warehouseLocation("C08")
                        .lastUpdatedDate(LocalDateTime.now())
                        .build();

                // 2. saveAll을 사용하여 목록을 한 번에 저장 (권장)
                stockRepository.saveAll(List.of(stock1, stock2, stock3));

                System.out.println(">>> 초기 재고 데이터 3개 삽입 완료!");
            } else {
                System.out.println(">>> DB에 이미 데이터가 존재하여 초기 삽입을 건너뛰었습니다.");
            }
        };
    }
}