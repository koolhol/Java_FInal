package com.erpsim.stock.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PurchaseOrderRequestDto {

    // 🚨 품목 코드 필드 추가
    private String productCode;

    private String supplier;
    private String itemName;
    private Integer quantity;

    private String brand;
    private Integer costPrice;

    private String warehouseLocation; // 창고 위치
}
