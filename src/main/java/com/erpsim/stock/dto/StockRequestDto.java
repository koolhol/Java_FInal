package com.erpsim.stock.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

// Lombok 어노테이션을 사용하여 Getters, Setters, 생성자를 자동으로 만듭니다.
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StockRequestDto {

    // ID는 DB가 자동으로 생성하므로 제외

    // 사용자가 입력할 필드
    private String productCode;
    private String productName;
    private Integer quantity; // 현재 수량이 아닌, 추가할/설정할 수량
    private String warehouseLocation;

    // '수량'이라는 필드명을 명확히 하려면 아래 필드를 추가할 수도 있습니다.
    // private Integer stockQuantity;
}