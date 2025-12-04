//구매 주문 생성 및 목록 조회기능 제공

package com.erpsim.stock.controller;

// 역할: 발주 생성 및 발주 목록 조회를 제공하는 API

import com.erpsim.stock.entity.PurchaseOrder;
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

        List<PurchaseOrderResponseDto> response = orders.stream()
                .map(PurchaseOrderResponseDto::new)
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    // 2. 새로운 구매 주문 생성 (POST)
    @PostMapping
    public ResponseEntity<PurchaseOrderResponseDto> createPurchaseOrder(@RequestBody PurchaseOrderRequestDto requestDto) {
        if (requestDto.getSupplier() == null || requestDto.getItemName() == null || requestDto.getQuantity() == null) {
            return ResponseEntity.badRequest().build();
        }

        PurchaseOrder newOrder = orderService.createPurchaseOrder(requestDto);

        PurchaseOrderResponseDto response = new PurchaseOrderResponseDto(newOrder);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
