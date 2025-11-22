// src/api/shipmentApi.js

import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

/**
 * 출하 현황 목록을 조회합니다. (GET /api/shipments)
 */
export const getShipmentStatusList = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/shipments`);
        return response.data;
    } catch (error) {
        console.error("Error fetching shipment status list:", error);
        throw new Error(error.response?.data?.message || "출하 현황 목록을 불러오는 데 실패했습니다.");
    }
};

/**
 * 🚨 [기능 1] 출하 취소 (DELETE /api/shipments/{id}) - 재고 복구 로직 실행
 * 백엔드 ShipmentService에서 재고를 원복(증가)시켜야 합니다.
 */
export const cancelShipment = async (id) => { 
    try {
        // 기존 deleteShipment 함수명을 cancelShipment로 변경하여 명확하게 합니다.
        const response = await axios.delete(`${API_BASE_URL}/shipments/${id}`);
        return response.data;
    } catch (error) {
        console.error('출하 취소 실패:', error);
        throw new Error(error.response?.data?.message || "출하 취소에 실패했습니다.");
    }
};

/**
 * 🚨 [기능 2] 출하 기록 삭제 (DELETE /api/shipments/delete-only/{id}) - 재고 복구 안 함
 * 새로운 엔드포인트(delete-only)가 필요하며, 백엔드에서 재고 복구 로직을 건너뛰어야 합니다.
 */
export const removeShipmentRecord = async (id) => { 
    try {
        // 백엔드에 재고 복구를 하지 않는 전용 엔드포인트가 필요합니다.
        const response = await axios.delete(`${API_BASE_URL}/shipments/delete-only/${id}`);
        return response.data;
    } catch (error) {
        console.error('출하 기록 삭제 실패 (재고 복구 없음):', error);
        throw new Error(error.response?.data?.message || "출하 기록 삭제에 실패했습니다.");
    }
};