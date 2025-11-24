// src/api/itemApi.js

import axios from 'axios';

// 🚨 백엔드 서버의 기본 URL (ItemController 기준)
const API_BASE_URL = 'http://localhost:8080/api/item'; 
// 🚨 ItemMaster 조회 URL (ItemMasterController 기준)
const MASTER_API_URL = 'http://localhost:8080/api/item-master'; 

/**
 * 모든 제품 목록을 조회합니다. (GET 요청)
 * @param {object} searchParams - 검색 조건
 * @returns {Promise<Array>} 제품 목록
 */
export const getItemList = async (searchParams = {}) => {
    try {
        const response = await axios.get(API_BASE_URL, {
            params: searchParams
        });
        return response.data; 
    } catch (error) {
        console.error("제품 목록 조회 실패:", error);
        throw new Error(error.response?.data?.message || "서버에서 목록을 불러올 수 없습니다.");
    }
};

/**
 * 제품 코드를 기반으로 제품 상세 정보를 조회합니다. (GET 요청)
 * StockForm.jsx에서 사용되어 제품명과 창고 위치를 가져옵니다. (우리 회사 Item 테이블 정보)
 * @param {string} productCode - 조회할 제품 코드
 * @returns {Promise<object>} 제품 객체
 */
export const getItemByProductCode = async (productCode) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/code/${productCode}`);
        return response.data; 
    } catch (error) {
        console.error("제품 코드 조회 실패:", error);
        throw new Error(error.response?.data?.message || "해당 제품 코드를 찾을 수 없습니다.");
    }
};

// ----------------------------------------------------
// *** 새로 추가된 ItemMaster 조회 함수 ***
// ----------------------------------------------------

/**
 * [제품 코드 등록] 시 ItemMaster 기준 정보를 조회합니다. (GET 요청)
 * @param {string} productCode - 조회할 ItemMaster 코드
 * @returns {Promise<object>} ItemMaster 객체 (제품명, 브랜드, 원가, 정가 포함)
 */
export const getItemMasterInfoByProductCode = async (productCode) => {
    try {
        // 백엔드 엔드포인트: GET /api/item-master/code/{productCode} 사용 가정
        const response = await axios.get(`${MASTER_API_URL}/code/${productCode}`);
        return response.data; 
    } catch (error) {
        // ItemMaster에 없는 코드일 경우 404가 발생하며 에러를 던집니다.
        console.error("ItemMaster 기준 정보 조회 실패:", error);
        throw new Error(error.response?.data?.message || "기준 단가표에서 제품 코드를 찾을 수 없습니다.");
    }
};

// ----------------------------------------------------
// 기존 CRUD 함수
// ----------------------------------------------------

/**
 * 새 제품을 추가합니다. (POST 요청)
 * @param {object} newItem - 추가할 제품 객체
 * @returns {Promise<object>} 추가된 제품 객체
 */
export const addItem = async (newItem) => {
    try {
        const response = await axios.post(API_BASE_URL, newItem);
        return response.data;
    } catch (error) {
        console.error("제품 등록 실패:", error);
        throw new Error(error.response?.data?.message || "제품 등록 중 서버 오류가 발생했습니다.");
    }
};

/**
 * 기존 제품 정보를 수정합니다. (PUT 요청)
 * @param {object} updatedItem - 수정된 제품 객체 (productCode가 포함되어야 함)
 * @returns {Promise<object>} 수정된 제품 객체
 */
export const updateItem = async (updatedItem) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/${updatedItem.productCode}`, updatedItem);
        return response.data;
    } catch (error) {
        console.error("제품 수정 실패:", error);
        throw new Error(error.response?.data?.message || "제품 수정 중 서버 오류가 발생했습니다.");
    }
};
    
/**
 * 제품을 삭제합니다. (DELETE 요청)
 * @param {string} productCode - 삭제할 제품 코드
 * @returns {Promise<string>} 삭제된 제품 코드
 */
export const deleteItem = async (productCode) => {
    try {
        await axios.delete(`${API_BASE_URL}/${productCode}`);
        return productCode;
    } catch (error) {
        console.error("제품 삭제 실패:", error);
        throw new Error(error.response?.data?.message || "제품 삭제 중 서버 오류가 발생했습니다.");
    }
};

/**
 * 제품 단가표 조회 (GET 요청)
 * @returns {Promise<Array>} 제품 단가 목록
 */
export const getItemPriceList = async () => {
    try {
        // 백엔드 엔드포인트: GET /api/item/price-list
        const response = await axios.get(`${API_BASE_URL}/price-list`);
        return response.data;
    } catch (error) {
        console.error("제품 단가표 조회 실패:", error);
        throw new Error(error.response?.data?.message || "제품 단가표를 불러오는 중 오류가 발생했습니다.");
    }
};