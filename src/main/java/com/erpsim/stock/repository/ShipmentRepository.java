// 출하 엔티티를 위한 CRUD제공

package com.erpsim.stock.repository;

import com.erpsim.stock.domain.Shipment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ShipmentRepository extends JpaRepository<Shipment, Long> {

}