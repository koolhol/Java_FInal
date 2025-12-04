package com.erpsim.stock.repository;

import com.erpsim.stock.entity.Item;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.List;

// Item 엔티티의 PK 타입이 Long으로 변경되었으므로 JpaRepository의 두 번째 인수를 Long으로 수정
public interface ItemRepository extends JpaRepository<Item, Long> {

    // productCode로 조회하는 메서드는 그대로 유지
    Optional<Item> findByProductCode(String productCode);

    // 검색용 메서드 (필요하다면)
    List<Item> findByProductNameContainingIgnoreCaseOrProductCodeContainingIgnoreCase(String productNameKeyword, String productCodeKeyword);
}