// src/main/java/com/erpsim/stock/repository/PurchaseOrderRepository.java
package com.erpsim.stock.repository;

import com.erpsim.stock.entity.PurchaseOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PurchaseOrderRepository extends JpaRepository<PurchaseOrder, Long> {
}
