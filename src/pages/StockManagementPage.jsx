// src/pages/StockManagementPage.jsx
import React, { useCallback } from 'react';
import StockListTable from '../components/StockListTable';
import { useStockState, useStockDispatch } from '../contexts/StockContext';
import ContentToolbar from '../components/ContentToolbar'; // 1. 툴바 임포트

const StockManagementPage = () => {
    // ... (기존 useStockState, useStockDispatch, handleUpdateStock 로직은 그대로 둡니다) ...
    const { stocks } = useStockState();
    const dispatch = useStockDispatch();

    const handleUpdateStock = useCallback((id, newQuantity) => {
        try {
            dispatch({
                type: 'UPDATE_QUANTITY',
                payload: { id, newQuantity }
            });
            alert(`ID ${id} 품목의 수량이 ${newQuantity}로 업데이트되었습니다.`);
            
        } catch (error) {
            console.error("수정 실패:", error);
            alert("오류가 발생했습니다.");
        }
    }, [dispatch]);

    return (
        <div className="erp-container"> 
            
            {/* 2. 스크린샷의 제목 ("품목")과 유사하게 헤더 수정 */}
            <h1 className="erp-header">
                품목 (재고 현황)
            </h1>

            {/* 3. "추가/수정/삭제" 툴바 추가 */}
            <ContentToolbar
                // 나중에 필요하면 여기에 함수를 연결합니다.
                // onAdd={() => alert('추가 버튼 클릭!')}
            />

            {/* 4. 스크린샷의 "검색조건" 영역 (가짜) */}
            <div className="search-box">
                <span className="search-title">검색조건</span>
                <select className="fake-select">
                    <option>전체</option>
                    <option>상품</option>
                    <option>기타</option>
                </select>
                <input type="text" placeholder="검색어 or 품목코드" className="fake-input" />
                <button className="search-btn">조회</button>
            </div>
            
            {/* 5. 기존 테이블 */}
            <StockListTable 
                stocks={stocks} 
                onUpdateQuantity={handleUpdateStock} 
            />
        </div>
    );
};

export default StockManagementPage;