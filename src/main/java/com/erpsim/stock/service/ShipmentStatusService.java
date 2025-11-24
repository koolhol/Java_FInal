// src/main/java/com/erpsim/stock/service/ShipmentStatusService.java (전체 코드)
package com.erpsim.stock.service;

import com.erpsim.stock.dto.ShipmentStatusDTO;
// 🚨 수정: ShipmentItemRepository 대신 ShipmentRepository 사용
import com.erpsim.stock.repository.ShipmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ShipmentStatusService {

    // 🚨 수정: ShipmentRepository 주입
    private final ShipmentRepository shipmentRepository;

    public List<ShipmentStatusDTO> getShipmentStatusList() {
        // 🚨 수정: ShipmentRepository의 쿼리 호출
        return shipmentRepository.findShipmentStatusList();
    }
}