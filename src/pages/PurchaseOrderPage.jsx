// src/pages/PurchaseOrderPage.jsx

import React, { useState, useEffect, useCallback } from 'react';
import { createPurchaseOrder, getPurchaseOrders } from '../api/stockApi';
import { getItemByProductCode } from '../api/itemApi';
import { addStock } from '../api/stockApi';

function PurchaseOrderPage() {
    const [orderList, setOrderList] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // 주문서 폼 상태 (거래처 제거)
    const [rows, setRows] = useState([
        { productCode: "", itemData: null, orderQuantity: "" }
    ]);

    // 상태 표시 매핑
    const statusMap = {
        PENDING: "입고됨",
        COMPLETED: "완료",
        CANCELLED: "취소"
    };

    // 주문 목록 로드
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

    // 품목 코드 입력 시 자동완성 처리
    const handleProductCodeBlur = async (index, productCode) => {
        if (!productCode) return;

        try {
            console.log("🔎 [주문서] 품목코드 입력:", productCode);
            const item = await getItemByProductCode(productCode);
            console.log("📦 Item Master 반환:", item);

            updateRow(index, {
                ...rows[index],
                itemData: item,
            });

            console.log("🔧 주문서 행 업데이트:", index, rows[index]);
        } catch (err) {
            alert(err.message || "해당 품목 코드 정보를 찾을 수 없습니다.");
            updateRow(index, {
                productCode: "",
                itemData: null,
                orderQuantity: ""
            });
        }
    };

    // 행 업데이트
    const updateRow = (index, newRow) => {
        const updated = [...rows];
        updated[index] = newRow;
        setRows(updated);
        console.log("🔧 주문서 행 업데이트:", index, newRow);
    };

    // 행 추가
    const addRow = () => {
        setRows([
            ...rows,
            { productCode: "", itemData: null, orderQuantity: "" }
        ]);
    };

    // 행 삭제
    const deleteRow = (index) => {
        if (rows.length === 1) {
            alert("최소한 하나의 품목은 있어야 합니다.");
            return;
        }
        setRows(rows.filter((_, i) => i !== index));
    };

    // 주문서 등록 및 재고 자동 등록
    const handleCreateOrder = async () => {
        console.log("====================================");
        console.log("🧾 [주문서 등록 버튼 클릭]");
        console.log("현재 rows:", rows);
        console.log("====================================");

        // 유효한 주문 품목 필터링
        const validOrders = rows.filter(r => 
            r.itemData && 
            r.orderQuantity && 
            Number(r.orderQuantity) > 0
        );

        if (validOrders.length === 0) {
            alert("유효한 주문 품목 및 수량을 입력하세요.");
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            // 1. 각 품목별로 주문서 등록
            for (const row of validOrders) {
                const orderData = {
                    supplier: "기본 거래처", // 고정값
                    itemName: row.itemData.productName,
                    quantity: Number(row.orderQuantity)
                };

                console.log("📤 주문서 등록 데이터:", orderData);
                await createPurchaseOrder(orderData);

                // 2. 재고에 자동 등록 (입고 처리)
                const stockData = {
                    itemMasterId: row.itemData.id,
                    quantity: Number(row.orderQuantity),
                    warehouseLocation: row.itemData.baseWarehouse || 'WH100'
                };

                console.log("📦 재고 등록 데이터:", stockData);
                await addStock(stockData);
            }

            alert(`주문서가 성공적으로 등록되었습니다. (${validOrders.length}개 품목)\n재고에도 자동으로 등록되었습니다.`);
            
            // 폼 초기화
            setRows([{ productCode: "", itemData: null, orderQuantity: "" }]);
            
            // 주문 목록 새로고침
            loadPurchaseOrders();

        } catch (err) {
            console.error("주문서 등록 오류:", err);
            const errorMessage = err.message || '주문서 등록 중 오류가 발생했습니다.';
            setError(`주문서 등록 실패: ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    };

    // 주문 목록 테이블 컴포넌트
    const OrderTable = ({ orders }) => (
        <div className="table-wrapper">
            <table className="erp-table">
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
                            <td>{statusMap[order.status] || order.status}</td> {/* PENDING -> 입고됨 */}
                            <td>{new Date(order.orderDate).toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );

    return (
        <div className="erp-container">
            <h1 className="erp-header">발주서 관리</h1>
            
            {/* 새 주문서 등록 폼 */}
            <div className="erp-form">
                <h3>새 주문서 등록</h3>

                {/* 주문 품목 테이블 */}
                <div className="table-wrapper">
                    <table className="erp-table">
                        <thead>
                            <tr>
                                <th style={{ width: "15%" }}>품목 코드</th>
                                <th style={{ width: "25%" }}>품목명</th>
                                <th style={{ width: "25%" }}>규격/단위</th>
                                <th style={{ width: "15%" }}>기본 창고</th>
                                <th style={{ width: "15%" }}>주문 수량</th>
                                <th style={{ width: "5%" }}>삭제</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, index) => (
                                <tr key={index}>
                                    <td>
                                        <input
                                            type="text"
                                            value={row.productCode}
                                            onChange={(e) =>
                                                updateRow(index, {
                                                    ...row,
                                                    productCode: e.target.value
                                                })
                                            }
                                            onBlur={() =>
                                                handleProductCodeBlur(index, row.productCode)
                                            }
                                            placeholder="품목 코드 입력"
                                            className="stock-input"
                                            style={{ width: "90%", textAlign: "left" }}
                                        />
                                    </td>

                                    <td className="text-left">{row.itemData?.productName || "-"}</td>

                                    <td className="text-left">
                                        {row.itemData?.spec && row.itemData?.unit
                                            ? `${row.itemData.spec} / ${row.itemData.unit}`
                                            : row.itemData?.spec ||
                                              row.itemData?.unit ||
                                              "-"}
                                    </td>

                                    <td>{row.itemData?.baseWarehouse || "-"}</td>

                                    <td>
                                        <input
                                            type="number"
                                            min="1"
                                            value={row.orderQuantity}
                                            onChange={(e) =>
                                                updateRow(index, {
                                                    ...row,
                                                    orderQuantity: e.target.value
                                                })
                                            }
                                            className="stock-input"
                                            style={{ width: "60%" }}
                                            placeholder="수량"
                                        />
                                    </td>

                                    <td>
                                        <button
                                            onClick={() => deleteRow(index)}
                                            className="stock-button"
                                            style={{
                                                backgroundColor: "#dc3545",
                                                color: "white",
                                                borderColor: "#c82333",
                                                padding: "4px 8px",
                                                fontSize: "12px"
                                            }}
                                        >
                                            삭제
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* 버튼들을 한 줄에 배치 */}
                <div style={{ display: 'flex', gap: '10px', marginTop: '10px', alignItems: 'center' }}>
                    <button
                        onClick={addRow}
                        className="stock-button"
                        style={{
                            backgroundColor: "#28a745",
                            color: "white",
                            borderColor: "#1e7e34",
                            fontWeight: 400
                        }}
                    >
                        + 행 추가
                    </button>

                    <button 
                        onClick={handleCreateOrder} 
                        className="form-submit-button"
                        disabled={isLoading}
                        style={{
                            backgroundColor: "#007bff",
                            color: "white",
                            border: "none",
                            padding: "10px 20px",
                            borderRadius: "4px",
                            cursor: isLoading ? "not-allowed" : "pointer",
                            fontWeight: 400
                        }}
                    >
                        {isLoading ? '처리 중...' : '주문서 등록 (재고 자동 등록)'}
                    </button>
                </div>

                {error && <p className="error-message" style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
            </div>

            <hr className="divider" />

            {/* 발주 목록 */}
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
