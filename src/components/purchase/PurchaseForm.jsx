// src/components/purchase/PurchaseForm.jsx

import React, { useState } from 'react';
import { getItemByProductCode } from '../../api/itemApi';

// 💰 가격 포맷팅 헬퍼 함수
const formatPrice = (price) => {
    // 🚨 null, undefined, 0, 빈 문자열 등을 모두 처리하여 '0' 또는 포맷된 문자열 반환
    const numPrice = Number(price);
    if (!Number.isFinite(numPrice) || numPrice === 0) return '0';
    return numPrice.toLocaleString('ko-KR');
};

function PurchaseForm({ onCreateOrder }) {
    // 각 행(row)마다 warehouse 필드 추가
    const [rows, setRows] = useState([
        { productCode: "", itemData: null, orderQuantity: "", warehouse: "" }
    ]);

    const updateRow = (index, newRow) => {
        const updated = [...rows];
        updated[index] = newRow;
        setRows(updated);
    };

    const addRow = () => {
        setRows([...rows, { productCode: "", itemData: null, orderQuantity: "", warehouse: "" }]);
    };

    const deleteRow = (index) => {
        if (rows.length === 1) {
            alert("최소 1개의 품목은 필요합니다.");
            return;
        }
        setRows(rows.filter((_, i) => i !== index));
    };

    const handleProductCodeBlur = async (index, productCode) => {
        if (!productCode) return;

        try {
            const item = await getItemByProductCode(productCode);
            // API 응답에서 itemData를 성공적으로 가져옴
            updateRow(index, { ...rows[index], itemData: item });
        } catch (err) {
            alert("제품 코드를 찾을 수 없습니다.");
            // 실패 시 해당 행을 초기화하여 잘못된 데이터가 넘어가지 않도록 방지
            updateRow(index, { productCode: "", itemData: null, orderQuantity: "", warehouse: "" });
        }
    };

    const handleSubmit = () => {
        // 유효한 주문만 필터링
        const validOrders = rows
            .filter(r => 
                // 🚨 핵심 수정: itemData가 존재하고, itemData.id(itemMasterId)가 유효하며, 
                // 수량이 0보다 큰 경우에만 허용
                r.itemData && 
                r.itemData.id && 
                Number(r.orderQuantity) > 0
            )
            .map(r => ({
                ...r,
                // warehouse 선택값 우선, 없으면 baseWarehouse, 없으면 WH100
                warehouseLocation: r.warehouse || r.itemData?.baseWarehouse || 'WH100'
            }));

        if (validOrders.length === 0) {
            alert("유효한 제품 코드, 수량, 그리고 품목 마스터 데이터(ID 포함)가 모두 확인되어야 합니다.");
            return;
        }

        // 상위 컴포넌트로 validOrders 전달
        onCreateOrder(validOrders);

        // 폼 초기화
        setRows([{ productCode: "", itemData: null, orderQuantity: "", warehouse: "" }]);
    };

    return (
        <div className="erp-form">
            <h3>발주 등록</h3>

            <table className="erp-table">
                <thead>
                    <tr>
                        <th>제품 코드</th>
                        <th>브랜드</th>
                        <th>제품명</th>
                        <th>원가</th>
                        <th>정가</th>
                        <th>규격/단위</th>
                        <th>창고</th>
                        <th>수량</th>
                        <th>삭제</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, idx) => (
                        <tr key={idx}>
                            <td>
                                <input
                                    type="text"
                                    value={row.productCode}
                                    onChange={(e) =>
                                        updateRow(idx, { ...row, productCode: e.target.value })
                                    }
                                    onBlur={() =>
                                        handleProductCodeBlur(idx, row.productCode)
                                    }
                                />
                            </td>
                            <td>{row.itemData?.brand || "-"}</td>
                            <td>{row.itemData?.productName || "-"}</td>
                            
                            <td className="text-right">
                                {formatPrice(row.itemData?.costPrice)}
                            </td>
                            <td className="text-right">
                                {formatPrice(row.itemData?.salePrice)}
                            </td>
                            
                            <td>
                                {row.itemData
                                    ? `${row.itemData.spec || ""} / ${row.itemData.unit || ""}`
                                    : "-"}
                            </td>
                            <td>
                                <select
                                    value={row.warehouse || row.itemData?.baseWarehouse || ""}
                                    onChange={(e) => {
                                        const updatedRows = [...rows];
                                        updatedRows[idx] = { ...row, warehouse: e.target.value };
                                        setRows(updatedRows);
                                    }}
                                    className="stock-input"
                                >
                                    <option value="">창고 선택</option>
                                    <option value="A">창고 A</option>
                                    <option value="B">창고 B</option>
                                    <option value="C">창고 C</option>
                                </select>
                            </td>
                            <td>
                                <input
                                    type="number"
                                    value={row.orderQuantity}
                                    min={1}
                                    onChange={(e) =>
                                        updateRow(idx, { ...row, orderQuantity: e.target.value })
                                    }
                                />
                            </td>
                            <td>
                                <button onClick={() => deleteRow(idx)}>삭제</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div style={{ marginTop: 10 }}>
                <button onClick={addRow}>+ 행 추가</button>
                <button onClick={handleSubmit}>발주 등록</button>
            </div>
        </div>
    );
}

export default PurchaseForm;