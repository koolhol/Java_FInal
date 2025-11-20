// src/components/StockListTable.jsx (날짜 포맷팅 유지)

import React from 'react';

const StockListTable = ({ stocks, selectedStockId, setSelectedStockId }) => {
    
    const handleRowClick = (stockId) => {
        setSelectedStockId(prevId => (prevId === stockId ? null : stockId));
    };

    /**
     * 날짜 문자열을 한국어 사용자 친화적인 형식으로 변환합니다.
     */
    const formatDate = (dateString) => {
        if (!dateString) return '정보 없음';
        
        try {
            let formattedString = dateString;
            
            // '2025.11.20.11:02:34' 형식 처리
            if (dateString.match(/^\d{4}\.\d{2}\.\d{2}\.\d{2}:\d{2}:\d{2}$/)) {
                formattedString = dateString.replace(/\./g, '/').replace('/', ' ').replace('/', '/');
            }
            
            const date = new Date(formattedString);

            if (isNaN(date)) {
                return dateString;
            }

            // 한국어 형식으로 변환: "2025년 11월 20일 오전 11:02:34"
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
                        <th>ID</th>
                        <th>품목 코드</th>
                        <th>품목명</th>
                        <th>현재 수량</th> 
                        <th>창고 위치</th>
                        <th>최종 업데이트</th>
                    </tr>
                </thead>
                <tbody>
                    {stocks.map(stock => (
                        <tr 
                            key={stock.id} 
                            className={selectedStockId === stock.id ? 'selected-row' : ''}
                            onClick={() => handleRowClick(stock.id)}
                        >
                            <td>{stock.id}</td>
                            <td>{stock.productCode}</td>
                            <td>{stock.productName}</td>
                            <td>{stock.quantity}</td> 
                            <td>{stock.warehouseLocation}</td>
                            <td>{formatDate(stock.lastUpdatedDate)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StockListTable;