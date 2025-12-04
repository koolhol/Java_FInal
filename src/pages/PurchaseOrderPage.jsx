// src/pages/PurchaseOrderPage.jsx

import React, { useState, useEffect, useCallback } from 'react';
import { createPurchaseOrder, getPurchaseOrders, addStock } from '../api/stockApi';
import PurchaseForm from '../components/purchase/PurchaseForm';
import PurchaseOrderTable from '../components/purchase/PurchaseOrderTable';

function PurchaseOrderPage() {
    const [orderList, setOrderList] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // 발주 목록 로드
    const loadPurchaseOrders = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            const data = await getPurchaseOrders();
            setOrderList(data);
        } catch (err) {
            console.error(err);
            setError("발주 목록을 불러오는 데 실패했습니다.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadPurchaseOrders();
    }, [loadPurchaseOrders]);

    // 발주 등록 + 재고 자동 생성
    const handleCreateOrder = async (validOrders) => {
        setIsLoading(true);
        setError(null);

        try {
            for (const row of validOrders) {
                // 1. 발주 생성
                await createPurchaseOrder({
                    supplier: "본사",
                    // 🚨 핵심 수정: productCode 전송 (PurchaseOrderTable에서 productCode를 사용했으므로)
                    // row.itemData.productCode가 null이 아닌지 확인해야 합니다!
                    productCode: row.itemData.productCode, 
                    
                    itemName: row.itemData.productName,
                    quantity: Number(row.orderQuantity),
                    
                    brand: row.itemData.brand, 
                    costPrice: row.itemData.costPrice,
                });

                // 2. 재고 자동 등록 (warehouseLocation 반영)
                await addStock({
                    itemMasterId: row.itemData.id,
                    quantity: Number(row.orderQuantity),
                    warehouseLocation: row.warehouseLocation || row.itemData.baseWarehouse || "WH100"
                });
            }

            alert("발주 등록 및 재고 처리가 완료되었습니다.");
            loadPurchaseOrders();

        } catch (err) {
            console.error(err);
            setError("구매 주문 생성 중 오류가 발생했습니다. (키 중복 또는 필수 값 누락 확인)");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="erp-container">
            <h1 className="erp-header">발주 및 입고 관리</h1>

            <PurchaseForm onCreateOrder={handleCreateOrder} />

            <hr />

            <h3>발주 목록</h3>
            {isLoading && <p>로딩 중...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            {!isLoading && !error && (
                <PurchaseOrderTable orders={orderList} />
            )}
        </div>
    );
}

export default PurchaseOrderPage;