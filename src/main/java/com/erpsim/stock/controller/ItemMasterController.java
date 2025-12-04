package com.erpsim.stock.controller;

import com.erpsim.stock.entity.ItemMaster;
import com.erpsim.stock.dto.ItemPriceDTO;
import com.erpsim.stock.service.ItemMasterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.persistence.EntityNotFoundException;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/item-master") // ItemMaster 관리 전용 경로
public class ItemMasterController {

    private final ItemMasterService itemMasterService;

    @Autowired
    public ItemMasterController(ItemMasterService itemMasterService) {
        this.itemMasterService = itemMasterService;
    }

    // 1. 전체 목록 조회 (단가표용)
    @GetMapping("/price-list")
    public ResponseEntity<List<ItemPriceDTO>> getPriceList() {
        return ResponseEntity.ok(itemMasterService.getPriceList());
    }

    // 2. 특정 품목 코드 조회 (GET http://localhost:8080/api/item-master/code/A 404 오류 해결)
    @GetMapping("/code/{productCode}")
    public ResponseEntity<ItemMaster> getItemMasterByProductCode(@PathVariable("productCode") String productCode) {
        try {
            ItemMaster master = itemMasterService.findItemMasterByProductCode(productCode);
            return ResponseEntity.ok(master);
        } catch (EntityNotFoundException e) {
            // 품목을 찾을 수 없을 때 404 응답을 반환
            return ResponseEntity.notFound().build();
        }
    }

    // =======================================================
    // *** 제거: ItemMaster는 불변(Read-Only)이므로 CRUD 메서드를 모두 삭제합니다. ***
    // =======================================================
}
