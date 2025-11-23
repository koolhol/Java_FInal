package com.erpsim.stock.repository;

import com.erpsim.stock.domain.Stock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StockRepository extends JpaRepository<Stock, Long> {

    // 이전에 StockService에서 요청했던 findByItemMasterCode 메서드를 추가합니다.
    List<Stock> findByItemMasterCode(String itemMasterCode);

    Optional<Stock> findByItemMasterCodeAndWarehouseLocation(String itemMasterCode, String warehouseLocation);
}