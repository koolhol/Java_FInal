package com.erpsim.stock.service;

import com.erpsim.stock.domain.PurchaseOrder;
import com.erpsim.stock.dto.PurchaseOrderRequestDto;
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
     * 새로운 주문서를 생성하고 DB에 저장합니다.
     */
    @Transactional
    public PurchaseOrder createPurchaseOrder(PurchaseOrderRequestDto requestDto) {
        PurchaseOrder newOrder = PurchaseOrder.builder()

                // 🚨 핵심 수정: 품목 코드 필드 매핑 추가
                .productCode(requestDto.getProductCode())

                .supplier(requestDto.getSupplier())
                .itemName(requestDto.getItemName())
                .quantity(requestDto.getQuantity())

                .brand(requestDto.getBrand())
                .costPrice(requestDto.getCostPrice())

                .status("PENDING") // 초기 상태는 '대기 중'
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