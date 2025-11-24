// src/main/java/com/erpsim/stock/service/StockService.java (전체 코드)

package com.erpsim.stock.service;

import com.erpsim.stock.domain.Item;
import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.dto.ShipmentRequestDto;
import com.erpsim.stock.dto.StockRequestDto;
import com.erpsim.stock.dto.StockResponseDto;
import com.erpsim.stock.dto.StockUpdateAllRequestDto;
import com.erpsim.stock.repository.StockRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true) // 클래스 레벨의 읽기 전용 트랜잭션
public class StockService {

    private final StockRepository stockRepository;
    private final ItemService itemService;

    // --- Controller에서 호출하는 메서드들 ---

    // 1. 전체 재고 조회 후 DTO 변환
    @Transactional(readOnly = true)
    public List<StockResponseDto> findAllStockDtos() {
        // Item 정보를 함께 가져오기 위해 fetch join 메서드를 호출
        List<Stock> stocks = stockRepository.findAllWithItem();

        // StockResponseDto의 (Stock, Item) 생성자를 사용하도록 변경
        return stocks.stream()
                .map(stock -> new StockResponseDto(stock, stock.getItem()))
                .collect(Collectors.toList());
    }

    // 2. 재고 등록/업데이트 (Controller의 addStock에 대응)
    @Transactional
    public Stock registerOrUpdateStock(StockRequestDto requestDto) {
        // Item 유효성 검사를 수행하고 Item 객체를 확보합니다.
        Item item = itemService.findItemByProductCode(requestDto.getProductCode());

        return stockRepository.findByItemMasterCodeAndWarehouseLocation(
                        requestDto.getProductCode(),
                        requestDto.getWarehouseLocation())
                .map(stock -> {
                    // 재고가 이미 존재하면 수량만 업데이트
                    stock.addQuantity(requestDto.getQuantity());
                    return stockRepository.save(stock);
                })
                // Item 객체를 넘겨 새로운 재고 생성
                .orElseGet(() -> createStock(requestDto, item));
    }

    // 3. 품목 코드로 재고 목록 조회 (Controller의 getStocksByProductCode에 대응)
    @Transactional(readOnly = true)
    public List<StockResponseDto> findStocksByProductCode(String productCode) {
        // 품목 코드의 유효성 확인
        Item item = itemService.findItemByProductCode(productCode);

        // 해당 코드로 재고 목록 조회
        List<Stock> stocks = stockRepository.findByItemMasterCode(productCode);

        // DTO로 변환
        return stocks.stream()
                .map(stock -> new StockResponseDto(stock, item))
                .collect(Collectors.toList());
    }


    // 4. 재고 수량 수정 (StockController의 updateStockQuantity에 대응)
    @Transactional
    public Stock updateStockQuantity(Long id, Integer newQuantity) {
        Stock stock = stockRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("재고 ID " + id + "를 찾을 수 없습니다."));

        if (newQuantity < 0) {
            throw new IllegalArgumentException("재고 수량은 0 미만이 될 수 없습니다.");
        }

        stock.setQuantity(newQuantity);

        return stockRepository.save(stock);
    }


    // 5. 재고 전체 정보 수정 (StockController의 updateAllStockInfo에 대응)
    @Transactional
    public Stock updateAllStockInfo(Long id, StockUpdateAllRequestDto requestDto) {
        Stock stock = stockRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("재고 ID " + id + "를 찾을 수 없습니다."));

        // 품목 유효성 확인
        Item item = itemService.findItemByProductCode(requestDto.getProductCode());

        stock.setItemMasterCode(requestDto.getProductCode());
        stock.setItem(item); // Item 객체도 업데이트
        stock.setQuantity(requestDto.getQuantity());
        stock.setWarehouseLocation(requestDto.getWarehouseLocation());

        return stockRepository.save(stock);
    }

    // 6. 출하 처리 (StockService에는 구현하지 않고 ShipmentService에서 담당)
    // public void processShipment(ShipmentRequestDto requestDto) { ... }

    // 7. 재고 증가 (출하 취소 등)
    @Transactional
    public Stock getAndIncreaseStock(Long stockId, Integer quantity) {
        Stock stock = stockRepository.findById(stockId)
                .orElseThrow(() -> new EntityNotFoundException("재고 ID " + stockId + "를 찾을 수 없습니다."));
        stock.addQuantity(quantity);
        return stockRepository.save(stock);
    }

    // 8. 재고 삭제
    @Transactional
    public void deleteStock(Long id) {
        if (!stockRepository.existsById(id)) {
            throw new EntityNotFoundException("재고 ID " + id + "를 찾을 수 없습니다.");
        }
        stockRepository.deleteById(id);
    }

    // --- 내부 사용 목적 메서드 ---

    // 재고 엔티티 생성
    @Transactional
    public Stock createStock(StockRequestDto requestDto, Item item) {

        if (item == null) {
            throw new IllegalArgumentException("재고 등록을 위한 Item 정보가 누락되었습니다.");
        }

        Stock stock = Stock.builder()
                .item(item)
                .itemMasterCode(requestDto.getProductCode())
                .warehouseLocation(requestDto.getWarehouseLocation())
                .quantity(requestDto.getQuantity())
                .build();
        return stockRepository.save(stock);
    }

    // 재고 감소 (ShipmentService에서 호출됨)
    // 🚨 핵심 수정: @Transactional을 명시적으로 추가하여 쓰기(Write) 작업이 커밋되도록 합니다.
    @Transactional
    public Stock getAndDecreaseStock(Long stockId, Integer quantity) {

        // 1. Null 체크 추가: stockId가 null이면 바로 오류 반환 (The given id must not be null 방지)
        if (stockId == null) {
            throw new IllegalArgumentException("출하 처리 시 재고 항목(Stock) ID는 필수입니다.");
        }

        Stock stock = stockRepository.findById(stockId)
                .orElseThrow(() -> new EntityNotFoundException("재고 ID " + stockId + "를 찾을 수 없습니다."));

        if (stock.getQuantity() < quantity) {
            throw new IllegalArgumentException("재고 수량이 부족합니다: 현재 " + stock.getQuantity() + ", 요청 " + quantity);
        }

        stock.addQuantity(-quantity);
        return stockRepository.save(stock);
    }
}