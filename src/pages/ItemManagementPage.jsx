// src/pages/ItemManagementPage.jsx
// 역할: 상품 코드/이름으로 검색·등록·수정·삭제를 수행하는 품목 관리 화면

import React, { useState, useEffect, useCallback } from 'react';
import { getItemList } from '../api/itemApi'; 
import ContentToolbar from '../components/ContentToolbar';
import ItemForm from '../components/Item/ItemForm';
import ItemTable from '../components/Item/ItemTable';
import ItemBulkEditForm from '../components/Item/ItemBulkEditForm';
import ItemBulkDeleteForm from '../components/Item/ItemBulkDeleteForm';

const ItemManagementPage = () => {
    const [items, setItems] = useState([]); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // 검색 관련 상태
    const [searchType, setSearchType] = useState('all');
    const [searchKeyword, setSearchKeyword] = useState(''); 
    const [searchResult, setSearchResult] = useState([]);

    // 모달 상태들
    const [isFormVisible, setIsFormVisible] = useState(false); 
    const [itemToEdit, setItemToEdit] = useState(null); 
    const [isBulkEditVisible, setIsBulkEditVisible] = useState(false);
    const [isBulkDeleteVisible, setIsBulkDeleteVisible] = useState(false);

    // 품목 리스트 로드
    const fetchItems = useCallback(async (searchParams = {}) => {
        setLoading(true);
        setError(null);
        try {
            const data = await getItemList(searchParams); 
            setItems(data); 
            setSearchResult(data); 
        } catch (err) {
            console.error(err);
            setError(err.message || "품목 데이터를 불러오는 데 실패했습니다.");
        } finally {
            setLoading(false);
        }
    }, []); 

    useEffect(() => {
        fetchItems(); 
    }, [fetchItems]);
    
    // 검색 핸들러 (재고현황과 동일한 로직)
    const handleSearch = () => {
        const params = {};
        if (searchType !== 'all') {
            // 품목 관리에서는 productCode, productName만 지원
            if (searchType === 'productCode' || searchType === 'productName') {
                params.keyword = searchKeyword; // itemApi에서는 keyword로 통합 검색
            }
        } else if (searchKeyword.trim() !== '') {
            params.keyword = searchKeyword;
        }
        fetchItems(params);
    };
    
    // 툴바 핸들러들
    const handleAdd = () => {
        setItemToEdit(null);
        setIsFormVisible(true); 
    };

    const handleEdit = () => {
        setIsBulkEditVisible(true);
    };

    const handleDelete = () => {
        setIsBulkDeleteVisible(true);
    };

    // 개별 행 수정 핸들러 (테이블에서 호출)
    const handleRowEdit = (item) => {
        setItemToEdit(item);
        setIsFormVisible(true);
    };

    // 모달 닫기 핸들러들
    const handleFormClose = () => {
        setIsFormVisible(false); 
        setItemToEdit(null);
        // 현재 검색 조건으로 다시 조회
        const params = {};
        if (searchType !== 'all' && searchKeyword.trim() !== '') {
            params.keyword = searchKeyword;
        } else if (searchKeyword.trim() !== '') {
            params.keyword = searchKeyword;
        }
        fetchItems(params); 
    };

    const handleBulkEditClose = () => {
        setIsBulkEditVisible(false);
        // 현재 검색 조건으로 다시 조회
        const params = {};
        if (searchType !== 'all' && searchKeyword.trim() !== '') {
            params.keyword = searchKeyword;
        } else if (searchKeyword.trim() !== '') {
            params.keyword = searchKeyword;
        }
        fetchItems(params);
    };

    const handleBulkDeleteClose = () => {
        setIsBulkDeleteVisible(false);
        // 현재 검색 조건으로 다시 조회
        const params = {};
        if (searchType !== 'all' && searchKeyword.trim() !== '') {
            params.keyword = searchKeyword;
        } else if (searchKeyword.trim() !== '') {
            params.keyword = searchKeyword;
        }
        fetchItems(params);
    };

    if (loading && items.length === 0) return <div className="loading-state">품목 마스터 로딩 중..</div>;
    if (error) return <div className="error-state">{error}</div>;

    return (
        <div className="erp-container">
            <h1 className="erp-header">제품 코드 관리</h1>
            
            <ContentToolbar
                onAdd={handleAdd} 
                onEdit={handleEdit} 
                onDelete={handleDelete} 
            />

            {/* 검색 UI - 재고현황과 동일한 스타일 */}
            <div className="search-box">
                <span className="search-title">검색조건</span>
                <select 
                    className="fake-select" 
                    value={searchType} 
                    onChange={(e) => setSearchType(e.target.value)}
                >
                    <option value="all">전체</option>
                    <option value="productCode">제품 코드</option>
                    <option value="productName">제품명</option>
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
            
            {/* 데이터 표시 테이블 컴포넌트 */}
            <ItemTable
                searchResult={searchResult}
                loading={loading}
                error={error}
                onEditClick={handleRowEdit} // 개별 수정 기능 추가
            />

            {/* 모달들 */}
            {isFormVisible && (
                <ItemForm 
                    itemToEdit={itemToEdit} 
                    onSubmitSuccess={handleFormClose} 
                    onClose={handleFormClose} 
                />
            )}

            {isBulkEditVisible && (
                <ItemBulkEditForm 
                    items={searchResult} 
                    onClose={handleBulkEditClose} 
                />
            )}

            {isBulkDeleteVisible && (
                <ItemBulkDeleteForm 
                    items={searchResult} 
                    onClose={handleBulkDeleteClose} 
                />
            )}
            
            {loading && searchResult.length > 0 && <div className="loading-overlay">처리 중...</div>}
        </div>
    );
};

export default ItemManagementPage;
