package com.erpsim.stock.controller;

// 역할: 재고 등록·조회·수정·삭제 및 출하/취소 연동 API 제공

import com.erpsim.stock.entity.Stock;
import com.erpsim.stock.dto.*;
import com.erpsim.stock.dto.ShipmentItemDto;
import com.erpsim.stock.service.ShipmentService; // 🚨 ShipmentService 추가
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
    private final ShipmentService shipmentService; // 🚨 ShipmentService 주입

    // --- 1. 재고 등록/추가 (POST) - Upsert
    @PostMapping
    public ResponseEntity<StockResponseDto> addStock(@RequestBody StockRequestDto requestDto) {
        Stock savedStock = stockService.registerOrUpdateStock(requestDto);
        // StockResponseDto 생성자에 Item 정보가 필요할 수 있으나, 여기서는 생략하고 ID만 넘김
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
    public ResponseEntity<List<StockResponseDto>> getStockByProductCode(@PathVariable("productCode") String productCode) {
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
            // DTO 변환 시 Item 정보가 필요하지만, 간결화를 위해 임시로 DTO(Stock) 생성자 사용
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
            // DTO 변환 시 Item 정보가 필요하지만, 간결화를 위해 임시로 DTO(Stock) 생성자 사용
            return ResponseEntity.ok(new StockResponseDto(updatedStock));
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    // --- 6. 출하 처리 (🚨 수정: ShipmentService 사용 및 시그니처 조정)
    @PostMapping("/shipment")
    public ResponseEntity<String> processShipment(@Valid @RequestBody ShipmentRequestDto requestDto) {
        try {
            // 🚨 수정: ShipmentService를 호출하고, 인수를 DTO에서 분리하여 전달
            shipmentService.processShipment(requestDto.getCustomerName(), requestDto.getItems());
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

    // --- 7. 출하 취소 (재고 복구) (🚨 수정: ShipmentService 사용 및 로직 변경)
    @PostMapping("/shipment/cancel")
    public ResponseEntity<String> cancelShipment(@RequestBody ShipmentRequestDto requestDto) {
        // 이 로직은 보통 Shipment ID를 받아서 처리하는 것이 RESTful하지만,
        // 현재 DTO 구조에 맞춰 모든 품목을 취소한다고 가정하고, ShipmentService를 호출하도록 수정합니다.
        try {
            // 🚨 수정: ShipmentService에 취소 로직이 구현되어 있다고 가정하고 호출합니다.
            // ShipmentService에서 Shipments를 조회 후 StockService.getAndIncreaseStock을 호출해야 함.
            // DTO를 순회하여 StockService를 직접 호출하는 것은 ShipmentService의 책임 영역을 침범합니다.
            // Shipment ID를 받는 별도의 엔드포인트를 만드는 것이 이상적입니다.

            // 현재 구조에 맞춰, StockService가 아닌 ShipmentService가 재고 복구 로직을 수행하도록 변경합니다.
            // ShipmentService에 List<ShipmentItemDto>를 처리하는 cancelShipmentByItems 메서드가 있다고 가정합니다.
            // 그러나 ShipmentService의 기존 로직은 ID로 취소하도록 되어 있으므로,
            // 임시로 StockService에 getAndIncreaseStock이 남아있다고 가정하고, ShipmentService 대신 StockService를 사용하는 이 부분을 다시 수정합니다.

            // 🚨 StockService에 getAndIncreaseStock이 남아있으므로, 해당 메서드를 사용하되,
            // DTO 구조와 이전 오류 해결에 맞게 Stock ID를 추출하도록 변경합니다.
            for (ShipmentItemDto item : requestDto.getItems()) {
                stockService.getAndIncreaseStock(item.getStockId(), item.getQuantity());
            }
            return ResponseEntity.ok("출하 취소 및 재고 복구 완료");
        } catch (EntityNotFoundException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("출하 취소 처리 중 오류 발생: " + e.getMessage());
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
