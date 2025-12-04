// src/pages/StockManagementPage.jsx
// 역할: 재고 검색, 등록/수정/삭제, 출하 취소를 통합 관리하는 화면

import React, { useState, useEffect, useCallback } from 'react';
import StockListTable from '../components/Stock/StockListTable.jsx';
import ContentToolbar from '../components/ContentToolbar';
import StockForm from '../components/Stock/StockForm.jsx';
import StockBulkEditForm from '../components/Stock/StockBulkEditForm.jsx';
import StockBulkDeleteForm from '../components/Stock/StockBulkDeleteForm.jsx';
import { getStockList, addStock, deleteStock, cancelShipment } from '../api/stockApi';


const StockManagementPage = () => {
    const [stocks, setStocks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchType, setSearchType] = useState('all');
    const [searchKeyword, setSearchKeyword] = useState('');

    const [isFormVisible, setIsFormVisible] = useState(false);
    const [stockToEdit, setStockToEdit] = useState(null);
    const [isBulkEditVisible, setIsBulkEditVisible] = useState(false);
    const [isBulkDeleteVisible, setIsBulkDeleteVisible] = useState(false);

    const fetchStocks = useCallback(async (searchParams = {}) => {
        setLoading(true);
        setError(null);
        try {
            const data = await getStockList(searchParams);
            setStocks(data);
        } catch (err) {
            console.error(err);
            setError("데이터를 불러오는 데 실패했습니다.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchStocks();
    }, [fetchStocks]);

    const handleSearch = () => {
        const params = {};
        if (searchType !== 'all') params[searchType] = searchKeyword;
        else if (searchKeyword.trim() !== '') params.keyword = searchKeyword;
        fetchStocks(params);
    };

    const handleAddStock = () => {
        setStockToEdit(null);
        setIsFormVisible(true);
    };

    const handleEditStock = () => { setIsBulkEditVisible(true); };
    const handleDeleteStock = () => { setIsBulkDeleteVisible(true); };
    const handleRowEdit = (stock) => { setStockToEdit(stock); setIsFormVisible(true); };

    const handleFormClose = () => { setIsFormVisible(false); setStockToEdit(null); fetchStocks(); };
    const handleBulkEditClose = () => { setIsBulkEditVisible(false); fetchStocks(); };
    const handleBulkDeleteClose = () => { setIsBulkDeleteVisible(false); fetchStocks(); };

    // ----------------------- 출하 취소 버튼 핸들러 (수량 즉시 반영)
    const handleCancelShipment = async (shipmentId) => {
        if (!window.confirm("출하를 취소하면 재고가 복구됩니다. 진행하시겠습니까?")) return;

        setLoading(true);
        try {
            // cancelShipment에서 복구된 재고 데이터를 반환한다고 가정
            // { id, quantity, productCode, productName, ... }
            const restoredStock = await cancelShipment(shipmentId);

            // 상태에서 해당 재고 수량 바로 업데이트
            setStocks(prevStocks =>
                prevStocks.map(stock =>
                    stock.id === restoredStock.id
                        ? { ...stock, quantity: restoredStock.quantity }
                        : stock
                )
            );

            alert("출하가 취소되고 재고가 복구되었습니다.");
        } catch (err) {
            console.error(err);
            alert(err.message || "출하 취소 중 오류가 발생했습니다.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="loading-state">로딩 중...</div>;
    if (error) return <div className="error-state">{error}</div>;

    return (
        <div className="erp-container">
            <h1 className="erp-header">제품 재고 현황</h1>

            <ContentToolbar
                onAdd={handleAddStock}
                onEdit={handleEditStock}
                onDelete={handleDeleteStock}
            />

            <div className="search-box">
                <span className="search-title">검색조건</span>
                <select className="fake-select" value={searchType} onChange={(e) => setSearchType(e.target.value)}>
                    <option value="all">전체</option>
                    <option value="productCode">제품명 코드</option>
                    <option value="productName">제품명</option>
                    <option value="warehouseLocation">창고 위치</option>
                </select>
                <input
                    type="text"
                    placeholder="검색어 or 제품코드"
                    className="fake-input"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    onKeyPress={(e) => { if (e.key === 'Enter') handleSearch(); }}
                />
                <button className="search-btn" onClick={handleSearch}>조회</button>
            </div>

            <hr className="divider" />

            <StockListTable
                stocks={stocks}
                onEditClick={handleRowEdit}
                onCancelShipment={handleCancelShipment} // 취소 버튼 전달
            />

            {isFormVisible && <StockForm stockToEdit={stockToEdit} onSubmitSuccess={handleFormClose} onClose={handleFormClose} />}
            {isBulkEditVisible && <StockBulkEditForm stocks={stocks} onClose={handleBulkEditClose} />}
            {isBulkDeleteVisible && <StockBulkDeleteForm stocks={stocks} onClose={handleBulkDeleteClose} />}
        </div>
    );
};

export default StockManagementPage;
