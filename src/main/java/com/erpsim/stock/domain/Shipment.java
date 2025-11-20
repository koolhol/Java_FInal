package com.erpsim.stock.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
// ⬇️ 누락되었던 Lombok AccessLevel 임포트 추가
import lombok.AccessLevel;

@Entity
@Getter
// ⬇️ 수정: AccessType.PROTECTED -> AccessLevel.PROTECTED
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Table(name = "shipment")
public class Shipment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 출하된 재고의 ID
    @Column(nullable = false)
    private Long stockId;

    // 출하 당시의 품목 정보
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

    @Builder
    public Shipment(Long stockId, String productCode, String productName, Integer shippedQuantity, String customerName, LocalDateTime shipmentDate) {
        this.stockId = stockId;
        this.productCode = productCode;
        this.productName = productName;
        this.shippedQuantity = shippedQuantity;
        this.customerName = customerName;
        this.shipmentDate = shipmentDate;
    }
}