// src/pages/StockManagementPage.jsx (최종 업데이트 텍스트 제거)

import React, { useState, useEffect, useCallback } from 'react';
import StockListTable from '../components/StockListTable';
import ContentToolbar from '../components/ContentToolbar';
import StockForm from '../components/StockForm'; 
import StockBulkEditForm from '../components/StockBulkEditForm'; 
import StockBulkDeleteForm from '../components/StockBulkDeleteForm'; 
import { getStockList, updateStockQuantity, addStock, deleteStock } from '../api/stockApi';

const StockManagementPage = () => {
    const [stocks, setStocks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedStockId, setSelectedStockId] = useState(null); 
    
    // 검색 관련 상태
    const [searchType, setSearchType] = useState('all'); 
    const [searchKeyword, setSearchKeyword] = useState(''); 
    
    // 모달 관련 상태
    const [isFormVisible, setIsFormVisible] = useState(false); 
    const [stockToEdit, setStockToEdit] = useState(null); 
    const [isBulkEditVisible, setIsBulkEditVisible] = useState(false); 
    const [isBulkDeleteVisible, setIsBulkDeleteVisible] = useState(false); 

    // ----------------------- DB에서 재고 리스트 로드 (검색 조건 적용 가능)
    const fetchStocks = useCallback(async (searchParams = {}) => {
        setLoading(true);
        setError(null);
        try {
            // NOTE: StockListTable에서 포맷팅을 직접 처리하므로, 데이터를 그대로 저장합니다.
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

    // ----------------------- 검색 버튼 핸들러
    const handleSearch = () => {
        const params = {};
        if (searchType !== 'all') {
            params[searchType] = searchKeyword;
        } else if (searchKeyword.trim() !== '') {
            params.keyword = searchKeyword; 
        }

        fetchStocks(params);
    };


    // ----------------------- (기존 모달/핸들러 로직 유지)
    const handleUpdateStock = useCallback(async (id, newQuantity) => {
         // ... (로직 유지)
    }, []);

    const handleAddStock = () => {
        setStockToEdit(null); 
        setIsFormVisible(true); 
    };

    const handleDeleteStock = () => {
        setIsBulkDeleteVisible(true);
        setSelectedStockId(null); 
    };

    const handleEditStock = () => {
        setIsBulkEditVisible(true); 
        setSelectedStockId(null); 
    };

    const handleFormClose = () => {
        setIsFormVisible(false); 
        setStockToEdit(null);
        setSelectedStockId(null);
        fetchStocks(); 
    };
    
    const handleBulkEditClose = () => {
        setIsBulkEditVisible(false);
        fetchStocks(); 
    };
    
    const handleBulkDeleteClose = () => {
        setIsBulkDeleteVisible(false);
        fetchStocks(); 
    };
    // -----------------------

    if (loading) return <div className="loading-state">로딩 중...</div>;
    if (error) return <div className="error-state">{error}</div>;

    return (
        <div className="erp-container">
            <h1 className="erp-header">재고 현황</h1>
            
            {/* 🚨 [제거] 여기에 있던 '최종 업데이트' 텍스트를 삭제했습니다. */}

            {/* 툴바 */}
            <ContentToolbar
                onAdd={handleAddStock} 
                onEdit={handleEditStock} 
                onDelete={handleDeleteStock} 
            />

            {/* 검색 UI */}
            <div className="search-box">
                <span className="search-title">검색조건</span>
                <select 
                    className="fake-select"
                    value={searchType}
                    onChange={(e) => setSearchType(e.target.value)}
                >
                    <option value="all">전체</option>
                    <option value="productCode">품목 코드</option> 
                    <option value="productName">품목명</option>
                    <option value="warehouseLocation">창고 위치</option>
                </select>
                <input 
                    type="text" 
                    placeholder="검색어 or 품목코드" 
                    className="fake-input" 
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    onKeyPress={(e) => { if (e.key === 'Enter') handleSearch(); }}
                />
                <button className="search-btn" onClick={handleSearch}>조회</button>
            </div>

            <hr className="divider" />

            {/* 재고 테이블 */}
            <StockListTable
                stocks={stocks}
                selectedStockId={selectedStockId}
                setSelectedStockId={setSelectedStockId} 
            />
            
            {/* 모달 렌더링 (유지) */}
            {isFormVisible && (
                <StockForm stockToEdit={stockToEdit} onSubmitSuccess={handleFormClose} onClose={handleFormClose} />
            )}
            {isBulkEditVisible && (
                <StockBulkEditForm stocks={stocks} onClose={handleBulkEditClose} />
            )}
            {isBulkDeleteVisible && (
                <StockBulkDeleteForm stocks={stocks} onClose={handleBulkDeleteClose} />
            )}
        </div>
    );
};

export default StockManagementPage;