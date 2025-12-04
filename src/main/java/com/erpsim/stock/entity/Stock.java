package com.erpsim.stock.entity;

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
@EntityListeners(AuditingEntityListener.class)
@Table(name = "stock")
public class Stock {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🚨 수정: itemMasterId 필드를 Item 엔티티를 참조하는 관계로 변경합니다.
    // Stock의 'item_master_id' 컬럼이 Item의 'id' (PK)를 참조하도록 설정합니다.
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "item_master_id", referencedColumnName = "id", nullable = false)
    private Item item; // Item 엔티티 자체를 참조

    // 2. 제품 코드 필드: 기존 DB 스키마 유지를 위해 남겨둡니다.
    @Column(name = "item_master_code", nullable = false, length = 50)
    private String itemMasterCode;

    @Column(nullable = false)
    private Integer quantity; // 재고 수량

    @Column(nullable = false, length = 50)
    private String warehouseLocation; // 창고 위치

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdDate;

    @LastModifiedDate
    private LocalDateTime lastUpdatedDate;

    // 재고 수량 추가/감소 메서드
    public void addQuantity(Integer quantity) {
        if (this.quantity + quantity < 0) {
            throw new IllegalArgumentException("재고 수량은 음수가 될 수 없습니다.");
        }
        this.quantity += quantity;
    }
}