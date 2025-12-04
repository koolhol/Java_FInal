package com.erpsim.stock.dto;

import com.erpsim.stock.entity.ItemMaster; // 🚨 [수정] ItemService의 반환 타입(ItemMaster)에 맞추기 위해 import 변경
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 품목 정보 응답 DTO (Controller 반환용)
 */
@Data
@NoArgsConstructor // Lombok을 사용할 때 기본 생성자는 유지합니다.
public class ItemResponseDto {

    private String id;
    private String productCode;
    private String productName;

    // 🚨 프론트에서 '브랜드'로 사용할 필드
    private String brand;

    // 🚨 프론트에서 '원가'로 사용할 필드
    private Double costPrice;

    // 🚨 프론트에서 '정가' (혹은 기본 판매가)로 사용할 필드
    private Double salePrice;

    // 🚨 Item 엔티티에 존재하는 누락 필드 추가 (ItemMaster에 해당 필드가 있다고 가정)
    private String spec;
    private String unit;
    private String baseWarehouse;

    // 🚨 [핵심 수정] ItemMaster 엔티티를 인자로 받도록 수정하여 컴파일 오류 해결
    public ItemResponseDto(ItemMaster master) {
        // ID 필드는 productCode를 사용
        this.id = master.getProductCode();

        this.productCode = master.getProductCode();
        this.productName = master.getProductName();

        // ItemMaster에 해당 필드가 있다고 가정하고 매핑합니다.
        this.brand = master.getBrand();
        this.costPrice = master.getCostPrice();
        this.salePrice = master.getSalePrice(); // 매핑 (프론트에서 listPrice 역할)

    }
}