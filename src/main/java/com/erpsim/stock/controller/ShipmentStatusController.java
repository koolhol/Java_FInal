//package com.erpsim.stock.controller;
//
//import com.erpsim.stock.dto.ShipmentStatusDTO;
//import com.erpsim.stock.service.ShipmentStatusService;
//import lombok.RequiredArgsConstructor;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//import java.util.List;
//
//@RestController
//@RequestMapping("/api/shipments/status")
//@RequiredArgsConstructor
//public class ShipmentStatusController {
//
//    private final ShipmentStatusService shipmentStatusService;
//
//    /** GET /api/shipments/status?keyword=xxx */
//    @GetMapping
//    public ResponseEntity<List<ShipmentStatusDTO>> getShipmentStatusList(
//            @RequestParam(required = false) String keyword
//    ) {
//        List<ShipmentStatusDTO> list = shipmentStatusService.getShipmentStatusList(keyword);
//        return ResponseEntity.ok(list);
//    }
//}
