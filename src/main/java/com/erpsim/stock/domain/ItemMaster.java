package com.erpsim.stock.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "item_master")
public class ItemMaster {

    @Id
    @Column(name = "product_code", nullable = false, length = 50)
    private String productCode; // PK

    @Column(nullable = false, length = 100)
    private String productName;

    @Column(length = 50)
    private String brand;

    // 요청하신 필드 추가/변경
    @Column(nullable = false)
    private Double costPrice; // 기준 원가

    @Column(nullable = false)
    private Double salePrice; // 기준 판매가
}