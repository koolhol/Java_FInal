package com.erpsim.stock.repository;

import com.erpsim.stock.domain.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
// *** 수정된 부분: String -> Long ***
public interface ItemRepository extends JpaRepository<Item, Long> {
    Optional<Item> findByProductCode(String productCode);
    List<Item> findByProductNameContainingIgnoreCaseOrProductCodeContainingIgnoreCase(String name, String code);
}