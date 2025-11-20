// src/pages/ShipmentPage.jsx

import React, { useState } from "react";
import { getStockByProductCode, processShipment } from "../api/stockApi";

const ShipmentPage = () => {
    const [rows, setRows] = useState([{ productCode: "", data: null, shipQuantity: "" }]);
    const [customerName, setCustomerName] = useState("");

    // 품목 코드 입력 후 blur 이벤트 → API 조회
    const handleProductCodeBlur = async (index, productCode) => {
        if (!productCode) return;

        try {
            const stock = await getStockByProductCode(productCode);
            console.log("🔍 조회된 재고 정보:", stock);

            updateRow(index, {
                ...rows[index],
                data: stock
            });
        } catch (err) {
            alert("해당 품목 코드의 재고가 존재하지 않습니다.");
            updateRow(index, { productCode: "", data: null, shipQuantity: "" });
        }
    };

    // 행 업데이트 유틸
    const updateRow = (index, newRow) => {
        const updated = [...rows];
        updated[index] = newRow;
        setRows(updated);
    };

    // 행 추가
    const addRow = () => {
        setRows([...rows, { productCode: "", data: null, shipQuantity: "" }]);
    };

    // 행 삭제
    const deleteRow = (index) => {
        if (rows.length === 1) return;
        setRows(rows.filter((_, i) => i !== index));
    };

    // 출하 처리
    const handleSubmit = async () => {
        if (!customerName.trim()) {
            alert("고객사 이름을 입력해주세요.");
            return;
        }

        const shipmentItems = rows
            .filter(r => r.data && Number(r.shipQuantity) > 0)
            .map(r => ({
                id: r.data.id,  // stock ID는 API에서 조회된 data.id 사용
                quantity: Number(r.shipQuantity)
            }));

        if (shipmentItems.length === 0) {
            alert("출하할 품목을 입력하세요.");
            return;
        }

        try {
            await processShipment(customerName, shipmentItems);
            alert("출하 완료!");

            // 초기화
            setRows([{ productCode: "", data: null, shipQuantity: "" }]);
            setCustomerName("");
        } catch (error) {
            alert(error.message || "출하 처리 실패");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>📦 재고 출하</h1>

            {/* 고객사 입력 */}
            <div style={{ marginBottom: "20px" }}>
                <label>고객사 이름 :</label>
                <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="거래처를 입력해주세요"
                    style={{ marginLeft: 10, width: "300px", padding: "5px" }}
                />
            </div>

            {/* 테이블 */}
            <table
                border="1"
                width="100%"
                style={{ borderCollapse: "collapse", tableLayout: "fixed" }}
            >
                <thead>
                    <tr style={{ background: "#f4f4f4" }}>
                        <th style={{ width: "15%" }}>품목 코드</th>
                        <th style={{ width: "25%" }}>품목명</th>
                        <th style={{ width: "15%" }}>현재 재고</th>
                        <th style={{ width: "20%" }}>창고 위치</th>
                        <th style={{ width: "15%" }}>출하 수량</th>
                        <th style={{ width: "10%" }}>삭제</th>
                    </tr>
                </thead>

                <tbody>
                    {rows.map((row, index) => (
                        <tr key={index}>
                            {/* 품목 코드 입력 */}
                            <td>
                                <input
                                    type="text"
                                    value={row.productCode}
                                    onChange={(e) =>
                                        updateRow(index, { ...row, productCode: e.target.value })
                                    }
                                    onBlur={() => handleProductCodeBlur(index, row.productCode)}
                                    placeholder="품목 코드 입력"
                                    style={{ width: "90%", padding: "3px" }}
                                />
                            </td>

                            {/* 자동 채움 */}
                            <td style={{ textAlign: "center" }}>{row.data?.productName || "-"}</td>
                            <td style={{ textAlign: "center" }}>{row.data?.quantity ?? "-"}</td>
                            <td style={{ textAlign: "center" }}>{row.data?.warehouseLocation || "-"}</td>

                            {/* 출하 수량 */}
                            <td style={{ textAlign: "center" }}>
                                <input
                                    type="number"
                                    min="1"
                                    value={row.shipQuantity}
                                    onChange={(e) =>
                                        updateRow(index, { ...row, shipQuantity: e.target.value })
                                    }
                                    style={{ width: "60%", padding: "3px" }}
                                />
                            </td>

                            {/* 삭제 버튼 */}
                            <td style={{ textAlign: "center" }}>
                                <button
                                    onClick={() => deleteRow(index)}
                                    style={{
                                        background: "red",
                                        color: "white",
                                        border: "none",
                                        padding: "5px 10px",
                                        cursor: "pointer",
                                    }}
                                >
                                    삭제
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <br />

            {/* 행 추가 버튼 */}
            <button
                onClick={addRow}
                style={{
                    background: "#28a745",
                    color: "white",
                    padding: "8px 16px",
                    border: "none",
                    cursor: "pointer",
                    marginBottom: "20px",
                }}
            >
                + 행 추가
            </button>

            <br />

            {/* 출하 처리 버튼 */}
            <button
                onClick={handleSubmit}
                style={{
                    background: "#007bff",
                    color: "white",
                    padding: "10px 20px",
                    border: "none",
                    cursor: "pointer",
                }}
            >
                출하 처리
            </button>
        </div>
    );
};

export default ShipmentPage;
