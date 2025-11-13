package com.erpsim.stock.controller;

import main.java.com.erpsim.stock.domain.Stock;
import main.java.com.erpsim.stock.dto.StockResponseDto;
import main.java.com.erpsim.stock.dto.StockUpdateRequestDto;
import com.erpsim.stock.service.StockService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/stock")
@CrossOrigin(origins = "http://localhost:5173")
public class StockController {

    private final StockService stockService;

    public StockController(StockService stockService) {
        this.stockService = stockService;
    }

    @GetMapping
    public ResponseEntity<List<StockResponseDto>> getStockList() {
        List<StockResponseDto> stocks = stockService.findAllStocks().stream()
                .map(StockResponseDto::from)
                .collect(Collectors.toList());
        return ResponseEntity.ok(stocks);
    }

    @PutMapping("/{id}")
    public ResponseEntity<StockResponseDto> updateStock(
            @PathVariable Long id,
            @RequestBody StockUpdateRequestDto requestDto) {
        Stock updatedStock = stockService.updateStockQuantity(id, requestDto.getNewQuantity());
        return ResponseEntity.ok(StockResponseDto.from(updatedStock));
    }
}
