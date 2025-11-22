package com.erpsim.stock.service;

import com.erpsim.stock.domain.Item;
import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.dto.ShipmentRequestDto;
import com.erpsim.stock.dto.StockResponseDto;
import com.erpsim.stock.dto.StockUpdateAllRequestDto;
import com.erpsim.stock.dto.StockUpsertRequestDto;
import com.erpsim.stock.repository.StockRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class StockService {

    private final StockRepository stockRepository;
    private final ItemService itemService;

    @Autowired
    @Lazy
    private ShipmentService shipmentService;

    // -------------------------------
    // 재고 Upsert
    // -------------------------------
    @Transactional
    public Stock saveOrAddStock(StockUpsertRequestDto requestDto) {
        Optional<Stock> existingStockOpt =
                stockRepository.findByItemMasterIdAndWarehouseLocation(
                        requestDto.getItemMasterId(), requestDto.getWarehouseLocation());

        Stock stock;

        if (existingStockOpt.isPresent()) {
            stock = existingStockOpt.get();
            stock.addQuantity(requestDto.getQuantity());
        } else {
            stock = Stock.builder()
                    .itemMasterId(requestDto.getItemMasterId())
                    .quantity(requestDto.getQuantity())
                    .warehouseLocation(requestDto.getWarehouseLocation())
                    .build();
        }

        Stock saved = stockRepository.save(stock);
        stockRepository.flush(); // ✅ 즉시 DB 반영
        return saved;
    }

    // -------------------------------
    // 전체 재고 조회 (품목 정보 포함 DTO)
    // -------------------------------
    /**
     * N+1 쿼리 문제 및 UnexpectedRollbackException 방지를 위해 트랜잭션을 사용하지 않음 (Propagation.NOT_SUPPORTED).
     * 만약 Stock과 Item이 Fetch Join으로 한 번에 조회된다면 readOnly=true 트랜잭션 유지 가능.
     */
    @Transactional(readOnly = true, propagation = Propagation.NOT_SUPPORTED) // 👈 롤백 예외 방지
    public List<StockResponseDto> findAllStockDtos() {
        // TODO: N+1 문제 해결을 위해 StockRepository에 findStocksWithItemMaster() 같은 JPQL/HQL JOIN FETCH 메서드를 추가하는 것을 권장합니다.
        // List<Stock> stockEntities = stockRepository.findStocksWithItemMaster();
        List<Stock> stockEntities = stockRepository.findAll(); // 현재는 N+1 문제 발생 가능

        return stockEntities.stream()
                .map(stock -> {
                    StockResponseDto dto = new StockResponseDto(stock);

                    try {
                        // findItemById에서 EntityNotFoundException이 발생해도 현재 메서드 트랜잭션에 영향을 주지 않습니다.
                        Item item = itemService.findItemById(stock.getItemMasterId());
                        dto.setProductCode(item.getProductCode());
                        dto.setProductName(item.getProductName());
                        dto.setModelName(item.getSpec());
                        dto.setUnitOfMeasure(item.getUnit());
                    } catch (EntityNotFoundException e) {
                        // 예외를 잡고 (트랜잭션 롤백 발생 안 함) 기본값으로 대체합니다.
                        dto.setProductCode("미등록");
                        dto.setProductName("품목 불일치 (품목 ID: " + stock.getItemMasterId() + " 삭제됨)");
                        dto.setModelName("N/A");
                        dto.setUnitOfMeasure("N/A");
                    }

                    return dto;
                })
                .collect(Collectors.toList());
    }

    // -------------------------------
    // productCode 기준 재고 조회
    // -------------------------------
    public List<StockResponseDto> findStocksByProductCode(String productCode) {
        Item item = itemService.findItemByProductCode(productCode);
        List<Stock> stockEntities = stockRepository.findByItemMasterId(item.getId());

        return stockEntities.stream()
                .map(stock -> {
                    StockResponseDto dto = new StockResponseDto(stock);
                    dto.setProductCode(item.getProductCode());
                    dto.setProductName(item.getProductName());
                    dto.setModelName(item.getSpec());
                    dto.setUnitOfMeasure(item.getUnit());
                    return dto;
                })
                .collect(Collectors.toList());
    }

    // -------------------------------
    // 단일 재고 조회
    // -------------------------------
    public Stock findStockById(Long id) {
        return stockRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("ID " + id + " 재고를 찾을 수 없습니다."));
    }

    // -------------------------------
    // 재고 수량 업데이트
    // -------------------------------
    @Transactional
    public Stock updateStockQuantity(Long id, Integer newQuantity) {
        Stock stock = findStockById(id);
        stock.setQuantity(newQuantity);
        Stock saved = stockRepository.save(stock);
        stockRepository.flush(); // ✅ flush 추가
        return saved;
    }

    // -------------------------------
    // 재고 전체 정보 업데이트
    // -------------------------------
    @Transactional
    public Stock updateAllStockInfo(Long id, StockUpdateAllRequestDto requestDto) {
        Stock stock = findStockById(id);

        if (requestDto.getItemMasterId() != null) {
            stock.setItemMasterId(requestDto.getItemMasterId());
        }

        stock.setQuantity(requestDto.getQuantity());
        stock.setWarehouseLocation(requestDto.getWarehouseLocation());

        Stock saved = stockRepository.save(stock);
        stockRepository.flush(); // ✅ flush 추가
        return saved;
    }

    // -------------------------------
    // 출하 처리
    // -------------------------------
    @Transactional
    public void processShipment(ShipmentRequestDto requestDto) {
        String customerName = requestDto.getCustomerName();

        for (ShipmentRequestDto.ShipmentItemDto item : requestDto.getItems()) {
            Long stockId = item.getId();
            Integer shipmentQuantity = item.getQuantity();

            Stock stock = getAndDecreaseStock(stockId, shipmentQuantity);
            Item itemEntity = itemService.findItemById(stock.getItemMasterId());

            shipmentService.createShipmentRecord(
                    stock.getId(),
                    itemEntity.getProductCode(),
                    itemEntity.getProductName(),
                    shipmentQuantity,
                    customerName
            );
        }
    }

    // -------------------------------
    // 출하 시 재고 감소
    // -------------------------------
    @Transactional
    public Stock getAndDecreaseStock(Long id, Integer shipmentQuantity) {
        Stock stock = findStockById(id);

        if (stock.getQuantity() < shipmentQuantity) {
            throw new IllegalArgumentException("재고 ID " + stock.getId() +
                    "의 재고가 부족합니다. 현재 재고: " + stock.getQuantity());
        }

        stock.setQuantity(stock.getQuantity() - shipmentQuantity);
        Stock saved = stockRepository.save(stock);
        stockRepository.flush(); // ✅ flush 추가
        return saved;
    }

    // -------------------------------
    // 출하 취소 시 재고 증가
    // -------------------------------
    @Transactional
    public Stock getAndIncreaseStock(Long id, Integer quantity) {
        Stock stock = findStockById(id);

        stock.addQuantity(quantity);
        Stock saved = stockRepository.save(stock);
        stockRepository.flush(); // ✅ flush 추가
        return saved;
    }

    // -------------------------------
    // 재고 삭제
    // -------------------------------
    @Transactional
    public void deleteStock(Long id) {
        if (!stockRepository.existsById(id)) {
            throw new EntityNotFoundException("ID " + id + " 재고를 찾을 수 없습니다. 삭제 실패.");
        }
        stockRepository.deleteById(id);
        stockRepository.flush(); // ✅ flush 추가
    }
}