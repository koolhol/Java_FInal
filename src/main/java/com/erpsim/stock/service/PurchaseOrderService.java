package com.erpsim.stock.service;

// 역할: 발주 생성 및 발주 목록 조회 비즈니스 로직 처리

import com.erpsim.stock.dto.PurchaseOrderRequestDto;
import com.erpsim.stock.entity.PurchaseOrder;
import com.erpsim.stock.repository.PurchaseOrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional(readOnly = true)
public class PurchaseOrderService {

    private final PurchaseOrderRepository orderRepository;

    public PurchaseOrderService(PurchaseOrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    /**
     * 신규 발주서를 생성하고 DB에 저장합니다.
     */
    @Transactional
    public PurchaseOrder createPurchaseOrder(PurchaseOrderRequestDto requestDto) {
        PurchaseOrder newOrder = PurchaseOrder.builder()
                // 기본 로직: 품목 코드 필드 매핑 추가
                .productCode(requestDto.getProductCode())
                .supplier(requestDto.getSupplier())
                .itemName(requestDto.getItemName())
                .quantity(requestDto.getQuantity())
                .brand(requestDto.getBrand())
                .costPrice(requestDto.getCostPrice())
                .warehouseLocation(requestDto.getWarehouseLocation())
                .status("PENDING") // 초기 상태는 '입고대기'
                .orderDate(LocalDateTime.now())
                .build();

        return orderRepository.save(newOrder);
    }

    /**
     * 모든 주문서 목록을 최신 순으로 조회합니다.
     */
    public List<PurchaseOrder> findAllPurchaseOrders() {
        return orderRepository.findAll();
    }
}
