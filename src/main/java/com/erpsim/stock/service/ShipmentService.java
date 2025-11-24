// src/main/java/com/erpsim/stock/service/ShipmentService.java

package com.erpsim.stock.service;

import com.erpsim.stock.domain.Item;
import com.erpsim.stock.domain.Shipment;
import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.dto.ShipmentItemDto;
import com.erpsim.stock.dto.ShipmentStatusDTO; // 🚨 DTO Import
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
    private final StockService stockService;

    // --- 1. 출하 목록 조회 (기존 메서드 유지)
    public List<Shipment> findAllShipments() {
        return shipmentRepository.findAll();
    }

    // --- 2. 출하 현황 목록 조회 (DTO 반환)
    // 🚨 핵심 수정: Repository의 DTO 조회 메서드를 호출하도록 변경
    public List<ShipmentStatusDTO> getShipmentStatusList() {
        // Repository에서 JOIN과 DTO 매핑을 통해 이미 필요한 모든 정보를 가져옵니다.
        return shipmentRepository.findShipmentStatusList();
    }

    // --- 3. 출하 처리 (기존 코드 유지)
    @Transactional
    public void processShipment(String customerName, List<ShipmentItemDto> items) {

        for (ShipmentItemDto itemDto : items) {

            Long stockId = itemDto.getStockId();
            Integer quantity = itemDto.getQuantity();

            Stock stock = stockService.getAndDecreaseStock(stockId, quantity);

            if (stock.getId() == null) {
                throw new IllegalStateException("출하 처리 중 Stock 엔티티의 ID(Primary Key)가 null 입니다. 재고 등록 로직을 확인하세요.");
            }

            Item item = itemService.findItemByProductCode(stock.getItemMasterCode());

            String productName = item.getProductName();

            Double finalSellingPrice = itemDto.getSellingPrice();

            createShipmentRecord(
                    stock.getId(),
                    stock.getItemMasterCode(),
                    productName,
                    quantity,
                    customerName,
                    finalSellingPrice
            );
        }
    }

    // --- 4. 출하 취소 + 재고 복구 (기존 코드 유지)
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

    // --- 5. 출하 기록 단순 삭제 (기존 코드 유지)
    @Transactional
    public void hardDeleteShipment(Long id) {
        if (!shipmentRepository.existsById(id)) {
            throw new EntityNotFoundException("ID " + id + " 출하 기록을 찾을 수 없습니다. 단순 삭제 실패.");
        }
        shipmentRepository.deleteById(id);
        shipmentRepository.flush();
    }

    // --- 6. 출하 기록 생성 (기존 코드 유지)
    @Transactional
    public void createShipmentRecord(Long stockId, String productCode, String productName,
                                     Integer shipmentQuantity, String customerName,
                                     Double sellingPrice) {
        Shipment record = Shipment.builder()
                .stockId(stockId)
                .productCode(productCode)
                .productName(productName)
                .shippedQuantity(shipmentQuantity)
                .sellingPrice(sellingPrice)
                .customerName(customerName)
                .shipmentDate(LocalDateTime.now())
                .build();
        shipmentRepository.save(record);
        shipmentRepository.flush();
    }
}