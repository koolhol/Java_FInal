package com.erpsim.stock.dto;

import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * 재고 전체 정보 수정 요청 DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StockUpdateAllRequestDto {

    // *** 수정 완료: itemMasterId (Long) -> productCode (String) ***
    private String productCode;

    private Integer quantity;
    private String warehouseLocation;
}