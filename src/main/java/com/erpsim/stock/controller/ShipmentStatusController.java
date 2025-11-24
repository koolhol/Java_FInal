// src/main/java/com/erpsim/stock/controller/ShipmentStatusController.java
package com.erpsim.stock.controller;

import com.erpsim.stock.dto.ShipmentStatusDTO;
import com.erpsim.stock.service.ShipmentStatusService;
import lombok.RequiredArgsConstructor; // Lombok을 사용하지 않으면 생성자를 직접 작성
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/shipments/status") // 🚨 프론트엔드의 shipmentApi 경로에 맞게 수정
@RequiredArgsConstructor
public class ShipmentStatusController {

    private final ShipmentStatusService shipmentStatusService;

    /**
     * GET /api/shipments/status : 판매 현황 목록 조회
     */
    @GetMapping
    public ResponseEntity<List<ShipmentStatusDTO>> getShipmentStatusList() {
        List<ShipmentStatusDTO> list = shipmentStatusService.getShipmentStatusList();
        return ResponseEntity.ok(list);
    }

    // 취소 (cancelShipment) 및 삭제 (removeShipmentRecord) 엔드포인트도 여기에 추가되어야 합니다.
}