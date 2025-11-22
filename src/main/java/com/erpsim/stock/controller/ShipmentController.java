// src/main/java/com/erpsim/stock/controller/ShipmentController.java
package com.erpsim.stock.controller;

import com.erpsim.stock.domain.Shipment;
import com.erpsim.stock.dto.ShipmentRequestDto;
import com.erpsim.stock.dto.ShipmentResponseDto;
import com.erpsim.stock.service.ShipmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.persistence.EntityNotFoundException;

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
        // ShipmentService는 isDeleted=false인 항목만 반환해야 합니다. (현재는 물리적 삭제 방식이므로 findAll만 사용)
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
     * ✅ [신규] 거래 취소 엔드포인트: 재고 복구 및 취소 상태로 변경 (물리적 삭제)
     */
    @PostMapping("/{id}/cancel")
    public ResponseEntity<String> cancelShipment(@PathVariable Long id) {
        try {
            // ShipmentService의 cancelShipment는 현재 재고 복구 후 물리적 삭제를 수행함.
            shipmentService.cancelShipment(id);
            return ResponseEntity.ok(id + "번 출하 기록이 성공적으로 취소되고 재고가 복구되었습니다.");
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(404).body("취소 실패: " + e.getMessage());
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body("취소 실패: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("취소 처리 중 오류가 발생했습니다.");
        }
    }

    /**
     * ✅ [수정] 단순 삭제 엔드포인트: 물리적 삭제
     * 오류 해결: softDeleteShipment를 hardDeleteShipment로 변경
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteShipment(@PathVariable Long id) {
        try {
            // 🚨 [수정된 부분] hardDeleteShipment 호출
            shipmentService.hardDeleteShipment(id);
            return ResponseEntity.ok(id + "번 출하 기록이 DB에서 영구 삭제되었습니다.");
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(404).body("삭제 실패: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("출하 기록 삭제 실패: " + e.getMessage());
        }
    }
}