package com.erpsim.stock.service;

import com.erpsim.stock.domain.Item;
import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.dto.ShipmentRequestDto;
import com.erpsim.stock.dto.StockRequestDto;
import com.erpsim.stock.dto.StockResponseDto;
import com.erpsim.stock.dto.StockUpdateAllRequestDto; // 누락되었을 수 있는 DTO 추가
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
        return stockRepository.findAll().stream()
                .map(StockResponseDto::new)
                .collect(Collectors.toList());
    }

    // 2. 재고 등록/업데이트 (Controller의 addStock에 대응)
    @Transactional
    public Stock registerOrUpdateStock(StockRequestDto requestDto) {
        itemService.findItemByProductCode(requestDto.getProductCode());

        return stockRepository.findByItemMasterCodeAndWarehouseLocation(
                        requestDto.getProductCode(),
                        requestDto.getWarehouseLocation())
                .map(stock -> {
                    stock.addQuantity(requestDto.getQuantity());
                    return stockRepository.save(stock);
                })
                .orElseGet(() -> createStock(requestDto));
    }

    // *** 추가된 메서드: updateStockQuantity(Long, Integer) ***
    // 4. 재고 수량 수정 (StockController의 updateStockQuantity에 대응)
    @Transactional
    public Stock updateStockQuantity(Long id, Integer newQuantity) {
        Stock stock = stockRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("재고 ID " + id + "를 찾을 수 없습니다."));

        if (newQuantity < 0) {
            throw new IllegalArgumentException("재고 수량은 0 미만이 될 수 없습니다.");
        }

        // 수량을 직접 설정하는 setter가 있다고 가정하거나, 기존 수량을 덮어씁니다.
        // 여기서는 직접 quantity 필드를 설정하는 로직을 사용합니다.
        stock.setQuantity(newQuantity);

        return stockRepository.save(stock);
    }
    // ************************************************************

    // 5. 재고 전체 정보 수정 (StockController의 updateAllStockInfo에 대응)
    @Transactional
    public Stock updateAllStockInfo(Long id, StockUpdateAllRequestDto requestDto) {
        Stock stock = stockRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("재고 ID " + id + "를 찾을 수 없습니다."));

        // DTO 필드에 맞게 업데이트 로직 구현 (가정)
        itemService.findItemByProductCode(requestDto.getProductCode()); // 품목 유효성 확인

        stock.setItemMasterCode(requestDto.getProductCode());
        stock.setQuantity(requestDto.getQuantity());
        stock.setWarehouseLocation(requestDto.getWarehouseLocation());

        return stockRepository.save(stock);
    }

    // 6. 출하 처리
    @Transactional
    public void processShipment(ShipmentRequestDto requestDto) {
        // ... (이전에 논의된 processShipment 로직) ...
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
    public Stock createStock(StockRequestDto requestDto) {
        itemService.findItemByProductCode(requestDto.getProductCode());

        Stock stock = Stock.builder()
                .itemMasterCode(requestDto.getProductCode())
                .warehouseLocation(requestDto.getWarehouseLocation())
                .quantity(requestDto.getQuantity())
                .build();
        return stockRepository.save(stock);
    }

    // 재고 감소 (ShipmentService에서 호출됨)
    @Transactional
    public Stock getAndDecreaseStock(Long stockId, Integer quantity) {
        Stock stock = stockRepository.findById(stockId)
                .orElseThrow(() -> new EntityNotFoundException("재고 ID " + stockId + "를 찾을 수 없습니다."));

        if (stock.getQuantity() < quantity) {
            throw new IllegalArgumentException("재고 수량이 부족합니다: 현재 " + stock.getQuantity() + ", 요청 " + quantity);
        }

        stock.addQuantity(-quantity);
        return stockRepository.save(stock);
    }

    // 품목 코드로 재고 목록 조회 (Controller의 getStocksByProductCode에 대응)
    @Transactional(readOnly = true)
    public List<StockResponseDto> findStocksByProductCode(String productCode) {
        Item item = itemService.findItemByProductCode(productCode);
        return stockRepository.findByItemMasterCode(item.getProductCode()).stream()
                .map(StockResponseDto::new)
                .collect(Collectors.toList());
    }

    // ... (Stock 엔티티에 setQuantity() 메서드가 없으면 Stock.java도 수정 필요)
}