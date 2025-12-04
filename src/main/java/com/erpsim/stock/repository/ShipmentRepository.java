package com.erpsim.stock.repository;

import com.erpsim.stock.dto.ShipmentStatusDTO;
import com.erpsim.stock.entity.Shipment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ShipmentRepository extends JpaRepository<Shipment, Long> {

    // 🔹 기존 전체 조회 (유지하되 이제 사용 안 함)

    // 🔹 검색 기반 조회 (새로 추가)
    @Query("""
        SELECT new com.erpsim.stock.dto.ShipmentStatusDTO(
            s.id,
            s.productCode,
            i.brand,
            s.productName,
            st.warehouseLocation,
            i.salePrice,
            s.shippedQuantity,
            s.sellingPrice,
            s.customerName,
            s.shipmentDate
        )
        FROM Shipment s
        JOIN Stock st ON s.stockId = st.id
        JOIN st.item i
        WHERE s.isDeleted = false
          AND (
                :keyword IS NULL OR :keyword = ''
                OR s.productCode  LIKE %:keyword%
                OR s.productName  LIKE %:keyword%
                OR s.customerName LIKE %:keyword%
          )
        ORDER BY s.shipmentDate DESC
        """)
    List<ShipmentStatusDTO> searchShipmentStatus(@Param("keyword") String keyword);
}
