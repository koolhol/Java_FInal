// src/api/stockApi.js
import axios from 'axios';

// 백엔드 서버 주소
const API_BASE_URL = 'http://localhost:8080/api/stock';

/** 1. 전체 재고 목록 조회 (GET) */
export const getStockList = async () => {
  try {
    const response = await axios.get(API_BASE_URL);
    return response.data; 
  } catch (error) {
    console.error("재고 목록 조회 실패:", error);
    throw error;
  }
};

/** 2. 특정 재고 수량 업데이트 (PUT) */
export const updateStockQuantity = async (id, newQuantity) => {
  try {
    // PUT 요청 시, 백엔드의 DTO 구조에 맞게 { newQuantity: 값 } 형태로 전송
    const response = await axios.put(`${API_BASE_URL}/${id}`, {
      newQuantity: newQuantity 
    });
    // 백엔드에서 응답으로 반환된 업데이트된 재고 객체를 반환
    return response.data; 
  } catch (error) {
    console.error(`재고 ID ${id} 수량 업데이트 실패:`, error);
    throw error;
  }
};