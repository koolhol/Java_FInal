// src/components/StockListTable.jsx

import React from 'react';
import { formatWarehouseName } from '../../utils/warehouseUtils';

/**
 * 재고 목록 테이블 컴포넌트
 * props:
 * - stocks: 재고 배열
 * - onEditClick: 수정 버튼 클릭 시 호출되는 함수 (stock 객체 전달)
 */
const StockListTable = ({ stocks, onEditClick }) => {

    /**
     * 날짜 문자열을 한국어 사용자 친화적인 형식으로 변환
     * 예: "2025년 11월 20일 오후 11:02:34"
     */
    const formatDate = (dateString) => {
        if (!dateString) return '정보 없음';

        try {
            const date = new Date(dateString);
            if (isNaN(date)) return dateString;

            return date.toLocaleString('ko-KR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: 'numeric',
                minute: 'numeric',
                second: 'numeric',
                hour12: true
            });
        } catch (e) {
            console.error("날짜 포맷팅 오류:", e);
            return dateString;
        }
    };

    if (!stocks || stocks.length === 0) {
        return <div className="no-data-state">등록된 재고 품목이 없습니다.</div>;
    }

    return (
        <div className="table-wrapper">
            <table className="erp-table">
                <thead>
                    <tr>
                        <th>제품 코드</th>
                        {/* 🚨 추가된 컬럼: 브랜드 */}
                        <th>브랜드</th> 
                        <th>제품명</th>
                        <th>현재 수량</th>
                        <th>제품 위치</th>
                        <th>최종 업데이트</th>
                        <th>수정</th>
                    </tr>
                </thead>
                <tbody>
                    {stocks.map(stock => (
                        <tr key={stock.id}>
                            <td>{stock.productCode}</td>
                            <td>{stock.brand || '-'}</td>
                            <td>{stock.productName}</td>
                            <td>{stock.quantity}</td>
                            <td>{formatWarehouseName(stock.warehouseLocation)}</td>
                            <td>{formatDate(stock.lastUpdatedDate)}</td>
                            <td>
                                <button
                                    className="edit-row-btn"
                                    onClick={(e) => {
                                        e.stopPropagation(); // 행 클릭 이벤트 방지
                                        onEditClick(stock); // 상위에서 편집 로직 실행
                                    }}
                                >
                                    수정
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StockListTable;
