package com.erpsim.stock.dto;

import com.erpsim.stock.domain.Stock;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StockResponseDto {

    private Long id;

    // *** 수정된 필드명: itemMasterId -> itemMasterCode (String 타입) ***
    private String itemMasterCode;

    private Integer quantity;
    private String warehouseLocation;
    private LocalDateTime createdDate;
    private LocalDateTime lastUpdatedDate;

    // Item 엔티티의 정보도 포함할 수 있도록 필드를 추가할 수도 있습니다.
    // private String productName;
    // private String spec;

    /**
     * Stock 엔티티를 받아 DTO로 변환하는 생성자
     */
    public StockResponseDto(Stock stock) {
        this.id = stock.getId();

        // *** 35번째 줄 수정: itemMasterId -> itemMasterCode로 필드명 통일 ***
        // *** Getter 호출 수정: stock.getItemMasterId() -> stock.getItemMasterCode() ***
        this.itemMasterCode = stock.getItemMasterCode();

        this.quantity = stock.getQuantity();
        this.warehouseLocation = stock.getWarehouseLocation();
        this.createdDate = stock.getCreatedDate();
        this.lastUpdatedDate = stock.getLastUpdatedDate();
    }
}