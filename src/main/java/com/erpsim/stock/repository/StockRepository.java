package com.erpsim.stock.repository;

import main.java.com.erpsim.stock.domain.Stock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StockRepository extends JpaRepository<Stock, Long> {
    // 필요시 사용자 정의 쿼리 추가 가능
}
