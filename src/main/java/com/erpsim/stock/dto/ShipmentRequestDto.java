// com.erpsim.stock.dto.ShipmentRequestDto.java (전체 코드)
package com.erpsim.stock.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List; // ⬅️🚨 List를 사용하기 위한 필수 Import입니다! 🚨

@Data
@NoArgsConstructor
public class ShipmentRequestDto {

    /**
     * 출하 고객사 이름
     */
    @NotBlank(message = "고객사 이름은 필수입니다.")
    private String customerName;

    /**
     * 출하 품목 리스트 (JSON 배열로 받아야 함)
     */
    @NotNull(message = "출하 품목 리스트는 필수입니다.")
    private List<ShipmentItemDto> items; // ⬅️ List 타입 선언

    /**
     * 출하할 개별 품목 정보 (내부 정적 클래스)
     */
    @Data
    @NoArgsConstructor
    public static class ShipmentItemDto {

        @NotNull(message = "재고 ID는 필수입니다.")
        private Long id;

        @Min(value = 1, message = "출하 수량은 1개 이상이어야 합니다.")
        @NotNull(message = "출하 수량은 필수입니다.")
        private Integer quantity;
    }
}