import React, { useState, useEffect, useCallback } from 'react';
import { createPurchaseOrder, getPurchaseOrders } from '../api/stockApi'; 

function PurchaseOrderPage() {
    const [orderList, setOrderList] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const [form, setForm] = useState({
        supplier: '',
        itemName: '',
        quantity: 0
    });

    const loadPurchaseOrders = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await getPurchaseOrders();
            setOrderList(data);
        } catch (err) {
            setError('주문 목록을 불러오는 데 실패했습니다.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadPurchaseOrders();
    }, [loadPurchaseOrders]);

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === 'quantity' ? parseInt(value) || 0 : value
        }));
    };

    const handleCreateOrder = async (e) => {
        e.preventDefault();
        setError(null);

        if (!form.supplier || !form.itemName || form.quantity <= 0) {
            alert('모든 필드를 올바르게 입력해주세요.');
            return;
        }

        try {
            await createPurchaseOrder(
                form.supplier,
                form.itemName,
                form.quantity
            );
            
            alert('주문서가 성공적으로 생성되었습니다.');
            loadPurchaseOrders(); 
            setForm({ supplier: '', itemName: '', quantity: 0 }); 

        } catch (err) {
            const errorMessage = typeof err === 'string' ? err : err.message || '알 수 없는 오류가 발생했습니다.';
            setError(`주문서 생성 실패: ${errorMessage}`);
        }
    };
    
    // ⚠️ 오류 해결을 위해 OrderListTable 컴포넌트 대신 테이블을 직접 렌더링합니다.
    const OrderTable = ({ orders }) => (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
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
                        <td>{order.id}</td>
                        <td>{order.supplier}</td>
                        <td>{order.itemName}</td>
                        <td>{order.quantity}</td>
                        <td>{order.status}</td>
                        <td>{new Date(order.orderDate).toLocaleString()}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );

    return (
        <div className="purchase-order-page">
            <h2>🧾 발주서 관리</h2>
            
            <div className="order-form-container">
                <h3>새 주문서 등록</h3>
                <form onSubmit={handleCreateOrder}>
                    <input 
                        type="text" 
                        name="supplier"
                        value={form.supplier} 
                        onChange={handleFormChange} 
                        placeholder="거래처명" 
                        required 
                    />
                    <input 
                        type="text" 
                        name="itemName"
                        value={form.itemName} 
                        onChange={handleFormChange} 
                        placeholder="품목명" 
                        required 
                    />
                    <input 
                        type="number" 
                        name="quantity"
                        value={form.quantity} 
                        onChange={handleFormChange} 
                        placeholder="수량" 
                        min="1"
                        required 
                    />
                    <button type="submit">주문서 등록</button>
                </form>
            </div>

            <hr />

            <div className="order-list-container">
                <h3>발주 목록</h3>
                {isLoading && <p>데이터 로딩 중...</p>}
                {error && <p className="error-message">오류: {error}</p>}
                {!isLoading && !error && <OrderTable orders={orderList} />} 
            </div>
        </div>
    );
}

export default PurchaseOrderPage;