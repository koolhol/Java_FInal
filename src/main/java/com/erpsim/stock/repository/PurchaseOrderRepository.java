package com.erpsim.stock.repository;

import com.erpsim.stock.domain.PurchaseOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PurchaseOrderRepository extends JpaRepository<PurchaseOrder, Long> {
    // 추가적인 쿼리가 필요하면 여기에 작성합니다.
}