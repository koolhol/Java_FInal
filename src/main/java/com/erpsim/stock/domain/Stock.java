// 현재 재고 상태

package com.erpsim.stock.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

//  재고 관리 테이블 (stock)과 매핑되는 JPA 엔티티입니다.

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "stock")
@EntityListeners(AuditingEntityListener.class)
public class Stock {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "product_code", nullable = false, unique = true)
    private String productCode;

    @Column(name = "product_name", nullable = false)
    private String productName;

    @Column(name = "quantity", nullable = false)
    private Integer quantity;

    @Column(name = "warehouse_location")
    private String warehouseLocation;

    @CreatedDate
    @LastModifiedDate // 데이터 변경 시 자동으로 시간 갱신
    @Column(name = "last_updated_date", nullable = false)
    private LocalDateTime lastUpdatedDate;
}