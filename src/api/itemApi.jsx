// src/api/itemApi.js

import axios from 'axios';

// 🚨 백엔드 서버의 기본 URL (개발 환경에 따라 변경 필요)
const API_BASE_URL = 'http://localhost:8080/api/item'; 

/**
 * 모든 품목 목록을 조회합니다. (GET 요청)
 * @param {object} searchParams - 검색 조건
 * @returns {Promise<Array>} 품목 목록
 */
export const getItemList = async (searchParams = {}) => {
    try {
        const response = await axios.get(API_BASE_URL, {
            params: searchParams
        });
        return response.data; 
    } catch (error) {
        console.error("품목 목록 조회 실패:", error);
        throw new Error(error.response?.data?.message || "서버에서 목록을 불러올 수 없습니다.");
    }
};

/**
 * 품목 코드를 기반으로 품목 상세 정보를 조회합니다. (GET 요청)
 * StockForm.jsx에서 사용되어 품목명과 창고 위치를 가져옵니다.
 * @param {string} productCode - 조회할 품목 코드
 * @returns {Promise<object>} 품목 객체
 */
export const getItemByProductCode = async (productCode) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/code/${productCode}`);
        return response.data; 
    } catch (error) {
        console.error("품목 코드 조회 실패:", error);
        throw new Error(error.response?.data?.message || "해당 상품 코드를 찾을 수 없습니다.");
    }
};

/**
 * 새 품목을 추가합니다. (POST 요청)
 * @param {object} newItem - 추가할 품목 객체
 * @returns {Promise<object>} 추가된 품목 객체
 */
export const addItem = async (newItem) => {
    try {
        const response = await axios.post(API_BASE_URL, newItem);
        return response.data;
    } catch (error) {
        console.error("품목 등록 실패:", error);
        throw new Error(error.response?.data?.message || "품목 등록 중 서버 오류가 발생했습니다.");
    }
};

/**
 * 기존 품목 정보를 수정합니다. (PUT 요청)
 * @param {object} updatedItem - 수정된 품목 객체 (productCode가 포함되어야 함)
 * @returns {Promise<object>} 수정된 품목 객체
 */
export const updateItem = async (updatedItem) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/${updatedItem.productCode}`, updatedItem);
        return response.data;
    } catch (error) {
        console.error("품목 수정 실패:", error);
        throw new Error(error.response?.data?.message || "품목 수정 중 서버 오류가 발생했습니다.");
    }
};

/**
 * 품목을 삭제합니다. (DELETE 요청)
 * @param {string} productCode - 삭제할 품목 코드
 * @returns {Promise<string>} 삭제된 품목 코드
 */
export const deleteItem = async (productCode) => {
    try {
        await axios.delete(`${API_BASE_URL}/${productCode}`);
        return productCode;
    } catch (error) {
        console.error("품목 삭제 실패:", error);
        throw new Error(error.response?.data?.message || "품목 삭제 중 서버 오류가 발생했습니다.");
    }
};

/**
 * 품목 단가표 조회 (GET 요청)
 * @returns {Promise<Array>} 품목 단가 목록
 */
export const getItemPriceList = async () => {
    try {
        // 백엔드 엔드포인트: GET /api/item/price-list
        const response = await axios.get(`${API_BASE_URL}/price-list`);
        return response.data;
    } catch (error) {
        console.error("품목 단가표 조회 실패:", error);
        throw new Error(error.response?.data?.message || "품목 단가표를 불러오는 중 오류가 발생했습니다.");
    }
};
