// src/main/java/com/erpsim/stock/controller/ShipmentController.java

package com.erpsim.stock.controller;

// 역할: 출하(판매) 상태 조회 및 출하/취소/삭제 처리 API 제공

import com.erpsim.stock.dto.ShipmentRequestDto;
import com.erpsim.stock.dto.ShipmentStatusDTO;
import com.erpsim.stock.service.ShipmentService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shipments")
public class ShipmentController {

    private final ShipmentService shipmentService;

    public ShipmentController(ShipmentService shipmentService) {
        this.shipmentService = shipmentService;
    }

    @GetMapping("/status")
    public ResponseEntity<List<ShipmentStatusDTO>> getShipmentStatusList(
            @RequestParam(value = "keyword", required = false, defaultValue = "") String keyword
    ) {
        // 렉 방지를 위해 검색어 없으면 빈 리스트 반환
        if (keyword == null || keyword.trim().isEmpty()) {
            return ResponseEntity.ok(List.of());
        }

        return ResponseEntity.ok(shipmentService.getShipmentStatusList(keyword.trim()));
    }

    @PostMapping
    public ResponseEntity<String> createShipment(@RequestBody ShipmentRequestDto requestDto) {
        try {
            shipmentService.processShipment(requestDto.getCustomerName(), requestDto.getItems());
            return ResponseEntity.ok("출하가 정상 처리되었습니다.");
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(404).body("출하 처리 실패 (원본 없음): " + e.getMessage());
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(400).body("출하 처리 실패 (유효성 검증 실패): " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("출하 처리 중 오류가 발생했습니다: " + e.getMessage());
        }
    }

    @PostMapping("/{id}/cancel")
    public ResponseEntity<String> cancelShipment(@PathVariable Long id) {
        try {
            shipmentService.cancelShipment(id);
            return ResponseEntity.ok(id + "번 출하 기록이 취소되고 재고가 복구되었습니다.");
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(404).body("취소 실패: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("취소 처리 중 오류가 발생했습니다.");
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteShipment(@PathVariable Long id) {
        try {
            shipmentService.hardDeleteShipment(id);
            return ResponseEntity.ok(id + "번 출하 기록이 DB에서 삭제되었습니다.");
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(404).body("삭제 실패: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("출하 기록 삭제 실패: " + e.getMessage());
        }
    }
}
