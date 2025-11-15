// src/pages/PurchaseOrderPage.jsx
import React, { useState } from 'react';
import { useStockState, useStockDispatch } from '../contexts/StockContext';

const PurchaseOrderPage = () => {
    const { purchaseOrders } = useStockState(); // Context에서 주문서 목록 읽기
    const dispatch = useStockDispatch(); // Context에 액션 전달하기

    // 폼 입력을 위한 로컬 상태
    const [supplier, setSupplier] = useState('');
    const [itemName, setItemName] = useState('');
    const [quantity, setQuantity] = useState(1);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!supplier || !itemName || quantity <= 0) {
            alert("모든 필드를 올바르게 입력하세요.");
            return;
        }

        // 1. Context의 리듀서에게 주문 생성 액션을 보냅니다.
        dispatch({
            type: 'CREATE_PURCHASE_ORDER',
            payload: { supplier, itemName, quantity }
        });

        alert("새 자재 주문서가 생성되었습니다.");

        // 폼 초기화
        setSupplier('');
        setItemName('');
        setQuantity(1);
    };

    return (
        <div className="erp-container">
            <h1 className="erp-header">
                <span className="icon">🧾</span>
                자재 주문서
            </h1>

            {/* 새 주문서 생성 폼 */}
            <form onSubmit={handleSubmit} className="erp-form simple-form">
                <h3>새 주문서 작성</h3>
                <input 
                    type="text" 
                    placeholder="공급처명" 
                    value={supplier} 
                    onChange={(e) => setSupplier(e.target.value)} 
                />
                <input 
                    type="text" 
                    placeholder="품목명" 
                    value={itemName} 
                    onChange={(e) => setItemName(e.target.value)} 
                />
                <input 
                    type="number" 
                    min="1"
                    placeholder="수량" 
                    value={quantity} 
                    onChange={(e) => setQuantity(Number(e.target.value))} 
                />
                <button type="submit" className="form-submit-button small">
                    주문 생성
                </button>
            </form>

            <hr className="divider" />

            {/* 기존 주문서 목록 */}
            <h3>주문서 목록</h3>
            <div className="table-wrapper">
                <table className="erp-table">
                    <thead>
                        <tr>
                            <th>주문일</th>
                            <th>공급처</th>
                            <th>품목명</th>
                            <th>수량</th>
                            <th>상태</th>
                        </tr>
                    </thead>
                    <tbody>
                        {purchaseOrders.map(order => (
                            <tr key={order.id}>
                                <td className="text-date">{new Date(order.orderDate).toLocaleDateString()}</td>
                                <td className="text-left">{order.supplier}</td>
                                <td className="text-left">{order.itemName}</td>
                                <td>{order.quantity}</td>
                                <td>{order.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PurchaseOrderPage;