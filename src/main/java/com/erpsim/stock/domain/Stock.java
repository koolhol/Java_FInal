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
@EntityListeners(AuditingEntityListener.class)
@Table(name = "stock")
public class Stock {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // *** 누락되거나 잘못된 필드명을 itemMasterCode (String)으로 수정/추가합니다. ***
    @Column(nullable = false, length = 50)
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