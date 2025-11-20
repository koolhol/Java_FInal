package com.erpsim.stock.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 재고의 모든 수정 가능한 필드를 담는 DTO (수정 버튼 클릭 시 사용)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class StockUpdateAllRequestDto {
    private String productCode;
    private String productName;
    private Integer quantity;
    private String warehouseLocation;
}