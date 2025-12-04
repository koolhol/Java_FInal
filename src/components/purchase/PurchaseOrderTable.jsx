// src/components/purchase/PurchaseOrderTable.jsx

import React from 'react';
import { formatWarehouseName } from '../../utils/warehouseUtils';

// 💰 가격 포맷터
const formatPrice = (price) => {
    const numPrice = Number(price);
    if (!Number.isFinite(numPrice) || numPrice === 0) return '0';
    return numPrice.toLocaleString('ko-KR');
};

function PurchaseOrderTable({ orders }) {
    return (
        <table className="erp-table">
            <thead>
                <tr>
                    <th>제품 코드</th>
                    <th>거래처</th>
                    <th>브랜드</th>
                    <th>제품명</th>
                    <th>수량</th>
                    <th>원가</th>
                    <th>입고 위치</th>
                    <th>주문일시</th>
                </tr>
            </thead>

            <tbody>
                {orders.map(order => (
                    <tr key={order.id}>
                        <td>{order.productCode || "-"}</td>
                        <td>{order.supplier}</td>
                        <td>{order.brand || "-"}</td> 
                        <td>{order.itemName}</td>
                        <td>{order.quantity}</td>
                        <td className="text-right">{formatPrice(order.costPrice)}</td> 
                        <td>{formatWarehouseName(order.warehouseLocation)}</td>
                        <td>{new Date(order.orderDate).toLocaleString()}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default PurchaseOrderTable;
