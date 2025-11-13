// src/components/StockListTable.jsx
import React from 'react';
import StockUpdateForm from './StockUpdateForm';

const StockListTable = ({ stocks, onUpdateQuantity }) => {
    
    return (
        <div className="table-wrapper">
            <table className="erp-table">
                <thead>
                    <tr>
                        <th className="th-id">ID</th>
                        <th className="th-code">품목 코드</th>
                        <th className="th-name">품목명</th>
                        <th className="th-quantity">현재 수량</th>
                        <th className="th-location">창고 위치</th>
                        <th className="th-date">최종 업데이트</th>
                        <th className="th-action">수량 조정</th>
                    </tr>
                </thead>
                <tbody>
                    {stocks.map((stock) => (
                        <tr key={stock.id}>
                            <td>{stock.id}</td>
                            <td>{stock.productCode}</td>
                            <td className="text-left">{stock.productName}</td>
                            <td>{stock.quantity}</td>
                            <td>{stock.warehouseLocation}</td>
                            <td className="text-date">{new Date(stock.lastUpdatedDate).toLocaleString()}</td> 
                            <td>
                                <StockUpdateForm
                                    stockId={stock.id}
                                    currentQuantity={stock.quantity}
                                    onUpdate={onUpdateQuantity}
                                />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StockListTable;