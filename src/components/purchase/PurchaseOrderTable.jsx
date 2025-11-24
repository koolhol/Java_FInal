// src/components/purchase/PurchaseOrderTable.jsx

import React from 'react';

const statusMap = {
    PENDING: "입고됨",
    COMPLETED: "완료",
    CANCELLED: "취소",
};

// 💰 가격 포맷팅 헬퍼 함수
const formatPrice = (price) => {
    // 🚨 null, undefined, 0, 빈 문자열 등을 모두 처리하여 '0' 또는 포맷된 문자열 반환
    const numPrice = Number(price);
    if (!Number.isFinite(numPrice) || numPrice === 0) return '0';
    return numPrice.toLocaleString('ko-KR');
};

function PurchaseOrderTable({ orders }) {
    return (
        <table className="erp-table">
            <thead>
                <tr>
                    {/* 🚨 추가: 품목 코드 */}
                    <th>품목 코드</th>
                    <th>거래처</th>
                    <th>브랜드</th>
                    <th>품목</th>
                    <th>수량</th>
                    <th>원가</th>
                    <th>상태</th>
                    <th>주문일</th>
                </tr>
            </thead>

            <tbody>
                {orders.map(order => (
                    <tr key={order.id}>
                        {/* 🚨 추가: 품목 코드 표시 (order.productCode 가정) */}
                        <td>{order.productCode || "-"}</td>
                        <td>{order.supplier}</td>
                        <td>{order.brand || "-"}</td> 
                        <td>{order.itemName}</td>
                        <td>{order.quantity}</td>
                        {/* 원가 표시 */}
                        <td className="text-right">{formatPrice(order.costPrice)}</td> 
                        <td>{statusMap[order.status]}</td>
                        <td>{new Date(order.orderDate).toLocaleString()}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default PurchaseOrderTable;