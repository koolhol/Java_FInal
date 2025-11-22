// src/pages/ShipmentPage.jsx

import React, { useState } from "react";
import { getStockByProductCode, processShipment } from "../api/stockApi";
import { getItemByProductCode } from "../api/itemApi";

const ShipmentPage = () => {
    const [rows, setRows] = useState([
        { productCode: "", stockData: null, itemData: null, shipQuantity: "" }
    ]);
    const [customerName, setCustomerName] = useState("");

    const handleProductCodeBlur = async (index, productCode) => {
        if (!productCode) return;

        try {
            console.log("🔎 [BLUR] 품목코드 입력:", productCode);

            const item = await getItemByProductCode(productCode);
            console.log("📦 Item Master 반환:", item);

            const stockArray = await getStockByProductCode(productCode);
            console.log("📦 Stock 반환:", stockArray);

            const stock = stockArray?.length ? stockArray[0] : null;

            updateRow(index, {
                ...rows[index],
                itemData: item,
                stockData: stock,
            });

            console.log("🔧 행 업데이트:", index, rows[index]);
        } catch (err) {
            alert(err.message || "해당 품목 코드 정보를 찾을 수 없습니다.");
            updateRow(index, {
                productCode: "",
                itemData: null,
                stockData: null,
                shipQuantity: ""
            });
        }
    };

    const updateRow = (index, newRow) => {
        const updated = [...rows];
        updated[index] = newRow;
        setRows(updated);
        console.log("🔧 행 업데이트:", index, newRow);
    };

    const addRow = () => {
        setRows([
            ...rows,
            { productCode: "", stockData: null, itemData: null, shipQuantity: "" }
        ]);
    };

    const deleteRow = (index) => {
        if (rows.length === 1) {
            alert("최소한 하나의 품목은 있어야 합니다.");
            return;
        }
        setRows(rows.filter((_, i) => i !== index));
    };

    const handleSubmit = async () => {
        console.log("====================================");
        console.log("🚚 [판매 처리 버튼 클릭]");
        console.log("현재 rows:", rows);
        console.log("고객사:", customerName);
        console.log("====================================");

        if (!customerName.trim()) {
            alert("고객사 이름을 입력해주세요.");
            return;
        }

        const isQuantityInvalid = rows.some(r => {
            const invalid =
                r.stockData &&
                Number(r.shipQuantity) > r.stockData.quantity;

            console.log(
                `🔍 출하 유효성 검사 | productCode=${r.productCode}, ship=${r.shipQuantity}, stock=${r.stockData?.quantity} → ${invalid}`
            );

            return invalid;
        });

        if (isQuantityInvalid) {
            alert("출하 수량이 현재 재고를 초과할 수 없습니다.");
            return;
        }

        const shipmentItems = rows
            .filter(r => r.stockData && Number(r.shipQuantity) > 0)
            .map(r => ({
                id: r.stockData.id,
                quantity: Number(r.shipQuantity)
            }));

        console.log("📤 백엔드에 보낼 shipmentItems:", shipmentItems);

        if (shipmentItems.length === 0) {
            alert("유효한 출하 품목 및 수량을 입력하세요.");
            return;
        }

        try {
            await processShipment(customerName, shipmentItems);
            alert("출하가 성공적으로 처리되었습니다.");

            setRows([
                {
                    productCode: "",
                    itemData: null,
                    stockData: null,
                    shipQuantity: ""
                }
            ]);
            setCustomerName("");
        } catch (error) {
            console.error("출하 오류:", error);
            alert(error.message || "출하 처리 실패");
        }
    };

    return (
        <div className="erp-container">
            <h1 className="erp-header">제품 판매</h1>

            <div className="erp-form">
                <div className="form-group" style={{ maxWidth: "500px", paddingRight: "20px" }}>
                    <label htmlFor="customerName">고객 이름</label>
                    <input
                        id="customerName"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="고객 이름 입력"
                    />
                </div>

                <hr style={{ margin: "20px 0", border: "none", borderTop: "1px dotted #ccc" }} />

                <div className="table-wrapper">
                    <table className="erp-table">
                        <thead>
                            <tr>
                                <th style={{ width: "15%" }}>품목 코드</th>
                                <th style={{ width: "20%" }}>품목명</th>
                                <th style={{ width: "20%" }}>규격/단위</th>
                                <th style={{ width: "10%" }}>현재 재고</th>
                                <th style={{ width: "15%" }}>창고 위치</th>
                                <th style={{ width: "15%" }}>판매 수량</th>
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

                                    <td>{row.stockData?.quantity ?? "-"}</td>

                                    <td>{row.stockData?.warehouseLocation || "-"}</td>

                                    <td>
                                        <input
                                            type="number"
                                            min="1"
                                            value={row.shipQuantity}
                                            onChange={(e) =>
                                                updateRow(index, {
                                                    ...row,
                                                    shipQuantity: e.target.value
                                                })
                                            }
                                            className="stock-input"
                                            style={{ width: "60%" }}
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
                        onClick={handleSubmit} 
                        className="form-submit-button"
                        style={{
                            backgroundColor: "#007bff",
                            color: "white",
                            border: "none",
                            padding: "10px 20px",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontWeight: 400
                        }}
                    >
                        출하 처리 (판매 등록)
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ShipmentPage;