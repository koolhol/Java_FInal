// 구매 주문서

package com.erpsim.stock.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "purchase_order")
public class PurchaseOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 🚨 품목 코드 컬럼 추가
    @Column(name = "product_code", nullable = false)
    private String productCode;

    @Column(name = "supplier", nullable = false)
    private String supplier;

    @Column(name = "item_name", nullable = false)
    private String itemName;

    @Column(name = "brand")
    private String brand;

    @Column(name = "cost_price")
    private Integer costPrice;

    @Column(name = "quantity", nullable = false)
    private Integer quantity;

    @Column(name = "warehouse_location")
    private String warehouseLocation; // 창고 위치

    @Column(name = "status", nullable = false)
    private String status;

    @Column(name = "order_date", nullable = false)
    private LocalDateTime orderDate;
}
