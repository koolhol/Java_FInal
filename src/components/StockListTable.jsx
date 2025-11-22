// src/components/StockListTable.jsx (날짜 포맷팅 유지)

import React from 'react';

// props에서 selectedStockId, setSelectedStockId를 제거하고 onEditClick을 추가
const StockListTable = ({ stocks, onEditClick }) => {

    /**
     * 날짜 문자열을 한국어 사용자 친화적인 형식으로 변환합니다.
     */
    const formatDate = (dateString) => {
        if (!dateString) return '정보 없음';

        try {
            let formattedString = dateString;
            
            // 기존 포맷팅 로직 유지

            const date = new Date(formattedString);

            if (isNaN(date)) {
                return dateString;
            }

            // 한국어 형식으로 변환: "2025년 11월 20일 오후 11:02:34"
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
                    {/* ✅ [수정]: <tr> 태그와 <th> 태그 사이에 공백을 제거하여 오류를 해결합니다. */}
                    <tr><th>품목 코드</th><th>품목명</th><th>현재 수량</th><th>창고 위치</th><th>최종 업데이트</th><th>수정</th></tr>
                </thead>
                <tbody>
                    {stocks.map(stock => (
                        <tr key={stock.id}>
                            {/* ✅ [수정]: <td> 태그를 한 줄에 붙여서 공백 텍스트 노드 생성을 방지합니다. */}
                            <td>{stock.productCode}</td><td>{stock.productName}</td><td>{stock.quantity}</td><td>{stock.warehouseLocation}</td><td>{formatDate(stock.lastUpdatedDate)}</td>
                            <td>
                                {/* ✅ 수정 버튼 로직은 그대로 유지합니다. */}
                                <button 
                                    className="edit-row-btn" 
                                    onClick={(e) => {
                                        e.stopPropagation(); // 행 선택 이벤트가 발생하지 않도록 버블링 방지
                                        onEditClick(stock);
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
