// src/main/java/com/erpsim/stock/service/StockService.java

package com.erpsim.stock.service;

import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.repository.StockRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true) // 읽기 전용 트랜잭션 기본 설정
public class StockService {

    private StockRepository stockRepository;

    /**
     * 전체 재고 목록 조회 (GET 요청 처리용)
     */
    public List<Stock> findAllStocks() {
        return stockRepository.findAll();
    }

    /**
     * 특정 재고 수량 업데이트 (PUT 요청 처리용)
     */
    @Transactional // 쓰기 작업이므로 별도 트랜잭션 필요
    public Stock updateStockQuantity(Long id, Integer newQuantity) {
        // 1. 재고 ID로 엔티티를 찾습니다. 없으면 예외 발생
        Stock stock = stockRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("재고 ID를 찾을 수 없습니다: " + id));

        // 2. 엔티티 내부의 비즈니스 로직(updateQuantity)을 호출
        stock.updateQuantity(newQuantity);

        // save를 명시적으로 호출할 필요는 없으나, 가독성을 위해 호출하는 경우도 많음
        // stockRepository.save(stock); 

        // 3. 변경된 엔티티 반환
        return stock;
    }
}