package com.erpsim.stock.controller;

import com.erpsim.stock.dto.ShipmentRequestDto;
import com.erpsim.stock.dto.ShipmentResponseDto;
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

    @GetMapping
    public ResponseEntity<List<ShipmentResponseDto>> getShipmentList() {
        return ResponseEntity.ok(shipmentService.getShipmentStatusList());
    }

    @PostMapping
    public ResponseEntity<String> createShipment(@RequestBody ShipmentRequestDto requestDto) {
        try {
            shipmentService.processShipment(requestDto.getCustomerName(), requestDto.getItems());
            return ResponseEntity.ok("출하가 정상 처리되었습니다.");
        } catch (EntityNotFoundException e) {
            // 품목이나 재고를 찾지 못했을 때 404를 반환하도록 추가
            return ResponseEntity.status(404).body("출하 처리 실패 (자원 없음): " + e.getMessage());
        } catch (IllegalArgumentException e) {
            // 재고 부족 등의 유효성 검사 실패 시 400을 반환하도록 추가
            return ResponseEntity.status(400).body("출하 처리 실패 (유효하지 않은 요청): " + e.getMessage());
        } catch (Exception e) {
            // 🚨 최종 오류 메시지를 클라이언트에게 전달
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