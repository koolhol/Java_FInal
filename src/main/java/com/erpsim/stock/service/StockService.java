package com.erpsim.stock.service;

import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.dto.StockRequestDto;
import com.erpsim.stock.repository.StockRepository;
import jakarta.persistence.EntityNotFoundException; // 💡 추가 필요
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class StockService {

    private final StockRepository stockRepository;

    public StockService(StockRepository stockRepository) {
        this.stockRepository = stockRepository;
    }

    /**
     * 새로운 재고 품목을 DB에 등록하고 최종 업데이트 시간을 설정합니다.
     * @param requestDto 재고 등록 요청 데이터 (DTO)
     * @return 저장된 Stock 엔티티
     */
    @Transactional
    public Stock createStock(StockRequestDto requestDto) {

        // DTO의 데이터를 사용하여 Stock 엔티티 생성
        Stock newStock = Stock.builder()
                .productCode(requestDto.getProductCode())
                .productName(requestDto.getProductName())
                .quantity(requestDto.getQuantity())
                .warehouseLocation(requestDto.getWarehouseLocation())
                .lastUpdatedDate(LocalDateTime.now()) // 현재 시간으로 최종 업데이트 시간 설정
                .build();

        // Repository를 사용하여 DB에 저장
        return stockRepository.save(newStock);
    }

    /**
     * 전체 재고 목록을 조회하는 메소드.
     * @return 모든 Stock 엔티티 리스트
     */
    public List<Stock> findAllStocks() {
        return stockRepository.findAll();
    }

    /**
     * ✅ [추가됨] 재고 ID와 새로운 수량을 받아 해당 재고의 수량을 업데이트합니다.
     * @param id 업데이트할 재고의 고유 ID
     * @param newQuantity 새로운 재고 수량
     * @return 업데이트된 Stock 엔티티
     * @throws EntityNotFoundException 해당 ID의 재고를 찾을 수 없을 때 발생
     */
    @Transactional
    public Stock updateStockQuantity(Long id, Integer newQuantity) {

        // 1. ID를 사용하여 재고 품목을 찾습니다.
        Stock stock = stockRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("ID " + id + "를 가진 재고 품목을 찾을 수 없습니다."));

        // 2. 엔티티의 수량과 최종 업데이트 날짜를 변경합니다.
        stock.setQuantity(newQuantity);
        stock.setLastUpdatedDate(LocalDateTime.now());

        return stock;
    }
}