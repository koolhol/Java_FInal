// src/main/java/com/erpsim/stock/domain/ShipmentItem.java (패키지: domain)

// 🚨 패키지는 domain으로 유지
package com.erpsim.stock.domain;

import jakarta.persistence.*;

// 🚨 추가: Shipment 및 Stock 엔티티가 domain 패키지에 있다고 가정하고 import 추가
import com.erpsim.stock.domain.Shipment;
import com.erpsim.stock.domain.Stock;

@Entity
@Table(name = "shipment_item")
public class ShipmentItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Integer sellingPrice;

    @Column(nullable = false)
    private Integer quantity;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "shipment_id", nullable = false)
    private Shipment shipment;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "stock_id", nullable = false)
    private Stock stock;

    // --- 기본 생성자 (JPA 필수) ---
    public ShipmentItem() {}

    // 🚨 편의를 위한 생성자
    public ShipmentItem(Integer sellingPrice, Integer quantity, Shipment shipment, Stock stock) {
        this.sellingPrice = sellingPrice;
        this.quantity = quantity;
        this.shipment = shipment;
        this.stock = stock;
    }

    // --- Getter 및 Setter ---
    public Long getId() { return id; }
    public Integer getSellingPrice() { return sellingPrice; }
    public Integer getQuantity() { return quantity; }
    public Shipment getShipment() { return shipment; }
    public Stock getStock() { return stock; }
}