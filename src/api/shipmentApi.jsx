// src/api/shipmentApi.js

import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

/**
 * 📦 출하 현황 검색/조회 (검색어 없으면 전체)
 * GET /api/shipments/status
 * @param {object|string} searchParams 검색 파라미터(기존 문자열 keyword도 지원)
 */
export const getShipmentStatusList = async (searchParams = {}) => {
    const params =
        typeof searchParams === 'string'
            ? { keyword: searchParams }
            : searchParams;

    try {
        const response = await axios.get(`${API_BASE_URL}/shipments/status`, {
            params,
        });

        return response.data;

    } catch (error) {
        console.error("Error fetching shipment status list:", error);
        throw new Error(
            error.response?.data?.message ||
            "출하 현황 목록을 불러오는 데 실패했습니다."
        );
    }
};

/**
 * 출하 취소 (재고 복구 + 기록 삭제)
 */
export const cancelShipment = async (id) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/shipments/${id}/cancel`);
        return response.data;
    } catch (error) {
        console.error('출하 취소 실패:', error);
        throw new Error(error.response?.data?.message || "출하 취소에 실패했습니다.");
    }
};

/**
 * 출하 기록만 삭제 (재고 복구 없음)
 */
export const removeShipmentRecord = async (id) => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/shipments/${id}`);
        return response.data;
    } catch (error) {
        console.error('출하 기록 삭제 실패:', error);
        throw new Error(error.response?.data?.message || "출하 기록 삭제에 실패했습니다.");
    }
};
