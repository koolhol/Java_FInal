package com.erpsim.stock.domain;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "item")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Item {

    // 1. 새로운 PK (Stock의 FK로 사용될 ID)
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; // Stock의 itemMasterId (FK)가 참조할 새로운 PK

    // 2. 기존의 productCode는 이제 Unique key 역할
    @Column(name = "product_code", length = 50, unique = true) // UNIQUE 제약 조건 추가
    private String productCode;

    // 이전에 제거/주석 처리한 itemMasterId 필드는 계속 제거된 상태로 유지합니다.

    @Column(nullable = false, length = 100)
    private String productName;

    @Column(length = 200)
    private String spec;

    @Column(nullable = false, length = 10)
    private String unit;

    @Column(nullable = false, length = 10)
    private String baseWarehouse;

    @Column(length = 50)
    private String brand;

    @Column(nullable = false)
    private Double costPrice;

    @Column(nullable = false)
    private Double salePrice;
}