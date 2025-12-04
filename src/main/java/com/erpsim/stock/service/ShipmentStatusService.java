package com.erpsim.stock.service;

import com.erpsim.stock.dto.ShipmentStatusDTO;
import com.erpsim.stock.repository.ShipmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ShipmentStatusService {

    private final ShipmentRepository shipmentRepository;

    // 🔹 검색 기반 메서드 (keyword 없으면 빈 배열 리턴 → 렉 방지)
    public List<ShipmentStatusDTO> getShipmentStatusList(String keyword) {

        if (keyword == null || keyword.trim().isEmpty()) {
            return List.of();  // 초기 페이지 접근 시 데이터 0개
        }

        return shipmentRepository.searchShipmentStatus(keyword.trim());
    }
}
