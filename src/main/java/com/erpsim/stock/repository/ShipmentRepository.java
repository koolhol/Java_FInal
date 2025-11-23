// src/main/java/com/erpsim/stock/repository/ShipmentRepository.java
package com.erpsim.stock.repository;

import com.erpsim.stock.domain.Shipment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ShipmentRepository extends JpaRepository<Shipment, Long> {
}
