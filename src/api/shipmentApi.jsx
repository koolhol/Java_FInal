// src/api/shipmentApi.js

import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

/**
 * 출하 현황 목록을 조회합니다. (GET /api/shipments)
 */
export const getShipmentStatusList = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/shipments`);
        
        // 🚨 수정된 부분: response.data가 이미 배열이므로 그대로 반환합니다.
        // 이전에 시도했던 response.data.data에서 원상 복구합니다.
        return response.data; 

    } catch (error) {
        console.error("Error fetching shipment status list:", error);
        throw new Error(error.response?.data?.message || "출하 현황 목록을 불러오는 데 실패했습니다.");
    }
};

/**
 * 🚨 [수정] 출하 취소 (POST /api/shipments/{id}/cancel) - 재고 복구 + 기록 삭제
 * 백엔드 ShipmentService에서 재고를 원복(증가)시킨 후 기록을 삭제합니다.
 */
export const cancelShipment = async (id) => { 
    try {
        // POST 요청으로 변경하고 올바른 엔드포인트 사용
        const response = await axios.post(`${API_BASE_URL}/shipments/${id}/cancel`);
        return response.data;
    } catch (error) {
        console.error('출하 취소 실패:', error);
        throw new Error(error.response?.data?.message || "출하 취소에 실패했습니다.");
    }
};

/**
 * 🚨 [수정] 출하 기록 삭제 (DELETE /api/shipments/{id}) - 재고 복구 안 함
 * 단순히 기록만 삭제하고 재고는 복구하지 않습니다.
 */
export const removeShipmentRecord = async (id) => { 
    try {
        // 올바른 엔드포인트 사용
        const response = await axios.delete(`${API_BASE_URL}/shipments/${id}`);
        return response.data;
    } catch (error) {
        console.error('출하 기록 삭제 실패 (재고 복구 없음):', error);
        throw new Error(error.response?.data?.message || "출하 기록 삭제에 실패했습니다.");
    }
};