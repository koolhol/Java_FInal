// src/main/java/com/erpsim/stock/dto/StockResponseDto.java
package com.erpsim.stock.dto;

import com.erpsim.stock.domain.Stock;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class StockResponseDto {

    private Long id;
    private Long itemMasterId;
    private Integer quantity;
    private String warehouseLocation;

    // 품목 마스터 정보 (StockService에서 조인하여 채움)
    private String productCode;
    private String productName;
    private String modelName;
    private String unitOfMeasure;

    // Auditing Fields
    private LocalDateTime createdDate;

    // 🚨 [수정된 부분 1] 필드 이름을 엔티티와 일치시켜 'lastModifiedDate' -> 'lastUpdatedDate'로 변경
    private LocalDateTime lastUpdatedDate;

    public StockResponseDto(Stock stock) {
        this.id = stock.getId();
        this.itemMasterId = stock.getItemMasterId();
        this.quantity = stock.getQuantity();
        this.warehouseLocation = stock.getWarehouseLocation();

        // Auditing 필드 매핑
        this.createdDate = stock.getCreatedDate();

        // 🚨 [수정된 부분 2] 메서드 이름을 엔티티 Getter와 일치시켜 오류 해결
        this.lastUpdatedDate = stock.getLastUpdatedDate();
    }
}