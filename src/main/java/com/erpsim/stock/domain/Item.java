package com.erpsim.stock.domain;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "item_master")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Item {

    @Id
    @Column(name = "product_code", length = 50)
    private String productCode; // PK로 사용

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
