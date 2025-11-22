// src/main/java/com/erpsim/stock/domain/Stock.java (전체 코드)
package com.erpsim.stock.domain;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
@EntityListeners(AuditingEntityListener.class) // Auditing 리스너 추가
@Table(name = "stock")
public class Stock {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long itemMasterId; // 품목 마스터 ID (FK)

    @Column(nullable = false)
    private Integer quantity; // 재고 수량

    @Column(nullable = false, length = 50)
    private String warehouseLocation; // 창고 위치

    // -----------------------------------------------------------
    // 🚨 [수정 및 확인] Auditing 필드 (오류 해결 핵심)
    // -----------------------------------------------------------

    // DB 오류 메시지에 'created_date'와 'last_modified_date'가 모두 언급되었으나
    // 'last_updated_date' 오류가 발생했으므로, DB 스키마와 엔티티 필드명을 통일해야 합니다.

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdDate;

    // ⚠️ 오류 메시지에 나온 'last_updated_date' 필드명에 맞춰 엔티티 필드를 수정합니다.
    @LastModifiedDate
    private LocalDateTime lastUpdatedDate; // DB 필드명과 일치시켜야 함

    // -----------------------------------------------------------

    // 재고 수량 추가/감소 메서드 (StockService에서 사용)
    public void addQuantity(Integer quantity) {
        this.quantity += quantity;
    }
}