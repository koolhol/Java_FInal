// src/components/purchase/PurchaseOrderTable.jsx

import React from 'react';

const statusMap = {
    PENDING: "입고됨",
    COMPLETED: "완료",
    CANCELLED: "취소",
};

function PurchaseOrderTable({ orders }) {
    return (
        <table className="erp-table">
            <thead>
                <tr>
                    <th>거래처</th>
                    <th>품목</th>
                    <th>수량</th>
                    <th>상태</th>
                    <th>주문일</th>
                </tr>
            </thead>

            <tbody>
                {orders.map(order => (
                    <tr key={order.id}>
                        <td>{order.supplier}</td>
                        <td>{order.itemName}</td>
                        <td>{order.quantity}</td>
                        <td>{statusMap[order.status]}</td>
                        <td>{new Date(order.orderDate).toLocaleString()}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default PurchaseOrderTable;
