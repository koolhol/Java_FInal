// src/main/java/com/erpsim/stock/dto/StockUpdateAllRequestDto.java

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

    private Long itemMasterId;
    private Integer quantity;
    private String warehouseLocation;
}