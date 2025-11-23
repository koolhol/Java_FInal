package com.erpsim.stock.controller;

import com.erpsim.stock.domain.Item;
import com.erpsim.stock.dto.ItemPriceDTO;
import com.erpsim.stock.service.ItemService;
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

    @Autowired
    public ItemController(ItemService itemService) { this.itemService = itemService; }

    @GetMapping
    public ResponseEntity<List<Item>> getItemList(@RequestParam(required = false) String keyword) {
        return ResponseEntity.ok(itemService.findAllItems(keyword));
    }

    @GetMapping("/code/{productCode}")
    public ResponseEntity<Item> getItemByProductCode(@PathVariable String productCode) {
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
        return ResponseEntity.ok(itemService.getPriceList());
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, String>> handleRuntimeException(RuntimeException e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("message", e.getMessage()));
    }
}
