package com.erpsim.stock.service;

import com.erpsim.stock.domain.Item;
import com.erpsim.stock.domain.Shipment;
import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.repository.ShipmentRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ShipmentService {

    private final ShipmentRepository shipmentRepository;
    private final ItemService itemService;
    private final StockService stockService; // StockService 주입

    // 출하 목록 조회
    public List<Shipment> findAllShipments() {
        return shipmentRepository.findAll();
    }

    // 출하 처리
    @Transactional
    public void processShipment(Long stockId, Integer quantity, String customerName) {
        // 32번째 줄: StockService의 getAndDecreaseStock 메서드가 필요합니다. (이전 에러에서 해결됨)
        Stock stock = stockService.getAndDecreaseStock(stockId, quantity);

        // *** 35번째 줄 수정: getItemMasterId() -> getItemMasterCode() 및 findItemById() -> findItemByProductCode()로 변경 ***
        Item item = itemService.findItemByProductCode(stock.getItemMasterCode());

        createShipmentRecord(
                stock.getId(),
                item.getProductCode(),
                item.getProductName(),
                quantity,
                customerName
        );
    }

    // 출하 취소 + 재고 복구
    @Transactional
    public void cancelShipment(Long id) {
        Shipment shipment = shipmentRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("ID " + id + " 출하 기록을 찾을 수 없습니다."));

        stockService.getAndIncreaseStock(shipment.getStockId(), shipment.getShippedQuantity());

        shipmentRepository.flush();
        shipmentRepository.delete(shipment);

        System.out.println("출하 취소 완료: ID=" + id + ", Stock ID=" + shipment.getStockId() +
                ", 복구 수량=" + shipment.getShippedQuantity());
    }

    // 출하 기록 단순 삭제
    @Transactional
    public void hardDeleteShipment(Long id) {
        if (!shipmentRepository.existsById(id)) {
            throw new EntityNotFoundException("ID " + id + " 출하 기록을 찾을 수 없습니다. 단순 삭제 실패.");
        }
        shipmentRepository.deleteById(id);
        shipmentRepository.flush();
    }

    // 출하 기록 생성
    @Transactional
    public void createShipmentRecord(Long stockId, String productCode, String productName,
                                     Integer shipmentQuantity, String customerName) {
        Shipment record = Shipment.builder()
                .stockId(stockId)
                .productCode(productCode)
                .productName(productName)
                .shippedQuantity(shipmentQuantity)
                .customerName(customerName)
                .shipmentDate(LocalDateTime.now())
                .build();
        shipmentRepository.save(record);
        shipmentRepository.flush();
    }
}