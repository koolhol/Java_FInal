// src/main/java/com/erpsim/stock/dto/ShipmentItemDto.java (전체 코드)

package com.erpsim.stock.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter; // 필드 수정을 위해 Setter도 필요할 수 있으나, 여기서는 Getter만 사용

@Getter
@Setter // Lombok의 Setter를 사용하여 getSellingPrice() 생성
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ShipmentItemDto {

    // 재고 ID (Stock ID)
    private Long stockId;

    // 출하 수량
    private Integer quantity;

    // 🚨 핵심 수정: 판매가 필드 추가
    private Double sellingPrice;

    // 참고: Lombok의 @Getter가 public Double getSellingPrice() 메서드를 자동으로 생성해줍니다.
}