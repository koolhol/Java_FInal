//출하 처리 요청


package com.erpsim.stock.controller;

import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.dto.*;
import com.erpsim.stock.service.StockService;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/stock")
public class StockController {

    private final StockService stockService;

    public StockController(StockService stockService) {
        this.stockService = stockService;
    }

    // --- 1. 재고 등록 (POST)
    @PostMapping
    public ResponseEntity<StockResponseDto> addStock(@RequestBody StockRequestDto requestDto) {
        Stock savedStock = stockService.createStock(requestDto);
        return new ResponseEntity<>(new StockResponseDto(savedStock), HttpStatus.CREATED);
    }

    // --- 2. 전체 재고 조회 (GET)
    @GetMapping
    public ResponseEntity<List<StockResponseDto>> getStockList() {
        List<Stock> stockEntities = stockService.findAllStocks();
        List<StockResponseDto> stocks = stockEntities.stream()
                .map(StockResponseDto::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(stocks);
    }

    // --- 3. 단일 재고 조회 (productCode 기준)
    @GetMapping("/code/{productCode}")
    public ResponseEntity<StockResponseDto> getStockByProductCode(@PathVariable String productCode) {
        try {
            Stock stock = stockService.findStockByProductCode(productCode);
            return ResponseEntity.ok(new StockResponseDto(stock));
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }
    }

    // --- 4. 재고 수량 수정 (PUT / PATCH)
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

    // --- 5. 재고 전체 정보 수정 (PUT)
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

    // --- 6. 출하 처리 (POST /shipment)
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
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("출하 처리 중 오류가 발생했습니다.");
        }
    }

    // --- 7. 재고 삭제 (DELETE)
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
