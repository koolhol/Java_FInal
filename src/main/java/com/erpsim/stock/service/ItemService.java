package com.erpsim.stock.service;

import com.erpsim.stock.domain.Item;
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

    // 품목 코드(PK)로 Item을 조회하는 기존 메서드를 그대로 사용합니다.
    public Item findItemByProductCode(String productCode) {
        return itemRepository.findByProductCode(productCode)
                .orElseThrow(() -> new EntityNotFoundException("품목 코드 " + productCode + "를 찾을 수 없습니다."));
    }

    // 이전 에러 해결을 위해 임시로 추가했던 findItemById(Long) 메서드는 사용하지 않습니다.

    public List<Item> findAllItems(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return itemRepository.findAll();
        }
        return itemRepository.findByProductNameContainingIgnoreCaseOrProductCodeContainingIgnoreCase(keyword, keyword);
    }

    @Transactional
    public Item createItem(Item item) {
        return itemRepository.save(item);
    }

    @Transactional
    public Item updateItem(String productCode, Item updatedItem) {
        Item existing = findItemByProductCode(productCode);
        existing.setProductName(updatedItem.getProductName());
        existing.setSpec(updatedItem.getSpec());
        existing.setUnit(updatedItem.getUnit());
        existing.setBaseWarehouse(updatedItem.getBaseWarehouse());
        existing.setBrand(updatedItem.getBrand());
        existing.setCostPrice(updatedItem.getCostPrice());
        existing.setSalePrice(updatedItem.getSalePrice());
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
                        item.getSpec(),
                        item.getBrand(),
                        item.getCostPrice(),
                        item.getSalePrice()
                ))
                .collect(Collectors.toList());
    }
}