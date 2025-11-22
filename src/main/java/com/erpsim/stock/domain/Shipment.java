// src/main/java/com/erpsim/stock/domain/Shipment.java

package com.erpsim.stock.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import lombok.AccessLevel;

@Entity
@Getter
@Setter
@Builder // ✅ 빌더 유지
@AllArgsConstructor // ✅ [추가] 모든 필드 생성자를 추가하여 Lombok 오류 해결
@NoArgsConstructor(access = AccessLevel.PROTECTED) // ❌ [수정 필요] 이 부분을 제거하거나, @AllArgsConstructor로 대체
@Table(name = "shipment")
public class Shipment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 출하된 재고의 ID
    @Column(nullable = false)
    private Long stockId;

    // 출하 당시의 품목 정보 (Service 로직에서 Stock에서 가져옴)
    @Column(nullable = false)
    private String productCode;

    @Column(nullable = false)
    private String productName;

    // 출하 수량
    @Column(nullable = false)
    private Integer shippedQuantity;

    // 출하를 요청한 고객사 (추가된 필드)
    @Column(nullable = false)
    private String customerName;

    // 출하 시간 (기록이 생성된 시간)
    @Column(nullable = false)
    private LocalDateTime shipmentDate;

    // 거래 취소 상태 플래그
    @Column(name = "IS_CANCELLED", nullable = false)
    @Builder.Default
    private boolean isCancelled = false;

    // 소프트 삭제 플래그 (목록에서 숨김)
    @Column(name = "IS_DELETED", nullable = false)
    @Builder.Default
    private boolean isDeleted = false;

    // ❌ 기존 Builder 생성자는 @AllArgsConstructor로 대체됩니다.
    // 기존 Builder:
    /*
    @Builder
    public Shipment(Long stockId, String productCode, String productName, Integer shippedQuantity, String customerName, LocalDateTime shipmentDate) {
        this.stockId = stockId;
        this.productCode = productCode;
        this.productName = productName;
        this.shippedQuantity = shippedQuantity;
        this.customerName = customerName;
        this.shipmentDate = shipmentDate;
    }
    */
}