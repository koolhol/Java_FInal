package com.erpsim.stock.service;

import com.erpsim.stock.domain.Item;
import com.erpsim.stock.domain.ItemMaster;
import com.erpsim.stock.dto.ItemPriceDTO;
import com.erpsim.stock.repository.ItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import jakarta.persistence.EntityNotFoundException;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ItemService {

    private final ItemRepository itemRepository;
    private final ItemMasterService itemMasterService;

    // 🚨 1. ID로 Item을 조회하는 메서드 추가 (StockService/ShipmentService에서 FK 검증 및 설정에 사용)
    public Item findById(Long id) {
        return itemRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Item ID " + id + "를 찾을 수 없습니다."));
    }

    // 2. 품목 코드로 Item을 조회하는 기존 메서드 (예외 메시지 명확)
    public Item findItemByProductCode(String productCode) {
        return itemRepository.findByProductCode(productCode)
                .orElseThrow(() -> new EntityNotFoundException("품목 코드 " + productCode + "를 찾을 수 없습니다."));
    }

    public List<Item> findAllItems(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return itemRepository.findAll();
        }
        return itemRepository.findByProductNameContainingIgnoreCaseOrProductCodeContainingIgnoreCase(keyword, keyword);
    }

    @Transactional
    public Item createItem(Item item) {
        // 1. 품목 코드 필수 검사
        if (item.getProductCode() == null || item.getProductCode().trim().isEmpty()) {
            throw new IllegalArgumentException("품목 코드는 필수 항목입니다.");
        }

        // 2. ItemMaster 유효성 검사 및 데이터 조회
        ItemMaster master = null;
        try {
            master = itemMasterService.findItemMasterByProductCode(item.getProductCode());
        } catch (EntityNotFoundException e) {
            throw new IllegalArgumentException("기준 단가표(ItemMaster)에 존재하지 않는 품목 코드입니다: " + item.getProductCode());
        }

        // 3. Item 테이블 중복 저장 방지
        if (itemRepository.findByProductCode(item.getProductCode()).isPresent()) {
            throw new IllegalArgumentException("이미 재고/판매 품목으로 등록된 코드입니다: " + item.getProductCode());
        }

        // 4. ItemMaster의 기준 정보를 Item 객체에 복사 및 필수 필드 설정

        // 4-1. ItemMaster로부터 복사하는 필드
        item.setProductName(master.getProductName());
        item.setBrand(master.getBrand());
        item.setCostPrice(master.getCostPrice());
        item.setSalePrice(master.getSalePrice());

        // 4-2. 재고/판매 품목 고유의 필수 필드 유효성 검사 (ItemMaster에서 복사하지 않는 필수 필드)
        // ItemMaster에 ID가 없으므로 ItemMasterId 설정 로직은 없습니다.

        if (item.getUnit() == null || item.getUnit().trim().isEmpty()) {
            throw new IllegalArgumentException("재고 품목의 단위(unit)는 필수 항목입니다.");
        }
        if (item.getBaseWarehouse() == null || item.getBaseWarehouse().trim().isEmpty()) {
            throw new IllegalArgumentException("재고 품목의 기본 창고(baseWarehouse)는 필수 항목입니다.");
        }

        // 5. 저장
        return itemRepository.save(item);
    }

    @Transactional
    public Item updateItem(String productCode, Item updatedItem) {
        Item existing = findItemByProductCode(productCode);

        // 재고/판매 관리를 위한 Item의 고유 필드만 업데이트
        existing.setSpec(updatedItem.getSpec());
        existing.setUnit(updatedItem.getUnit());
        existing.setBaseWarehouse(updatedItem.getBaseWarehouse());

        return itemRepository.save(existing);
    }

    @Transactional
    public void deleteItem(String productCode) {
        Item item = findItemByProductCode(productCode);
        itemRepository.delete(item);
    }

    public List<ItemPriceDTO> getPriceList() {
        return itemRepository.findAll().stream()
                .map(item -> new ItemPriceDTO(
                        item.getProductCode(),
                        item.getProductName(),
                        item.getBrand(),
                        item.getCostPrice(),
                        item.getSalePrice()
                ))
                .collect(Collectors.toList());
    }
}