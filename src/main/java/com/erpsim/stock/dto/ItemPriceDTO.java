package com.erpsim.stock.dto;

import com.erpsim.stock.entity.Item;
import com.erpsim.stock.entity.ItemMaster;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ItemPriceDTO {

    private String productCode;
    private String productName;
    // private String spec; // *** 제거: spec 필드 삭제 ***
    private String brand;
    private Double costPrice;
    private Double salePrice;

    /**
     * Item 엔티티를 기반으로 DTO를 생성하는 명시적인 생성자
     */
    public ItemPriceDTO(Item item) {
        this.productCode = item.getProductCode();
        this.productName = item.getProductName();
        // this.spec = item.getSpec(); // *** 제거: spec 매핑 코드 삭제 ***
        this.brand = item.getBrand();
        this.costPrice = item.getCostPrice();
        this.salePrice = item.getSalePrice();
    }

    /**
     * ItemMaster 엔티티를 기반으로 DTO를 생성하는 생성자
     */
    public ItemPriceDTO(ItemMaster itemMaster) {
        this.productCode = itemMaster.getProductCode();
        this.productName = itemMaster.getProductName();
        this.brand = itemMaster.getBrand();
        this.costPrice = itemMaster.getCostPrice();
        this.salePrice = itemMaster.getSalePrice();
    }
}