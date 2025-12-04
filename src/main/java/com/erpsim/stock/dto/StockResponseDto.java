package com.erpsim.stock.dto;

import com.erpsim.stock.entity.Stock;
import com.erpsim.stock.entity.Item;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StockResponseDto {

    private Long id;
    private String itemMasterCode;
    private Integer quantity;
    private String warehouseLocation;
    private LocalDateTime createdDate;
    private LocalDateTime lastUpdatedDate;

    // StockListTable.jsx에서 요구하는 필드
    private String productCode;
    private String productName;

    // 🚨 [추가됨] 브랜드 필드
    private String brand;

    /**
     * Stock 엔티티를 받아 DTO로 변환하는 기본 생성자
     */
    public StockResponseDto(Stock stock) {
        this.id = stock.getId();
        this.itemMasterCode = stock.getItemMasterCode();
        this.quantity = stock.getQuantity();
        this.warehouseLocation = stock.getWarehouseLocation();
        this.createdDate = stock.getCreatedDate();
        this.lastUpdatedDate = stock.getLastUpdatedDate();
    }

    /**
     * Stock 엔티티와 Item 엔티티를 모두 받아 DTO로 변환하는 생성자 (StockService에서 사용)
     */
    public StockResponseDto(Stock stock, Item item) {
        this.id = stock.getId();
        this.itemMasterCode = stock.getItemMasterCode();
        this.quantity = stock.getQuantity();
        this.warehouseLocation = stock.getWarehouseLocation();
        this.createdDate = stock.getCreatedDate();
        this.lastUpdatedDate = stock.getLastUpdatedDate();

        // Item 엔티티에서 필요한 정보를 가져와 설정
        this.productCode = item.getProductCode();
        this.productName = item.getProductName();
        this.brand = item.getBrand(); // 🚨 Item 엔티티의 brand 정보를 가져와 설정
    }
}