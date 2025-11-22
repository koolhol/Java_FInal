// src/main/java/com/erpsim/stock/dto/StockUpsertRequestDto.java

package com.erpsim.stock.dto;

import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

/**
 * 새로운 재고 등록 또는 기존 재고 수량 추가 요청 (Upsert) DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StockUpsertRequestDto {

    private Long itemMasterId;
    private String warehouseLocation;
    private Integer quantity;
}