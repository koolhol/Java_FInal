package com.erpsim.stock.service;

import com.erpsim.stock.domain.Item;
import com.erpsim.stock.domain.Shipment;
import com.erpsim.stock.repository.ShipmentRepository;
import com.erpsim.stock.domain.Stock;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ShipmentService {

    private final ShipmentRepository shipmentRepository;
    private final ItemService itemService;

    @Autowired
    @Lazy
    private StockService stockService;

    // -------------------------------
    // 출하 목록 조회
    // -------------------------------
    public List<Shipment> findAllShipments() {
        return shipmentRepository.findAll();
    }

    // -------------------------------
    // 단일 출하 처리
    // -------------------------------
    @Transactional
    public void processShipment(Long stockId, Integer quantity, String customerName) {
        // 재고 감소
        Stock stock = stockService.getAndDecreaseStock(stockId, quantity);

        // 품목 정보 조회
        Item item = itemService.findItemById(stock.getItemMasterId());

        // 출하 기록 생성
        createShipmentRecord(
                stock.getId(),
                item.getProductCode(),
                item.getProductName(),
                quantity,
                customerName
        );
    }

    // -------------------------------
    // 출하 취소 + 재고 복구
    // -------------------------------
    @Transactional
    public void cancelShipment(Long id) {
        Shipment shipment = shipmentRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("ID " + id + " 출하 기록을 찾을 수 없습니다."));

        // 재고 복구
        stockService.getAndIncreaseStock(shipment.getStockId(), shipment.getShippedQuantity());

        // flush 후 삭제
        shipmentRepository.flush();
        shipmentRepository.delete(shipment);

        System.out.println("출하 취소 완료: ID=" + id + ", Stock ID=" + shipment.getStockId() + ", 복구 수량=" + shipment.getShippedQuantity());
    }

    // -------------------------------
    // 출하 기록 단순 삭제 (재고 복구 X)
    // -------------------------------
    @Transactional
    public void hardDeleteShipment(Long id) {
        if (!shipmentRepository.existsById(id)) {
            throw new EntityNotFoundException("ID " + id + " 출하 기록을 찾을 수 없습니다. 단순 삭제 실패.");
        }
        shipmentRepository.deleteById(id);
        shipmentRepository.flush();
        System.out.println("출하 기록 삭제 완료: ID=" + id);
    }

    // -------------------------------
    // 출하 기록 생성
    // -------------------------------
    @Transactional
    public void createShipmentRecord(
            Long stockId,
            String productCode,
            String productName,
            Integer shipmentQuantity,
            String customerName
    ) {
        Shipment record = Shipment.builder()
                .stockId(stockId)
                .productCode(productCode)
                .productName(productName)
                .shippedQuantity(shipmentQuantity)
                .customerName(customerName)
                .shipmentDate(LocalDateTime.now())
                .build();
        shipmentRepository.save(record);
        shipmentRepository.flush(); // ✅ flush 추가

        System.out.println("출하 기록 생성 완료: Stock ID=" + stockId +
                ", Code=" + productCode +
                ", 수량=" + shipmentQuantity +
                ", 고객=" + customerName);
    }
}
