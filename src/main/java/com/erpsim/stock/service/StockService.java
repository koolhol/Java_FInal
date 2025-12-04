// src/main/java/com/erpsim/stock/service/StockService.java

package com.erpsim.stock.service;

// 역할: 재고 등록/조회/수정/삭제 및 출하 시 수량 증감 처리

import com.erpsim.stock.entity.Item;
import com.erpsim.stock.entity.Stock;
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
@Transactional(readOnly = true)
public class StockService {

    private final StockRepository stockRepository;
    private final ItemService itemService;

    // --- Controller에서 호출하는 메서드들 ---

    // 1. 전체 재고 조회 후 DTO 변환
    @Transactional(readOnly = true)
    public List<StockResponseDto> findAllStockDtos() {
        // Item 정보를 함께 가져오기 위해 fetch join 메서드를 호출 (repository에 구현되어 있다고 가정)
        List<Stock> stocks = stockRepository.findAllWithItem();

        return stocks.stream()
                .map(stock -> new StockResponseDto(stock, stock.getItem()))
                .collect(Collectors.toList());
    }

    // 2. 재고 등록/업데이트 (Controller의 addStock에 대응)
    @Transactional
    public Stock registerOrUpdateStock(StockRequestDto requestDto) {

        // 🚨 핵심 수정 1: Item ID 유효성 검사 및 Item 객체 확보
        if (requestDto.getItemMasterId() == null) {
            throw new IllegalArgumentException("재고 등록을 위한 Item ID(itemMasterId)는 필수입니다.");
        }

        // ItemService.findById(Long id)를 사용하여 Item 객체 확보
        Item item = itemService.findById(requestDto.getItemMasterId());
        String productCode = item.getProductCode(); // Item에서 ProductCode 추출

        return stockRepository.findByItemMasterCodeAndWarehouseLocation(
                        productCode, // 🚨 추출한 ProductCode 사용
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
            // 이 로직은 registerOrUpdateStock에서 Item을 찾지 못했을 때만 실행되므로, 이 예외는 발생해서는 안 됨.
            throw new IllegalArgumentException("재고 등록을 위한 Item 정보가 누락되었습니다.");
        }

        // Item 엔티티가 확보되었으므로, 안전하게 productCode를 사용
        Stock stock = Stock.builder()
                .item(item)
                .itemMasterCode(item.getProductCode())
                .warehouseLocation(requestDto.getWarehouseLocation())
                .quantity(requestDto.getQuantity())
                .build();
        return stockRepository.save(stock);
    }

    // 재고 감소 (ShipmentService에서 호출됨)
    @Transactional
    public Stock getAndDecreaseStock(Long stockId, Integer quantity) {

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
