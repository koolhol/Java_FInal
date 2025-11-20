import axios from "axios";

// ----------------------- API 기본 URL
const API_BASE_URL = "http://localhost:8080/api/stock";
const SHIPMENT_API_URL = `${API_BASE_URL}/shipment`; // /api/stock/shipment

// ----------------------- 1. 재고 목록 조회 (전체 조회, 검색 가능)
export const getStockList = async (searchParams = {}) => {
    try {
        const queryString = new URLSearchParams(searchParams).toString();
        const url = queryString ? `${API_BASE_URL}?${queryString}` : API_BASE_URL;
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error("Error fetching stock list:", error);
        throw error;
    }
};

// ----------------------- 2. 특정 재고 상세 조회 (productCode 기준)
export const getStockByProductCode = async (productCode) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/code/${productCode}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching stock with productCode ${productCode}:`, error);
        throw error;
    }
};

// ----------------------- 3. 재고 수량 업데이트 (PUT /api/stock/{id}/quantity)
export const updateStockQuantity = async (id, newQuantity) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/${id}/quantity`, {
            newQuantity
        });
        return response.data;
    } catch (error) {
        console.error(`Error updating quantity for stock ID ${id}:`, error);
        throw error;
    }
};

// ----------------------- 4. 재고 전체 정보 업데이트 (PUT /api/stock/{id})
export const updateAllStockInfo = async (id, stockData) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/${id}`, stockData);
        return response.data;
    } catch (error) {
        console.error(`Error updating all info for stock ID ${id}:`, error);
        throw error;
    }
};

// ----------------------- 5. 재고 추가 (POST /api/stock)
export const addStock = async (stockData) => {
    try {
        const response = await axios.post(API_BASE_URL, stockData);
        return response.data;
    } catch (error) {
        console.error("Error adding stock:", error);
        throw error;
    }
};

// ----------------------- 6. 재고 삭제 (DELETE /api/stock/{id})
export const deleteStock = async (id) => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting stock with ID ${id}:`, error);
        throw error;
    }
};

// ----------------------- 7. 출하 처리 (POST /api/stock/shipment)
export const processShipment = async (customerName, shipmentItems) => {
    try {
        const body = {
            customerName,
            items: shipmentItems
        };
        const response = await axios.post(SHIPMENT_API_URL, body);
        return response.data;
    } catch (error) {
        console.error("Error processing shipment:", error);
        throw new Error(
            error.response?.data || "출하 처리 중 오류가 발생했습니다."
        );
    }
};

// ----------------------- 8. 구매 주문 목록 조회 (GET /api/stock/purchase-orders)
export const getPurchaseOrders = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/purchase-orders`);
        return response.data;
    } catch (error) {
        console.error("Error fetching purchase orders:", error);
        throw new Error(
            error.response?.data || "구매 주문 목록 조회 중 오류가 발생했습니다."
        );
    }
};

// ----------------------- 9. 구매 주문 생성 (POST /api/stock/purchase-orders)
export const createPurchaseOrder = async (orderData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/purchase-orders`, orderData);
        return response.data;
    } catch (error) {
        console.error("Error creating purchase order:", error);
        throw new Error(
            error.response?.data || "구매 주문 생성 중 오류가 발생했습니다."
        );
    }
};
