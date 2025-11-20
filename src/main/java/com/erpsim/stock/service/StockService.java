package com.erpsim.stock.service;

import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.dto.ShipmentRequestDto;
import com.erpsim.stock.dto.StockRequestDto;
import com.erpsim.stock.dto.StockUpdateAllRequestDto;
import com.erpsim.stock.repository.StockRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class StockService {

    private final StockRepository stockRepository;
    private final ShipmentService shipmentService;

    public StockService(StockRepository stockRepository, ShipmentService shipmentService) {
        this.stockRepository = stockRepository;
        this.shipmentService = shipmentService;
    }

    // -------------------------------------------------------
    // ⚙️ 재고 기본 관리 메서드
    // -------------------------------------------------------

    @Transactional
    public Stock createStock(StockRequestDto requestDto) {
        Stock newStock = Stock.builder()
                .productCode(requestDto.getProductCode())
                .productName(requestDto.getProductName())
                .quantity(requestDto.getQuantity())
                .warehouseLocation(requestDto.getWarehouseLocation())
                .build();
        return stockRepository.save(newStock);
    }

    public List<Stock> findAllStocks() {
        return stockRepository.findAll();
    }

    // ✅ 단일 재고 조회 (productCode 기준, 첫 번째 항목 반환)
    public Stock findStockByProductCode(String productCode) {
        List<Stock> stockList = stockRepository.findByProductCodeContainingIgnoreCase(productCode);
        if (stockList.isEmpty()) {
            throw new EntityNotFoundException("재고를 찾을 수 없습니다. productCode: " + productCode);
        }
        return stockList.get(0);
    }

    @Transactional
    public Stock updateStockQuantity(Long id, Integer newQuantity) {
        Stock stock = stockRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("ID " + id + " 재고를 찾을 수 없습니다."));
        stock.setQuantity(newQuantity);
        return stockRepository.save(stock);
    }

    @Transactional
    public Stock updateAllStockInfo(Long id, StockUpdateAllRequestDto requestDto) {
        Stock stock = stockRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("ID " + id + " 재고를 찾을 수 없습니다."));
        stock.setProductCode(requestDto.getProductCode());
        stock.setProductName(requestDto.getProductName());
        stock.setQuantity(requestDto.getQuantity());
        stock.setWarehouseLocation(requestDto.getWarehouseLocation());
        return stockRepository.save(stock);
    }

    // -------------------------------------------------------
    // 🚚 출하 처리 관련 메서드
    // -------------------------------------------------------
    @Transactional(readOnly = false)
    public void processShipment(ShipmentRequestDto requestDto) {
        String customerName = requestDto.getCustomerName();

        for (ShipmentRequestDto.ShipmentItemDto item : requestDto.getItems()) {
            Long stockId = item.getId();
            Integer shipmentQuantity = item.getQuantity();

            // 재고 감소 처리
            Stock stock = getAndDecreaseStock(stockId, shipmentQuantity);

            // 출하 기록 저장
            shipmentService.createShipmentRecord(
                    stock.getId(),
                    stock.getProductCode(),
                    stock.getProductName(),
                    shipmentQuantity,
                    customerName
            );
        }
    }

    private Stock getAndDecreaseStock(Long id, Integer shipmentQuantity) {
        Stock stock = stockRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("ID " + id + " 재고를 찾을 수 없습니다."));

        if (stock.getQuantity() < shipmentQuantity) {
            throw new IllegalArgumentException(stock.getProductName() +
                    "의 재고가 부족합니다. 현재 재고: " + stock.getQuantity());
        }

        stock.setQuantity(stock.getQuantity() - shipmentQuantity);
        stockRepository.save(stock);
        stockRepository.flush();

        return stock;
    }

    // -------------------------------------------------------
    @Transactional
    public void deleteStock(Long id) {
        if (!stockRepository.existsById(id)) {
            throw new EntityNotFoundException("ID " + id + " 재고를 찾을 수 없습니다. 삭제 실패.");
        }
        stockRepository.deleteById(id);
    }
}
