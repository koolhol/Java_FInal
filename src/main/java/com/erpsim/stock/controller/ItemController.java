// src/main/java/com/example/erp/controller/ItemController.java

package com.erpsim.stock.controller; // 🚨 패키지 경로 수정

import com.erpsim.stock.domain.Item;         // 🚨 경로 수정
import com.erpsim.stock.service.ItemService; // 🚨 경로 수정
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

// 🚨 CORS 문제 해결을 위한 설정 (프론트엔드 서버 포트 3000 가정)
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/item") // 🚨 프론트엔드에서 요청하는 기본 경로
public class ItemController {

    private final ItemService itemService;

    @Autowired
    public ItemController(ItemService itemService) {
        this.itemService = itemService;
    }

    /** 1. 품목 목록 조회 및 검색 (GET /api/item?keyword=...) */
    @GetMapping
    public ResponseEntity<List<Item>> getItemList(@RequestParam(required = false) String keyword) {
        List<Item> items = itemService.findAllItems(keyword);
        return ResponseEntity.ok(items);
    }

    /** 2. 품목 코드로 상세 조회 (GET /api/item/code/{productCode}) */
    // StockForm.jsx의 getItemByProductCode()에 대응
    @GetMapping("/code/{productCode}")
    public ResponseEntity<Item> getItemByProductCode(@PathVariable String productCode) {
        try {
            Item item = itemService.findItemByProductCode(productCode);
            return ResponseEntity.ok(item);
        } catch (RuntimeException e) {
            // 품목을 찾을 수 없을 때 404 Not Found 응답
            return ResponseEntity.notFound().build();
        }
    }

    /** 3. 신규 품목 등록 (POST /api/item) */
    // itemApi.js의 addItem()에 대응
    @PostMapping
    public ResponseEntity<Item> createItem(@RequestBody Item item) {
        try {
            Item createdItem = itemService.createItem(item);
            return new ResponseEntity<>(createdItem, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            // 중복 등의 오류 발생 시 400 Bad Request 응답
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    /** 4. 품목 수정 (PUT /api/item/{productCode}) */
    // itemApi.js의 updateItem()에 대응 (URL에 productCode 사용)
    @PutMapping("/{productCode}")
    public ResponseEntity<Item> updateItem(@PathVariable String productCode, @RequestBody Item updatedItem) {
        try {
            Item result = itemService.updateItem(productCode, updatedItem);
            return ResponseEntity.ok(result);
        } catch (RuntimeException e) {
            // 품목을 찾을 수 없거나 기타 오류 시 400/404 응답
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    /** 5. 품목 삭제 (DELETE /api/item/{productCode}) */
    // itemApi.js의 deleteItem()에 대응
    @DeleteMapping("/{productCode}")
    public ResponseEntity<Void> deleteItem(@PathVariable String productCode) {
        try {
            itemService.deleteItem(productCode);
            return ResponseEntity.noContent().build(); // 204 No Content
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    // 🚨 예외 처리 핸들러 (전역 처리 예시)
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, String>> handleRuntimeException(RuntimeException e) {
        // 클라이언트에게 오류 메시지를 JSON 형태로 전달
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("message", e.getMessage()));
    }
}