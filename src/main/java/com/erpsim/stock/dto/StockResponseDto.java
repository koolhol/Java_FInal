// com/erpsim/stock/dto/StockResponseDto.java (전체 코드)

package com.erpsim.stock.dto;

import com.erpsim.stock.domain.Stock;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter; // 💡 추가

@Getter
@NoArgsConstructor // Lombok을 사용하므로 기본 생성자 추가
public class StockResponseDto {
    private Long id;
    private String productCode;
    private String productName;
    private Integer quantity;
    private String warehouseLocation;
    private String lastUpdatedDate; // ✅ String으로 변경

    public StockResponseDto(Stock stock) {
        this.id = stock.getId();
        this.productCode = stock.getProductCode();
        this.productName = stock.getProductName();
        this.quantity = stock.getQuantity();
        this.warehouseLocation = stock.getWarehouseLocation() != null ? stock.getWarehouseLocation() : "N/A"; // N/A 처리

        // ✅ 날짜를 ISO 8601 형식의 문자열로 포맷팅
        if (stock.getLastUpdatedDate() != null) {
            this.lastUpdatedDate = stock.getLastUpdatedDate().format(DateTimeFormatter.ISO_LOCAL_DATE_TIME);
        } else {
            this.lastUpdatedDate = "날짜 정보 없음";
        }
    }
}