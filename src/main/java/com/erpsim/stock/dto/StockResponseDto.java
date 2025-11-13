package com.erpsim.stock.dto;

import main.java.com.erpsim.stock.domain.Stock;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class StockResponseDto {
    private final Long id;
    private final String productCode;
    private final String productName;
    private final Integer quantity;
    private final String warehouseLocation;
    private final LocalDateTime lastUpdatedDate;

    public static StockResponseDto from(Stock entity) {
        return StockResponseDto.builder()
                .id(entity.getId())
                .productCode(entity.getProductCode())
                .productName(entity.getProductName())
                .quantity(entity.getQuantity())
                .warehouseLocation(entity.getWarehouseLocation())
                .lastUpdatedDate(entity.getLastUpdatedDate())
                .build();
    }
}
