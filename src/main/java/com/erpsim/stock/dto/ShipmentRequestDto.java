package com.erpsim.stock.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;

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
    // List<ShipmentItemDto>는 이제 com.erpsim.stock.dto 패키지의 독립된 클래스를 참조합니다.
    private List<ShipmentItemDto> items;

    // =========================================================
    // *** 오류 해결을 위해 중첩 클래스 정의를 삭제합니다. ***
    // ShipmentItemDto는 별도의 파일로 존재해야 합니다.
    // =========================================================
    /*
    @Data
    @NoArgsConstructor
    public static class ShipmentItemDto {
        @NotNull(message = "재고 ID는 필수입니다.")
        private Long id;

        @Min(value = 1, message = "출하 수량은 1개 이상이어야 합니다.")
        @NotNull(message = "출하 수량은 필수입니다.")
        private Integer quantity;
    }
    */
}