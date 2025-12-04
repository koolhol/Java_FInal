package com.erpsim.stock.controller;

// 역할: 품목(상품) 조회·등록·수정·삭제 API 제공

import com.erpsim.stock.entity.Item;
import com.erpsim.stock.dto.ItemPriceDTO;
import com.erpsim.stock.service.ItemService;
import com.erpsim.stock.service.ItemMasterService; // *** 추가: ItemMasterService 임포트 ***
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/item")
public class ItemController {

    private final ItemService itemService;
    private final ItemMasterService itemMasterService; // *** 추가: ItemMasterService 필드 선언 ***

    @Autowired
    // *** 수정: ItemMasterService 주입받도록 생성자 변경 ***
    public ItemController(ItemService itemService, ItemMasterService itemMasterService) {
        this.itemService = itemService;
        this.itemMasterService = itemMasterService;
    }

    @GetMapping
    public ResponseEntity<List<Item>> getItemList(
            @RequestParam(value = "keyword", required = false, defaultValue = "") String keyword
    ) {
        return ResponseEntity.ok(itemService.findAllItems(keyword));
    }

    @GetMapping("/code/{productCode}")
    public ResponseEntity<Item> getItemByProductCode(@PathVariable("productCode") String productCode) {
        try {
            return ResponseEntity.ok(itemService.findItemByProductCode(productCode));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public ResponseEntity<Item> createItem(@RequestBody Item item) {
        try {
            return new ResponseEntity<>(itemService.createItem(item), HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @PutMapping("/{productCode}")
    public ResponseEntity<Item> updateItem(@PathVariable String productCode, @RequestBody Item updatedItem) {
        try {
            return ResponseEntity.ok(itemService.updateItem(productCode, updatedItem));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @DeleteMapping("/{productCode}")
    public ResponseEntity<Void> deleteItem(@PathVariable String productCode) {
        try {
            itemService.deleteItem(productCode);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @GetMapping("/price-list")
    public ResponseEntity<List<ItemPriceDTO>> getItemPriceList() {
        // *** 수정: ItemService 대신 ItemMasterService의 getPriceList 호출 ***
        return ResponseEntity.ok(itemMasterService.getPriceList());
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, String>> handleRuntimeException(RuntimeException e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("message", e.getMessage()));
    }
}
