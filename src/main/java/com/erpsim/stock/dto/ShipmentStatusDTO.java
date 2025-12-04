// src/main/java/com/erpsim/stock/dto/ShipmentStatusDTO.java
package com.erpsim.stock.dto;

import java.time.LocalDateTime;

public class ShipmentStatusDTO {

    private Long id;
    private String productCode;
    private String brand;
    private String productName;
    private String warehouseLocation;
    private Double listPrice;
    private Integer shippedQuantity;
    private Double sellingPrice;
    private String customerName;
    private LocalDateTime shipmentDate;

    public ShipmentStatusDTO(
            Long id,
            String productCode,
            String brand,
            String productName,
            String warehouseLocation,
            Double listPrice,
            Integer shippedQuantity,
            Double sellingPrice,
            String customerName,
            LocalDateTime shipmentDate) {

        this.id = id;
        this.productCode = productCode;
        this.brand = brand;
        this.productName = productName;
        this.warehouseLocation = warehouseLocation;
        this.listPrice = listPrice;
        this.shippedQuantity = shippedQuantity;
        this.sellingPrice = sellingPrice;
        this.customerName = customerName;
        this.shipmentDate = shipmentDate;
    }

    public ShipmentStatusDTO() {}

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
    public String getWarehouseLocation() {
        return warehouseLocation;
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
}
