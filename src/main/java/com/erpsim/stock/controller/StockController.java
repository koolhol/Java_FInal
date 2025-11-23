package com.erpsim.stock.controller;

import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.dto.*;
import com.erpsim.stock.service.StockService;

import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stock")
@RequiredArgsConstructor
public class StockController {

    private final StockService stockService;

    // --- 1. 재고 등록/추가 (POST) - Upsert
    @PostMapping
    // *** 29번째 줄 수정 완료 ***
    // 메서드 이름: saveOrAddStock -> registerOrUpdateStock
    // DTO 타입: StockUpsertRequestDto -> StockRequestDto (일관성 유지를 위해)
    public ResponseEntity<StockResponseDto> addStock(@RequestBody StockRequestDto requestDto) {
        Stock savedStock = stockService.registerOrUpdateStock(requestDto);
        return new ResponseEntity<>(new StockResponseDto(savedStock), HttpStatus.CREATED);
    }

    // --- 2. 전체 재고 조회 (GET)
    @GetMapping
    public ResponseEntity<List<StockResponseDto>> getStockList() {
        List<StockResponseDto> stocks = stockService.findAllStockDtos();
        return ResponseEntity.ok(stocks);
    }

    // --- 3. 단일 재고 조회 (productCode 기준)
    @GetMapping("/code/{productCode}")
    public ResponseEntity<List<StockResponseDto>> getStockByProductCode(@PathVariable String productCode) {
        try {
            List<StockResponseDto> stocks = stockService.findStocksByProductCode(productCode);
            return ResponseEntity.ok(stocks);
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }

    // --- 4. 재고 수량 수정
    @PutMapping("/{id}/quantity")
    public ResponseEntity<?> updateStockQuantity(@PathVariable Long id,
                                                 @RequestBody StockUpdateRequestDto requestDto) {
        try {
            Stock updatedStock = stockService.updateStockQuantity(id, requestDto.getNewQuantity());
            return ResponseEntity.ok(new StockResponseDto(updatedStock));
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    // --- 5. 재고 전체 정보 수정
    @PutMapping("/{id}")
    public ResponseEntity<?> updateAllStockInfo(@PathVariable Long id,
                                                @RequestBody StockUpdateAllRequestDto requestDto) {
        try {
            Stock updatedStock = stockService.updateAllStockInfo(id, requestDto);
            return ResponseEntity.ok(new StockResponseDto(updatedStock));
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    // --- 6. 출하 처리
    @PostMapping("/shipment")
    public ResponseEntity<String> processShipment(@Valid @RequestBody ShipmentRequestDto requestDto) {
        try {
            stockService.processShipment(requestDto);
            return ResponseEntity.ok("출하 처리가 성공적으로 완료되었습니다.");
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("출하 처리 중 오류가 발생했습니다.");
        }
    }

    // --- 7. 출하 취소 (재고 복구)
    @PostMapping("/shipment/cancel")
    public ResponseEntity<String> cancelShipment(@RequestBody ShipmentRequestDto requestDto) {
        try {
            for (ShipmentRequestDto.ShipmentItemDto item : requestDto.getItems()) {
                // 출하 취소 시 재고 수량 증가
                stockService.getAndIncreaseStock(item.getId(), item.getQuantity());
            }
            return ResponseEntity.ok("출하 취소 및 재고 복구 완료");
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("출하 취소 처리 중 오류 발생");
        }
    }

    // --- 8. 재고 삭제
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStock(@PathVariable Long id) {
        try {
            stockService.deleteStock(id);
            return ResponseEntity.noContent().build();
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }
}