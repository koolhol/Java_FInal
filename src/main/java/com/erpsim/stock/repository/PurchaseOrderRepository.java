// src/main/java/com/erpsim/stock/repository/PurchaseOrderRepository.java
package com.erpsim.stock.repository;

import com.erpsim.stock.domain.PurchaseOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PurchaseOrderRepository extends JpaRepository<PurchaseOrder, Long> {
}
