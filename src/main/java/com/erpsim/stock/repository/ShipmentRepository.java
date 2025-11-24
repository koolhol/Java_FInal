// src/main/java/com/erpsim/stock/repository/ShipmentRepository.java

package com.erpsim.stock.repository;

import com.erpsim.stock.domain.Shipment;
import com.erpsim.stock.dto.ShipmentStatusDTO;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ShipmentRepository extends JpaRepository<Shipment, Long> {

    // 🚨 핵심 수정: ShipmentStatusDTO를 반환하도록 JPQL 쿼리 사용
    // DTO의 필드 순서와 타입에 맞춰 Item(i)과 Stock(st)을 조인합니다.
    @Query("SELECT new com.erpsim.stock.dto.ShipmentStatusDTO(" +
            "s.id, " +
            "s.productCode, " +
            "i.brand, " +          // 3. Item 엔티티에서 brand 가져오기
            "s.productName, " +
            "i.salePrice, " +      // 5. Item 엔티티의 salePrice (정가)를 DTO의 listPrice에 매핑
            "s.shippedQuantity, " +
            "s.sellingPrice, " +   // 7. Shipment 엔티티의 sellingPrice 사용
            "s.customerName, " +
            "s.shipmentDate) " +
            "FROM Shipment s, Stock st " +
            "JOIN st.item i " +
            "WHERE s.stockId = st.id " +
            "AND s.isDeleted = false " +
            "ORDER BY s.shipmentDate DESC")
    List<ShipmentStatusDTO> findShipmentStatusList();
}