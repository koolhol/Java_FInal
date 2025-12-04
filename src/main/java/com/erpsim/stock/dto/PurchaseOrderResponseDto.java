package com.erpsim.stock.dto;

import com.erpsim.stock.entity.PurchaseOrder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class PurchaseOrderResponseDto {
    private Long id;

    // 🚨 품목 코드 필드 추가
    private String productCode;

    private String supplier;
    private String itemName;
    private Integer quantity;

    private String brand;
    private Integer costPrice;

    private String warehouseLocation; // 창고 위치
    private String status;
    private LocalDateTime orderDate;

    public PurchaseOrderResponseDto(PurchaseOrder order) {
        this.id = order.getId();

        // 🚨 필드 값 설정: 품목 코드
        this.productCode = order.getProductCode();

        this.supplier = order.getSupplier();
        this.itemName = order.getItemName();
        this.quantity = order.getQuantity();

        this.brand = order.getBrand();
        this.costPrice = order.getCostPrice();

        this.warehouseLocation = order.getWarehouseLocation();
        this.status = order.getStatus();
        this.orderDate = order.getOrderDate();
    }
}
