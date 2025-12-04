package com.erpsim.stock.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Table(name = "shipment")
public class Shipment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 출하된 재고의 ID (Stock ID)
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

    // 판매가 필드
    @Column(nullable = false)
    private Double sellingPrice;

    // 출하를 요청한 고객사
    @Column(nullable = false)
    private String customerName;

    // 출하 시간
    @Column(nullable = false)
    private LocalDateTime shipmentDate;

    // 출하 상태
    @Column(nullable = false)
    @Builder.Default
    private String status = "COMPLETED";

    // 출하 취소 여부 필드
    @Column(name = "is_cancelled", nullable = false)
    @Builder.Default
    private Boolean isCancelled = false;

    // 🚨 핵심 수정: is_deleted 필드 추가 및 기본값 false 설정
    @Column(name = "is_deleted", nullable = false)
    @Builder.Default
    private Boolean isDeleted = false; // 기본값은 false (삭제되지 않음)
}