package com.erpsim.stock.controller;

import com.erpsim.stock.domain.PurchaseOrder;
import com.erpsim.stock.dto.PurchaseOrderRequestDto;
import com.erpsim.stock.dto.PurchaseOrderResponseDto;
import com.erpsim.stock.service.PurchaseOrderService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/stock/purchase-orders")
public class PurchaseOrderController {

    private final PurchaseOrderService orderService;

    public PurchaseOrderController(PurchaseOrderService orderService) {
        this.orderService = orderService;
    }

    // 1. 모든 구매 주문 목록 조회 (GET)
    @GetMapping
    public ResponseEntity<List<PurchaseOrderResponseDto>> getPurchaseOrders() {
        List<PurchaseOrder> orders = orderService.findAllPurchaseOrders();

        // Domain 객체를 Response DTO로 변환
        List<PurchaseOrderResponseDto> response = orders.stream()
                .map(PurchaseOrderResponseDto::new)
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    // 2. 새로운 구매 주문 생성 (POST)
    // 🚨 @RequestBody가 올바르게 사용되어 Content-Type: application/json을 기대합니다.
    @PostMapping
    public ResponseEntity<PurchaseOrderResponseDto> createPurchaseOrder(@RequestBody PurchaseOrderRequestDto requestDto) {
        // 유효성 검사 (필요에 따라 추가)
        if (requestDto.getSupplier() == null || requestDto.getItemName() == null || requestDto.getQuantity() == null) {
            return ResponseEntity.badRequest().build();
        }

        PurchaseOrder newOrder = orderService.createPurchaseOrder(requestDto);

        // 생성된 Domain 객체를 Response DTO로 변환
        PurchaseOrderResponseDto response = new PurchaseOrderResponseDto(newOrder);

        // HTTP 201 Created 상태와 함께 응답
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}