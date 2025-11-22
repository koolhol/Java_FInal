// src/main/java/com/erpsim/stock/service/ItemService.java (수정)

package com.erpsim.stock.service;

import com.erpsim.stock.domain.Item;
import com.erpsim.stock.repository.ItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import jakarta.persistence.EntityNotFoundException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ItemService {

    private final ItemRepository itemRepository;

    // --- 기존 조회 및 등록/수정 메서드 유지 ---

    public Item findItemById(Long itemMasterId) {
        return itemRepository.findById(itemMasterId)
                .orElseThrow(() -> new EntityNotFoundException("품목 ID " + itemMasterId + "를 찾을 수 없습니다."));
    }

    public List<Item> findAllItems(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return itemRepository.findAll();
        } else {
            return itemRepository.findByProductNameContainingOrProductCodeContaining(keyword, keyword);
        }
    }

    public Item findItemByProductCode(String productCode) {
        return itemRepository.findByProductCode(productCode)
                .orElseThrow(() -> new EntityNotFoundException("품목 코드 " + productCode + "에 해당하는 품목을 찾을 수 없습니다."));
    }

    @Transactional
    public Item createItem(Item item) {
        return itemRepository.save(item);
    }

    @Transactional
    public Item updateItem(String productCode, Item updatedItemDetails) {
        Item existingItem = findItemByProductCode(productCode);

        existingItem.setProductName(updatedItemDetails.getProductName());
        existingItem.setSpec(updatedItemDetails.getSpec());
        existingItem.setUnit(updatedItemDetails.getUnit());
        existingItem.setBaseWarehouse(updatedItemDetails.getBaseWarehouse());

        return itemRepository.save(existingItem);
    }

    /**
     * ✅ 추가: 품목 코드를 기준으로 품목을 찾아 삭제하는 메서드 구현
     */
    @Transactional
    public void deleteItem(String productCode) {
        // 1. 품목 코드로 해당 엔티티를 조회합니다. (없으면 EntityNotFoundException 발생)
        Item itemToDelete = findItemByProductCode(productCode);

        // 2. 해당 엔티티를 삭제합니다.
        itemRepository.delete(itemToDelete);

        // 💡 참고: ItemRepository에 deleteByProductCode(String productCode)를 정의하여
        // 한 번에 삭제할 수도 있으나, 먼저 조회하여 존재 여부를 확인하는 방식이 더 안전합니다.
    }
}