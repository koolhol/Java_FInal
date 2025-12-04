package com.erpsim.stock.service;

import com.erpsim.stock.entity.ItemMaster;
import com.erpsim.stock.dto.ItemPriceDTO;
import com.erpsim.stock.repository.ItemMasterRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ItemMasterService {

    private final ItemMasterRepository itemMasterRepository;

    /**
     * [제품 단가표] 페이지를 위한 전체 마스터 목록을 조회하고 ItemPriceDTO로 변환합니다.
     */
    // *** 수정: findAllPriceList -> getPriceList로 변경 (컨트롤러 일관성 유지) ***
    public List<ItemPriceDTO> getPriceList() {
        return itemMasterRepository.findAll().stream()
                // ItemPriceDTO 클래스에 ItemMaster 엔티티를 인수로 받는 생성자가 정의되어 있어야 합니다.
                .map(ItemPriceDTO::new)
                .collect(Collectors.toList());
    }

    /**
     * 특정 품목 코드가 ItemMaster에 존재하는지 확인합니다. (ItemService가 호출하여 유효성 검사)
     */
    public ItemMaster findItemMasterByProductCode(String productCode) {
        return itemMasterRepository.findByProductCode(productCode)
                .orElseThrow(() -> new EntityNotFoundException("기준 단가표에 품목 코드 " + productCode + "를 찾을 수 없습니다."));
    }
}