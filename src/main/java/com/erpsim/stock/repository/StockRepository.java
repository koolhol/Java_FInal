// src/main/java/com/erpsim/stock/repository/StockRepository.java

package com.erpsim.stock.repository;

import com.erpsim.stock.domain.Stock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StockRepository extends JpaRepository<Stock, Long> {

    // ✅ Upsert 로직을 위한 핵심 메서드
    Optional<Stock> findByItemMasterIdAndWarehouseLocation(Long itemMasterId, String warehouseLocation);
    List<Stock> findByItemMasterId(Long itemMasterId);
    // ✅ 창고 위치로 검색 (기존 로직 유지)
    List<Stock> findByWarehouseLocationContainingIgnoreCase(String warehouseLocation);

    // ❌ productCode/productName 기반 조회 메서드는 제거됨
}