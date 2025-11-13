package com.erpsim.stock.service;

import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.repository.StockRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor // final 필드에 대한 생성자 자동 생성
@Transactional(readOnly = true)
public class StockService {

    private final StockRepository stockRepository; // 💡 수정: final 키워드 추가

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

        // 3. 변경된 엔티티 반환 (JPA의 더티 체킹에 의해 자동 반영됨)
        return stock;
    }
}