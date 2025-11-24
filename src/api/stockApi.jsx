// src/api/stockApi.jsx (전체 코드)

import axios from "axios";

// ----------------------- API 기본 URL
const API_BASE_URL = "http://localhost:8080/api/stock";
// 🚨 수정: 출하 API URL을 ShipmentController의 경로인 /api/shipments로 변경합니다.
const SHIPMENT_API_URL = "http://localhost:8080/api/shipments"; 

// ----------------------- 공통 에러 처리 함수
const handleApiError = (error, defaultMessage) => {
    console.error(defaultMessage, error);
    // 서버에서 받은 에러 메시지를 사용하거나, 기본 메시지를 사용합니다.
    throw new Error(error.response?.data?.message || error.response?.data || defaultMessage);
};

// ----------------------- 1. 재고 목록 조회
export const getStockList = async (searchParams = {}) => {
    try {
        const queryString = new URLSearchParams(searchParams).toString();
        const url = queryString ? `${API_BASE_URL}?${queryString}` : API_BASE_URL;
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        throw handleApiError(error, "재고 목록을 불러오는 데 실패했습니다.");
    }
};

// ----------------------- 2. 특정 재고 조회
export const getStockByProductCode = async (productCode) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/code/${productCode}`);
        return response.data;
    } catch (error) {
        throw handleApiError(error, `품목 코드 ${productCode}의 재고를 불러오는 데 실패했습니다.`);
    }
};

// ----------------------- 3. 재고 수량 업데이트
export const updateStockQuantity = async (id, newQuantity) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/${id}/quantity`, { newQuantity });
        return response.data;
    } catch (error) {
        throw handleApiError(error, `재고 ID ${id}의 수량을 업데이트하는 데 실패했습니다.`);
    }
};

// ----------------------- 4. 재고 전체 정보 업데이트
export const updateAllStockInfo = async (id, stockData) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/${id}`, stockData);
        return response.data;
    } catch (error) {
        throw handleApiError(error, `재고 ID ${id}의 전체 정보를 업데이트하는 데 실패했습니다.`);
    }
};

// ----------------------- 5. 재고 추가
export const addStock = async (stockData) => {
    try {
        const response = await axios.post(API_BASE_URL, stockData);
        return response.data;
    } catch (error) {
        throw handleApiError(error, "재고 등록에 실패했습니다. (키 중복 또는 필수 값 누락 확인)");
    }
};

// ----------------------- 6. 재고 삭제
export const deleteStock = async (id) => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/${id}`);
        return response.data;
    } catch (error) {
        throw handleApiError(error, `재고 ID ${id}를 삭제하는 데 실패했습니다.`);
    }
};

// ----------------------- 7. 출하 처리 (🚨 함수 시그니처 수정)
export const processShipment = async (requestDto) => {
    try {
        // 🚨 수정: 단일 requestDto 객체를 받아서 그대로 HTTP 본문(body)으로 사용합니다.
        // requestDto는 { customerName, items } 구조입니다.
        const response = await axios.post(SHIPMENT_API_URL, requestDto); 
        return response.data;
    } catch (error) {
        throw handleApiError(error, "출하 처리 중 오류가 발생했습니다.");
    }
};

// ----------------------- 8. 출하 취소 (재고 복구) (🚨 URL 수정 적용)
export const cancelShipment = async (shipmentId) => {
    try {
        // 출하 기록 ID를 사용하여 취소 엔드포인트 호출
        const response = await axios.post(`${SHIPMENT_API_URL}/${shipmentId}/cancel`);
        return response.data;
    } catch (error) {
        throw handleApiError(error, "출하 취소 중 오류가 발생했습니다.");
    }
};

// ----------------------- 9. 구매 주문 관련 (🚨 BASE URL을 API_BASE_URL에서 분리하거나 /api/stock 경로를 제거해야 합니다.)
// 백엔드 구조에 따라 API_BASE_URL을 사용하지 않고 절대 경로를 사용하는 것이 안전합니다.
export const getPurchaseOrders = async () => {
    try {
        // 가정: 구매 주문은 /api/purchase-orders 또는 /api/stock/purchase-orders에 있을 수 있습니다.
        // 현재 StockController는 해당 엔드포인트를 제공하지 않으므로, 백엔드 경로가 정확해야 합니다.
        // 현재 코드는 API_BASE_URL을 사용하므로, 그대로 유지합니다.
        const response = await axios.get(`${API_BASE_URL}/purchase-orders`);
        return response.data;
    } catch (error) {
        throw handleApiError(error, "구매 주문 목록 조회 중 오류가 발생했습니다.");
    }
};

export const createPurchaseOrder = async (orderData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/purchase-orders`, orderData);
        return response.data;
    } catch (error) {
        throw handleApiError(error, "구매 주문 생성 중 오류가 발생했습니다.");
    }
};