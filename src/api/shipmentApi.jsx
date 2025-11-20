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
        throw new Error(error.response?.data || "출하 현황 목록을 불러오는 데 실패했습니다.");
    }
};


/**
 * 🚨 신규 추가: 출하 기록을 ID로 삭제합니다. (DELETE /api/shipments/{id})
 */
export const deleteShipment = async (id) => { 
    try {
        const response = await axios.delete(`${API_BASE_URL}/shipments/${id}`);
        return response.data;
    } catch (error) {
        console.error('출하 기록 삭제 실패:', error);
        throw new Error(error.response?.data || "출하 기록 삭제에 실패했습니다.");
    }
};