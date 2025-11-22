// 구매주문 엔티티를 위한 CRUD제공

package com.erpsim.stock.repository;

import com.erpsim.stock.domain.PurchaseOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PurchaseOrderRepository extends JpaRepository<PurchaseOrder, Long> {
}