package com.erpsim.stock.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 재고 관리 테이블 (stock)과 매핑되는 JPA 엔티티입니다.
 * Lombok 어노테이션으로 보일러플레이트 코드를 줄였습니다.
 */
@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor // 모든 필드를 인수로 받는 생성자를 추가합니다. (@Builder를 위해 필요)
@Builder            // Builder 패턴을 사용하여 객체를 안전하게 생성할 수 있게 합니다.
@Table(name = "stock")
public class Stock {

    // 기본 키 (Primary Key) 설정. 자동 증가(IDENTITY) 전략을 사용합니다.
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 상품 코드
    @Column(name = "product_code", nullable = false, unique = true)
    private String productCode;

    // 상품명
    @Column(name = "product_name", nullable = false)
    private String productName;

    // 재고 수량
    @Column(name = "quantity", nullable = false)
    private Integer quantity;

    // 창고 위치
    @Column(name = "warehouse_location")
    private String warehouseLocation;

    // 최종 업데이트 날짜 (자동 생성/갱신)
    @Column(name = "last_updated_date", nullable = false)
    private LocalDateTime lastUpdatedDate;

    /**
     * 재고 수량을 업데이트하는 비즈니스 로직입니다.
     * @param newQuantity 새로 설정할 수량
     */
    public void updateQuantity(Integer newQuantity) {
        if (newQuantity != null && newQuantity >= 0) {
            this.quantity = newQuantity;
            this.lastUpdatedDate = LocalDateTime.now();
        }
    }
}