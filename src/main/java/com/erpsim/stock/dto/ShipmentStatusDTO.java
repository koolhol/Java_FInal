// src/main/java/com/erpsim/stock/dto/ShipmentStatusDTO.java
package com.erpsim.stock.dto;

import java.time.LocalDateTime;

public class ShipmentStatusDTO {

    private Long id;
    private String productCode;
    private String brand;
    private String productName;

    // 5번째 인자: Item 엔티티의 salePrice와 매칭 (Double로 통일)
    private Double listPrice;

    private Integer shippedQuantity;

    // 7번째 인자: Shipment 엔티티의 sellingPrice와 매칭 (Double 타입)
    private Double sellingPrice;

    private String customerName;
    private LocalDateTime shipmentDate;

    // --- 🚨 필수: JPQL 쿼리와 정확히 일치하는 9개의 인자를 받는 생성자 ---
    public ShipmentStatusDTO(
            Long id,
            String productCode,
            String brand,
            String productName,
            Double listPrice,       // 5번째 인자: Double
            Integer shippedQuantity,
            Double sellingPrice,    // 7번째 인자: Double
            String customerName,
            LocalDateTime shipmentDate) {

        this.id = id;
        this.productCode = productCode;
        this.brand = brand;
        this.productName = productName;
        this.listPrice = listPrice;
        this.shippedQuantity = shippedQuantity;
        this.sellingPrice = sellingPrice;
        this.customerName = customerName;
        this.shipmentDate = shipmentDate;
    }

    // --- 기본 생성자 (JPA/Hibernate 요구 시) ---
    public ShipmentStatusDTO() {}

    // --- Getter (JSON 직렬화 및 프론트엔드 사용을 위해 필수) ---
    public Long getId() {
        return id;
    }
    public String getProductCode() {
        return productCode;
    }
    public String getBrand() {
        return brand;
    }
    public String getProductName() {
        return productName;
    }
    public Double getListPrice() {
        return listPrice;
    }
    public Integer getShippedQuantity() {
        return shippedQuantity;
    }
    public Double getSellingPrice() {
        return sellingPrice;
    }
    public String getCustomerName() {
        return customerName;
    }
    public LocalDateTime getShipmentDate() {
        return shipmentDate;
    }

    // Setter는 필요하지 않으므로 생략했습니다.
}