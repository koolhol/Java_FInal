// src/pages/ShipmentPage.jsx
import React, { useState } from 'react';
import { useStockState, useStockDispatch } from '../contexts/StockContext';

const ShipmentPage = () => {
    const { stocks } = useStockState(); // Context에서 현재 재고 상태 읽기
    const dispatch = useStockDispatch(); // Context에 액션 전달하기

    // 폼 입력을 위한 로컬 상태
    const [selectedStockId, setSelectedStockId] = useState('');
    const [shipQuantity, setShipQuantity] = useState(1);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!selectedStockId) {
            alert("출하할 품목을 선택하세요.");
            return;
        }

        const stockToShip = stocks.find(s => s.id === Number(selectedStockId));
        
        if (shipQuantity <= 0) {
            alert("수량은 1 이상이어야 합니다.");
            return;
        }

        if (stockToShip.quantity < shipQuantity) {
            alert(`출하 수량이 현재 재고(${stockToShip.quantity}개)보다 많습니다.`);
            return;
        }

        // 1. Context의 리듀서에게 출하 액션을 보냅니다.
        dispatch({
            type: 'PROCESS_SHIPMENT',
            payload: {
                items: [{ id: Number(selectedStockId), quantity: Number(shipQuantity) }]
            }
        });

        alert(`[출하 완료] ${stockToShip.productName} ${shipQuantity}개 출하 처리되었습니다.`);
        
        // 폼 초기화
        setSelectedStockId('');
        setShipQuantity(1);
    };

    return (
        <div className="erp-container">
            <h1 className="erp-header">
                <span className="icon">🚚</span>
                재고 출하
            </h1>
            
            <form onSubmit={handleSubmit} className="erp-form">
                <div className="form-group">
                    <label htmlFor="stock-select">출하 품목</label>
                    <select 
                        id="stock-select" 
                        value={selectedStockId}
                        onChange={(e) => setSelectedStockId(e.target.value)}
                    >
                        <option value="" disabled>품목을 선택하세요...</option>
                        {stocks.map(stock => (
                            <option key={stock.id} value={stock.id}>
                                {stock.productName} (현재 재고: {stock.quantity})
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="ship-quantity">출하 수량</label>
                    <input
                        id="ship-quantity"
                        type="number"
                        min="1"
                        value={shipQuantity}
                        onChange={(e) => setShipQuantity(Number(e.target.value))}
                    />
                </div>

                <button type="submit" className="form-submit-button">
                    출하 처리
                </button>
            </form>
        </div>
    );
};

export default ShipmentPage;