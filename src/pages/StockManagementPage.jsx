// src/pages/StockManagementPage.jsx
import React, { useState, useCallback } from 'react';

import StockListTable from '../components/StockListTable'; 

// ⬇️ UI 확인을 위한 임시(Mock) 데이터 정의 ⬇️
const MOCK_STOCKS = [
    { id: 1, productCode: 'P001', productName: '고성능 노트북 Pro', quantity: 50, warehouseLocation: 'A-101', lastUpdatedDate: new Date().toISOString() },
    { id: 2, productCode: 'P002', productName: '4K 모니터 27인치', quantity: 120, warehouseLocation: 'A-102', lastUpdatedDate: new Date().toISOString() },
    { id: 3, productCode: 'P003', productName: '무선 마우스 G-Series', quantity: 300, warehouseLocation: 'B-205', lastUpdatedDate: new Date().toISOString() },
    { id: 4, productCode: 'P004', productName: '인체공학 키보드', quantity: 80, warehouseLocation: 'A-101', lastUpdatedDate: new Date().toISOString() },
];

const StockManagementPage = () => {
    const [stocks, setStocks] = useState(MOCK_STOCKS); 

    // 2. 재고 업데이트 핸들러 함수 (API 호출 제거)
    const handleUpdateStock = useCallback(async (id, newQuantity) => {
        
        console.log(`[MOCK] ID ${id} 품목의 수량을 ${newQuantity}로 업데이트 요청`);
        
        // 1. 상태(stocks)를 최신 데이터로 갱신 (화면 리렌더링)
        const updatedStock = {
            ...stocks.find(stock => stock.id === id),
            quantity: newQuantity,
            lastUpdatedDate: new Date().toISOString(), 
        };

        setStocks(prevStocks =>
            prevStocks.map(stock => (stock.id === id ? updatedStock : stock))
        );
        alert(`ID ${id} 품목의 수량이 ${newQuantity}로 업데이트되었습니다. (Mock)`);
        
        return updatedStock; 
    }, [stocks]); 


    return (
        <div className="erp-container"> 
            <h1 className="erp-header">
                <span className="icon">📦</span> 
                ERPSIM 재고 관리 시스템
            </h1>
            <StockListTable 
                stocks={stocks} 
                onUpdateQuantity={handleUpdateStock} 
            />
        </div>
    );
};

export default StockManagementPage;

// ⬇️ 이전 코드에서 사용되던 useEffect나 fetchStocks 함수는 완전히 제거되었습니다. ⬇️