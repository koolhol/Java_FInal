package com.erpsim.stock.repository;

import com.erpsim.stock.entity.Stock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StockRepository extends JpaRepository<Stock, Long> {

    // 이전에 StockService에서 요청했던 findByItemMasterCode 메서드를 추가합니다.
    List<Stock> findByItemMasterCode(String itemMasterCode);

    Optional<Stock> findByItemMasterCodeAndWarehouseLocation(String itemMasterCode, String warehouseLocation);

    /**
     * 전체 재고 목록 조회 시 N+1 문제를 방지하고 Item 정보를 즉시 로드하기 위해 Fetch Join을 사용합니다.
     * 이를 통해 StockResponseDto에서 Item 정보를 바로 사용할 수 있습니다.
     */
    @Query("SELECT s FROM Stock s JOIN FETCH s.item")
    List<Stock> findAllWithItem();
}