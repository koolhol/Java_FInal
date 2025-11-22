// src/main/java/com/erpsim/stock/domain/Item.java

package com.erpsim.stock.domain; // 🚨 이 경로가 정확해야 합니다.

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor; // 테스트 및 편의를 위해 추가

@Entity
@Table(name = "item_master")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Item {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; // DB 내부 식별자

    @Column(unique = true, nullable = false, length = 50)
    private String productCode; // 품목 코드 (유니크)

    @Column(nullable = false, length = 100)
    private String productName; // 품목명

    @Column(length = 200)
    private String spec; // 규격/모델

    @Column(nullable = false, length = 10)
    private String unit; // 단위

    @Column(nullable = false, length = 10)
    private String baseWarehouse; // 기본 출고 창고
}