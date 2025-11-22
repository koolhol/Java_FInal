// src/main/java/com/erpsim/stock/repository/ItemRepository.java (수정)

package com.erpsim.stock.repository;

import com.erpsim.stock.domain.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional; // Optional 임포트

@Repository
public interface ItemRepository extends JpaRepository<Item, Long> {

    List<Item> findByProductNameContainingOrProductCodeContaining(String productNameKeyword, String productCodeKeyword);

    // ✅ 추가: productCode로 품목을 찾는 메서드 정의
    Optional<Item> findByProductCode(String productCode);
}