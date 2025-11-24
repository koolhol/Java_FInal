package com.erpsim.stock.service;

import com.erpsim.stock.domain.Item;
import com.erpsim.stock.domain.Shipment;
import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.dto.ShipmentResponseDto;
import com.erpsim.stock.dto.ShipmentItemDto;
import com.erpsim.stock.repository.ShipmentRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ShipmentService {

    private final ShipmentRepository shipmentRepository;
    private final ItemService itemService;
    private final StockService stockService;

    // --- 1. 출하 목록 조회 (기존 메서드)
    public List<Shipment> findAllShipments() {
        return shipmentRepository.findAll();
    }

    // --- 2. 출하 현황 목록 조회 (DTO 반환)
    public List<ShipmentResponseDto> getShipmentStatusList() {
        List<Shipment> shipments = shipmentRepository.findAll();
        return shipments.stream()
                .map(ShipmentResponseDto::new)
                .collect(Collectors.toList());
    }

    // --- 3. 출하 처리
    @Transactional
    public void processShipment(String customerName, List<ShipmentItemDto> items) {

        // 1. 전달받은 품목 목록(items)을 순회하며 개별 출하 처리
        for (ShipmentItemDto itemDto : items) {

            Long stockId = itemDto.getStockId();
            Integer quantity = itemDto.getQuantity();

            // 2. 재고 감소 및 재고 정보 조회
            Stock stock = stockService.getAndDecreaseStock(stockId, quantity);

            if (stock.getId() == null) {
                throw new IllegalStateException("출하 처리 중 Stock 엔티티의 ID(Primary Key)가 null 입니다. 재고 등록 로직을 확인하세요.");
            }

            // 3. 품목 정보 조회 (제품명/코드 확인용)
            // 🚨 수정: ItemService를 다시 호출하여 Item 객체를 가져옵니다.
            Item item = itemService.findItemByProductCode(stock.getItemMasterCode());

            // 🚨 수정: Item 객체에서 제품명을 가져옵니다.
            String productName = item.getProductName();

            // 🚨 핵심 수정: 프론트엔드에서 할인가를 반영하여 계산된 판매가(sellingPrice)를 DTO에서 직접 가져옵니다.
            Double finalSellingPrice = itemDto.getSellingPrice();

            // 4. 출하 기록 생성 (판매가 인수 추가)
            createShipmentRecord(
                    stock.getId(),
                    stock.getItemMasterCode(), // Stock 엔티티의 품목 코드를 사용
                    productName,               // ✅ Item 엔티티에서 가져온 제품명을 사용
                    quantity,
                    customerName,
                    finalSellingPrice
            );
        }
    }

    // --- 4. 출하 취소 + 재고 복구 (동일)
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

    // --- 5. 출하 기록 단순 삭제 (동일)
    @Transactional
    public void hardDeleteShipment(Long id) {
        if (!shipmentRepository.existsById(id)) {
            throw new EntityNotFoundException("ID " + id + " 출하 기록을 찾을 수 없습니다. 단순 삭제 실패.");
        }
        shipmentRepository.deleteById(id);
        shipmentRepository.flush();
    }

    // --- 6. 출하 기록 생성 (sellingPrice 인수 추가 및 설정)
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