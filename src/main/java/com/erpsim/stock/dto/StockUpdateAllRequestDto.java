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

    private String productCode; // String 타입으로 통일
    private Integer quantity;
    private String warehouseLocation;
}