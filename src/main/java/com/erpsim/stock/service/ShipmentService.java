// 출하 이력 관리 로직
// processShipment 는 재고를 조회하고 수량 검증후 감소시키고 
// createShipmentRecord를 호출하여 출하기록 생성 또한
// deleteShipmentRecordf로 출하 기록을 삭제
package com.erpsim.stock.service;

import com.erpsim.stock.domain.Shipment;
import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.repository.ShipmentRepository;
import com.erpsim.stock.repository.StockRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional(readOnly = true)
public class ShipmentService {

    private final ShipmentRepository shipmentRepository;
    private final StockRepository stockRepository;

    public ShipmentService(ShipmentRepository shipmentRepository, StockRepository stockRepository) {
        this.shipmentRepository = shipmentRepository;
        this.stockRepository = stockRepository;
    }

    @Transactional
    public void createShipmentRecord(
            Long stockId,
            String productCode,
            String productName,
            Integer shippedQuantity,
            String customerName) {

        Shipment shipment = Shipment.builder()
                .stockId(stockId)
                .productCode(productCode)
                .productName(productName)
                .shippedQuantity(shippedQuantity)
                .customerName(customerName)
                .shipmentDate(LocalDateTime.now())
                .build();

        shipmentRepository.save(shipment);
    }

    public List<Shipment> findAllShipments() {
        return shipmentRepository.findAll();
    }

    @Transactional
    public void processShipment(Long stockId, Integer shippedQuantity, String customerName) {
        Optional<Stock> stockOptional = stockRepository.findById(stockId);

        if (stockOptional.isEmpty()) {
            throw new IllegalArgumentException("재고 ID (" + stockId + ")에 해당하는 품목 정보를 찾을 수 없습니다.");
        }

        Stock stock = stockOptional.get();

        if (!StringUtils.hasText(stock.getProductCode()) || !StringUtils.hasText(stock.getProductName())) {
            throw new IllegalArgumentException(
                    "재고 ID " + stockId + "번의 품목 정보(코드/이름)가 데이터베이스에 존재하지 않습니다. Stock 테이블을 확인하세요."
            );
        }

        if (stock.getQuantity() < shippedQuantity) {
            throw new IllegalArgumentException(
                    stock.getProductName() + "의 재고 수량(" + stock.getQuantity() + ")이 부족하여 " + shippedQuantity + "개를 출하할 수 없습니다."
            );
        }

        stock.setQuantity(stock.getQuantity() - shippedQuantity);

        createShipmentRecord(
                stockId,
                stock.getProductCode(),
                stock.getProductName(),
                shippedQuantity,
                customerName
        );
    }


     //출하 기록을 ID로 삭제합니다.

    @Transactional
    public void deleteShipmentRecord(Long shipmentId) {
        shipmentRepository.deleteById(shipmentId);
    }
}