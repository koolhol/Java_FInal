package com.erpsim.stock.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 재고 등록 및 업데이트 요청 시 사용되는 DTO (Data Transfer Object)입니다.
 * 프론트엔드에서 보낸 데이터를 받아 엔티티로 변환하는 데 사용됩니다.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StockRequestDto {
    // 🚨 핵심 추가: 프론트엔드에서 보내는 Item ID를 받기 위한 필드
    private Long itemMasterId;

    // 이 필드는 이제 필수 아님. 로직은 ItemMasterId를 통해 Item 객체에서 productCode를 추출하여 사용함.
    private String productCode;

    private String productName;
    private Integer quantity;

    // 검색 파라미터로도 사용될 수 있도록 String 타입으로 유지
    private String warehouseLocation;

    // '전체' 검색 시 사용될 키워드 필드
    private String keyword;
}