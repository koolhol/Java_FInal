package com.erpsim.stock.dto;

import com.erpsim.stock.domain.PurchaseOrder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class PurchaseOrderResponseDto {
    private Long id;
    private String supplier;
    private String itemName;
    private Integer quantity;
    private String status;
    private LocalDateTime orderDate;

    public PurchaseOrderResponseDto(PurchaseOrder order) {
        this.id = order.getId();
        this.supplier = order.getSupplier();
        this.itemName = order.getItemName();
        this.quantity = order.getQuantity();
        this.status = order.getStatus();
        this.orderDate = order.getOrderDate();
    }
}