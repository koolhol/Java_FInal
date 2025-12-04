package com.erpsim.stock.dto;

import com.erpsim.stock.entity.Shipment;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ShipmentResponseDto {
    private Long id;
    private String productCode;
    private String productName;
    private Integer shippedQuantity;
    private String customerName;
    private LocalDateTime shipmentDate;

    // Entity -> DTO 변환을 위한 생성자
    public ShipmentResponseDto(Shipment shipment) {
        this.id = shipment.getId();
        this.productCode = shipment.getProductCode();
        this.productName = shipment.getProductName();
        this.shippedQuantity = shipment.getShippedQuantity();
        this.customerName = shipment.getCustomerName();
        this.shipmentDate = shipment.getShipmentDate();
    }
}