// src/pages/StockManagementPage.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { getStockList, updateStockQuantity } from '../api/stockApi';
import StockListTable from '../components/StockListTable'; 

const StockManagementPage = () => {
    const [stocks, setStocks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 데이터를 백엔드에서 불러오는 핵심 함수 (useCallback으로 최적화)
    const fetchStocks = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getStockList();
            setStocks(data);
        } catch (err) {
            setError("데이터를 불러오는 데 실패했습니다. 서버 상태 및 CORS 설정을 확인하세요.");
            console.error("Fetch Stocks Error:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchStocks();
    }, [fetchStocks]); // fetchStocks 의존성 추가

    // 재고 업데이트 핸들러 함수 (useCallback으로 최적화)
    const handleUpdateStock = useCallback(async (id, newQuantity) => {
        try {
            // 1. 백엔드 API 호출로 업데이트 요청 및 업데이트된 객체 받기
            const updatedStock = await updateStockQuantity(id, newQuantity);
            
            // 2. 상태(stocks)를 최신 데이터로 갱신 (화면 리렌더링)
            setStocks(prevStocks =>
                prevStocks.map(stock => (stock.id === id ? updatedStock : stock))
            );
            console.log(`ID ${id} 품목의 수량이 ${newQuantity}로 업데이트되었습니다.`);
            // alert 대신 잠시 성공 메시지를 표시하는 기능 구현을 위해 alert는 생략합니다.

        } catch (error) {
            // 오류 처리 강화
            const errorMessage = error.response?.data?.message 
                                 || error.message
                                 || "알 수 없는 업데이트 오류";
                                 
            alert(`업데이트 실패: ${errorMessage}`);
            // 하위 컴포넌트 (StockUpdateForm)의 catch 블록 실행을 위해 에러를 다시 던집니다.
            throw error; 
        }
    }, []);


    // 로딩 및 오류 상태 UI 처리
    if (loading) return <div className="loading-state">데이터 로딩 중...</div>;
    if (error) return <div className="error-state">오류: {error}</div>;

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