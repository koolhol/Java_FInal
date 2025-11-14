package com.erpsim.stock.controller;

import com.erpsim.stock.domain.Stock;
import com.erpsim.stock.dto.StockRequestDto;
import com.erpsim.stock.dto.StockResponseDto;
import com.erpsim.stock.dto.StockUpdateRequestDto;
import com.erpsim.stock.service.StockService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/stock")
public class StockController {

    private final StockService stockService;

    // 생성자 주입
    public StockController(StockService stockService) {
        this.stockService = stockService;
    }

    // --- 1. 재고 등록 (POST) ---
    /**
     * 새로운 재고 품목을 등록합니다.
     */
    @PostMapping
    public ResponseEntity<StockResponseDto> addStock(@RequestBody StockRequestDto requestDto) {

        Stock savedStock = stockService.createStock(requestDto);

        // ResponseDto로 변환하여 반환
        return new ResponseEntity<>(new StockResponseDto(savedStock), HttpStatus.CREATED);
    }

    // --- 2. 전체 재고 조회 (GET) ---
    /**
     * 모든 재고 목록을 조회합니다.
     */
    @GetMapping
    public ResponseEntity<List<StockResponseDto>> getStockList() {

        // 1. Service에서 엔티티 리스트를 가져옵니다.
        List<Stock> stockEntities = stockService.findAllStocks();

        // 2. Stream을 사용하여 엔티티를 응답 DTO로 변환합니다.
        List<StockResponseDto> stocks = stockEntities.stream()
                .map(StockResponseDto::new) // StockResponseDto가 Stock 엔티티를 받는 생성자를 가지고 있어야 합니다.
                .collect(Collectors.toList());

        return ResponseEntity.ok(stocks);
    }

    // --- 3. 재고 수량 수정 (PUT/PATCH) ---
    /**
     * 특정 재고 품목의 수량을 업데이트합니다.
     */
    @PutMapping("/{id}/quantity")
    public ResponseEntity<?> updateStockQuantity(@PathVariable Long id,
                                                 @RequestBody StockUpdateRequestDto requestDto) {
        try {
            // 💡 오류 수정: stockService.createStock 대신,
            //    정상적인 stockService.updateStockQuantity를 호출합니다.
            Stock updatedStock = stockService.updateStockQuantity(id, requestDto.getNewQuantity());

            // ResponseDto로 변환하여 반환
            return ResponseEntity.ok(new StockResponseDto(updatedStock));

        } catch (EntityNotFoundException e) {
            // 해당 ID의 재고가 없을 경우 404 Not Found를 반환
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }
}