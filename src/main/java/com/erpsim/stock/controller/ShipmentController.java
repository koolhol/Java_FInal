// src/main/java/com/erpsim/stock/controller/ShipmentController.java

package com.erpsim.stock.controller;

import com.erpsim.stock.domain.Shipment;
import com.erpsim.stock.dto.ShipmentRequestDto;
import com.erpsim.stock.dto.ShipmentResponseDto;
import com.erpsim.stock.service.ShipmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/shipments")
public class ShipmentController {

    private final ShipmentService shipmentService;

    public ShipmentController(ShipmentService shipmentService) {
        this.shipmentService = shipmentService;
    }

    // ---------------- GET: 출하 목록 조회
    @GetMapping
    public ResponseEntity<List<ShipmentResponseDto>> getShipmentList() {
        List<Shipment> shipmentEntities = shipmentService.findAllShipments();
        List<ShipmentResponseDto> responseDtos = shipmentEntities.stream()
                .map(ShipmentResponseDto::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(responseDtos);
    }

    // ---------------- POST: 출하 처리
    @PostMapping
    public ResponseEntity<String> createShipment(@RequestBody ShipmentRequestDto requestDto) {

        try {
            requestDto.getItems().forEach(item -> {
                shipmentService.processShipment(
                        item.getId(),
                        item.getQuantity(),
                        requestDto.getCustomerName()
                );
            });

            return ResponseEntity.ok("출하가 정상 처리되었습니다.");

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body("출하 처리 실패: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("출하 처리 중 오류가 발생했습니다.");
        }
    }

    /**
     * 🚨 신규 추가: 출하 기록 삭제 엔드포인트
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteShipment(@PathVariable Long id) {
        try {
            shipmentService.deleteShipmentRecord(id);
            return ResponseEntity.ok(id + "번 출하 기록이 삭제되었습니다.");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("출하 기록 삭제 실패: " + e.getMessage());
        }
    }
}