// src/pages/ShipmentPage.jsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { getStockByProductCode, processShipment } from "../api/stockApi"; 
import { getItemByProductCode } from "../api/itemApi"; 
import { formatWarehouseName } from "../utils/warehouseUtils"; 


// 창고 코드 → 지점 명칭 매핑
const ShipmentPage = () => {
    const navigate = useNavigate(); 
    
    const [rows, setRows] = useState([
        { 
            productCode: "", 
            stockData: null, 
            itemData: null, 
            shipQuantity: "",
            listPrice: 0,
            discountPrice: 0,
            sellingPrice: 0,
            stockOptions: [], 
            selectedStockId: null, 
            currentStock: 0, 
        }
    ]);
    const [customerName, setCustomerName] = useState("");

    const calculateSellingPrice = (listPrice, discount) => {
        const lp = Number(listPrice) || 0;
        const d = Number(discount) || 0;
        const selling = lp - d;
        return selling > 0 ? selling : 0;
    };

    const updateRow = (index, newRow) => {
        const updated = [...rows];
        updated[index] = newRow;
        setRows(updated);
        console.log("🔧 행 업데이트:", index, newRow);
    };

    const handleStockChange = (index, stockId) => {
        const row = rows[index];
        const selectedStock = row.stockOptions.find(s => String(s.id) === String(stockId));

        if (!selectedStock) return;
        
        updateRow(index, {
            ...row,
            stockData: selectedStock, 
            selectedStockId: selectedStock.id, 
            currentStock: selectedStock.quantity, 
            shipQuantity: 1,
        });
    };

    const handleProductCodeBlur = async (index, productCode) => {
        if (!productCode) return;

        try {
            console.log("🔎 [BLUR] 품목코드 입력:", productCode);

            const stockArray = await getStockByProductCode(productCode);
            console.log("📦 Stock 반환:", stockArray);
            
            if (stockArray.length === 0) {
                 throw new Error("해당 품목은 현재 재고 현황에 등록된 재고가 없습니다.");
            }

            const item = await getItemByProductCode(productCode);
            console.log("📦 Item Master (From ItemApi) 반환:", item);
            
            if (!item) {
                 throw new Error("재고는 있으나 품목 마스터 정보를 찾을 수 없습니다.");
            }
            
            const initialListPrice = item?.salePrice || 0; 
            const initialSellingPrice = calculateSellingPrice(initialListPrice, 0);

            updateRow(index, {
                ...rows[index],
                itemData: item,
                stockData: null, 
                listPrice: initialListPrice,
                discountPrice: 0,
                sellingPrice: initialSellingPrice,
                stockOptions: stockArray,
                selectedStockId: null, 
                currentStock: 0, 
            });

            console.log("🔧 행 업데이트:", index, rows[index]);
            
        } catch (err) {
            alert(err.message || "해당 품목 코드 정보를 찾을 수 없습니다.");

            updateRow(index, {
                productCode: "",
                itemData: null,
                stockData: null,
                shipQuantity: "",
                listPrice: 0,
                discountPrice: 0,
                sellingPrice: 0,
                stockOptions: [],
                selectedStockId: null,
                currentStock: 0,
            });
        }
    };

    const handlePriceChange = (index, field, value) => {
        const row = rows[index];
        const updatedDiscountPrice = field === 'discountPrice' ? Number(value) : row.discountPrice;
        
        const newSellingPrice = calculateSellingPrice(row.listPrice, updatedDiscountPrice);

        updateRow(index, {
            ...row,
            discountPrice: updatedDiscountPrice,
            sellingPrice: newSellingPrice
        });
    };

    const addRow = () => {
        setRows([
            ...rows,
            { 
                productCode: "", 
                stockData: null, 
                itemData: null, 
                shipQuantity: "",
                listPrice: 0,
                discountPrice: 0,
                sellingPrice: 0,
                stockOptions: [],
                selectedStockId: null,
                currentStock: 0,
            }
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
        console.log("====================================");

        if (!customerName.trim()) {
            alert("고객 이름을 입력해주세요.");
            return;
        }

        const validRows = rows.filter(r => r.selectedStockId && Number(r.shipQuantity) > 0);

        if (validRows.length === 0) {
            alert("유효한 판매 제품, 재고 위치 및 수량을 입력하세요.");
            return;
        }
        
        const isQuantityInvalid = validRows.some(r => Number(r.shipQuantity) > r.currentStock);

        if (isQuantityInvalid) {
            alert("판매 수량이 현재 선택한 재고의 수량을 초과할 수 없습니다.");
            return;
        }
        
        const shipmentItems = validRows.map(r => ({
            stockId: r.selectedStockId, 
            quantity: Number(r.shipQuantity),
            sellingPrice: r.sellingPrice,
        }));

        try {
            const requestData = {
                customerName: customerName,
                items: shipmentItems
            };

            await processShipment(requestData); 
            
            alert("판매가 성공적으로 처리되었습니다. 재고 목록으로 이동합니다.");

            navigate('/stock'); 
            
            setRows([
                {
                    productCode: "",
                    itemData: null,
                    stockData: null,
                    shipQuantity: "",
                    listPrice: 0,
                    discountPrice: 0,
                    sellingPrice: 0,
                    stockOptions: [],
                    selectedStockId: null,
                    currentStock: 0,
                }
            ]);
            setCustomerName("");
            
        } catch (error) {
            console.error("판매 오류:", error);
            alert(error.message || "판매 처리 실패");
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
                                <th style={{ width: "12%" }}>제품 코드</th>
                                <th style={{ width: "15%" }}>제품명</th>
                                <th style={{ width: "10%" }}>브랜드</th> 
                                <th style={{ width: "10%" }}>재고 위치 (ID)</th>
                                <th style={{ width: "8%" }}>유효 재고</th>
                                <th style={{ width: "10%" }}>정가</th> 
                                <th style={{ width: "10%" }}>할인가</th> 
                                <th style={{ width: "10%" }}>판매가</th> 
                                <th style={{ width: "10%" }}>판매 수량</th>
                                <th style={{ width: "3%" }}>삭제</th>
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
                                            placeholder="코드"
                                            className="stock-input"
                                            style={{ width: "90%", textAlign: "left" }}
                                        />
                                    </td>

                                    <td className="text-left">{row.itemData?.productName || "-"}</td>

                                    <td className="text-left">
                                        {row.itemData?.brand || "-"} 
                                    </td>

                                    <td>
                                        <select
                                            value={row.selectedStockId || ""}
                                            onChange={(e) => handleStockChange(index, e.target.value)}
                                            disabled={!row.itemData || row.stockOptions.length === 0}
                                            className="stock-input"
                                            style={{ width: "90%" }}
                                        >
                                            <option value="" disabled>재고 선택</option>
                                            {row.stockOptions.map(stock => (
                                                <option key={stock.id} value={stock.id}>
                                                    {formatWarehouseName(stock.warehouseLocation)} (ID: {stock.id}, {stock.quantity}개)
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                    
                                    <td className="text-right" style={{ fontWeight: 'bold', color: row.currentStock === 0 && row.selectedStockId ? 'red' : 'inherit' }}>
                                        {row.currentStock ?? 0}
                                    </td>
                                    
                                    <td className="text-right">{row.listPrice.toLocaleString() || "-"}</td>

                                    <td>
                                        <input
                                            type="number"
                                            min="0"
                                            value={row.discountPrice}
                                            onChange={(e) =>
                                                handlePriceChange(index, 'discountPrice', e.target.value)
                                            }
                                            className="stock-input"
                                            style={{ width: "80%", textAlign: "right" }}
                                            disabled={!row.selectedStockId}
                                        />
                                    </td>

                                    <td className="text-right" style={{fontWeight: 'bold'}}>
                                        {row.sellingPrice.toLocaleString()}
                                    </td>

                                    <td>
                                        <input
                                            type="number"
                                            min="1"
                                            disabled={!row.selectedStockId || row.currentStock === 0} 
                                            value={row.shipQuantity}
                                            onChange={(e) =>
                                                updateRow(index, {
                                                    ...row,
                                                    shipQuantity: e.target.value
                                                })
                                            }
                                            className="stock-input"
                                            style={{ width: "80%", textAlign: "right" }}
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

                {/* 🔧 수정된 버튼 영역 */}
                <div 
                    style={{ 
                        display: 'flex', 
                        gap: '6px',     // 버튼 간격 좁힘
                        marginTop: '10px',
                        alignItems: 'center' 
                    }}
                >
                    <button
                        onClick={addRow}
                        className="stock-button"
                        style={{
                            backgroundColor: "#28a745",
                            color: "white",
                            borderColor: "#1e7e34",
                            fontWeight: 400,
                            padding: "6px 12px", // 동일 크기
                            height: "34px",
                            fontSize: "14px"
                        }}
                    >
                        + 행 추가
                    </button>

                    <button 
                        onClick={handleSubmit} 
                        className="stock-button"
                        style={{
                            backgroundColor: "#007bff",
                            color: "white",
                            borderColor: "#0069d9",
                            fontWeight: 400,
                            padding: "6px 12px", // 동일 크기
                            height: "34px",
                            fontSize: "14px",
                        }}
                    >
                        판매 처리
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ShipmentPage;
