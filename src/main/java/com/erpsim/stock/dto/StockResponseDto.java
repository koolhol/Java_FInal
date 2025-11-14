// StockResponseDto.java (예시)
package com.erpsim.stock.dto;

import com.erpsim.stock.domain.Stock;
import lombok.Getter;
import java.time.LocalDateTime;

@Getter
public class StockResponseDto {
    private Long id;
    private String productCode;
    private String productName;
    private Integer quantity;
    private String warehouseLocation;
    private LocalDateTime lastUpdatedDate;

    // Entity를 받아 DTO를 생성하는 생성자
    public StockResponseDto(Stock stock) {
        this.id = stock.getId();
        this.productCode = stock.getProductCode();
        this.productName = stock.getProductName();
        this.quantity = stock.getQuantity();
        this.warehouseLocation = stock.getWarehouseLocation();
        this.lastUpdatedDate = stock.getLastUpdatedDate();
    }
}