// src/pages/StockManagementPage.jsx
import React, { useCallback } from 'react';
import StockListTable from '../components/StockListTable';
import { useStockState, useStockDispatch } from '../contexts/StockContext'; // 1. Context Hook 임포트

// ⬇️ UI 확인을 위한 임시(Mock) 데이터 정의 (제거) ⬇️
// const MOCK_STOCKS = [...]; (제거됨)

const StockManagementPage = () => {
    // 1. Context에서 상태와 dispatch 함수를 가져옵니다.
    const { stocks } = useStockState();
    const dispatch = useStockDispatch();

    // 2. 재고 업데이트 핸들러 (API 호출 대신 dispatch 호출)
    const handleUpdateStock = useCallback((id, newQuantity) => {
        try {
            // 3. Reducer에게 'UPDATE_QUANTITY' 액션을 전달합니다.
            dispatch({
                type: 'UPDATE_QUANTITY',
                payload: { id, newQuantity }
            });
            alert(`ID ${id} 품목의 수량이 ${newQuantity}로 업데이트되었습니다.`);
            
        } catch (error) {
            console.error("수정 실패:", error);
            alert("오류가 발생했습니다.");
        }
        // dispatch는 React가 변경되지 않음을 보장하므로 의존성 배열에 추가합니다.
    }, [dispatch]);


    return (
        <div className="erp-container"> 
            <h1 className="erp-header">
                <span className="icon">📦</span> 
                재고 현황
            </h1>
            <StockListTable 
                stocks={stocks} // 4. Context에서 받은 stocks를 전달
                onUpdateQuantity={handleUpdateStock} 
            />
        </div>
    );
};

export default StockManagementPage;