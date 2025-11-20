//재고 엔티티를 위한 기본적인 CRUD 등 다양한 검색 기능 제공

package com.erpsim.stock.repository;

import com.erpsim.stock.domain.Stock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Stock 엔티티에 대한 데이터베이스 작업을 처리하는 JpaRepository 인터페이스
 */
@Repository
public interface StockRepository extends JpaRepository<Stock, Long> {

    // 단일 품목 코드로 조회
    Optional<Stock> findByProductCode(String productCode);

    // 품목 코드로 검색 (부분 일치)
    List<Stock> findByProductCodeContainingIgnoreCase(String productCode);

    // 품목명으로 검색
    List<Stock> findByProductNameContainingIgnoreCase(String productName);

    // 창고 위치로 검색
    List<Stock> findByWarehouseLocationContainingIgnoreCase(String warehouseLocation);

    // 품목 코드 또는 품목명으로 검색
    List<Stock> findByProductCodeContainingIgnoreCaseOrProductNameContainingIgnoreCase(String productCode, String productName);
}
