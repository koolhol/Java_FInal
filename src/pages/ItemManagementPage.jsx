// src/pages/ItemManagementPage.jsx

import React, { useState, useEffect, useCallback } from 'react';
// itemApi의 모든 함수 임포트
import { 
    getItemList, 
    deleteItem, 
} from '../api/itemApi'; 
import ContentToolbar from '../components/ContentToolbar';
import ItemForm from '../components/ItemForm'; // 분리된 ItemForm 임포트
import ItemTable from '../components/ItemTable'; // 분리된 ItemTable 임포트

// ----------------------------------------------------
// 메인 품목 관리 페이지 컴포넌트 (ItemManagementPage)
// ----------------------------------------------------

const ItemManagementPage = () => {
    const [items, setItems] = useState([]); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    
    // 선택된 품목 코드들의 배열 (일괄 삭제용)
    const [selectedProductCodes, setSelectedProductCodes] = useState([]); 
    
    const [isFormVisible, setIsFormVisible] = useState(false); 
    const [itemToEdit, setItemToEdit] = useState(null); 
    
    const [searchKeyword, setSearchKeyword] = useState(''); 
    const [searchResult, setSearchResult] = useState([]); // 검색 결과를 표시하기 위한 상태

    // ----------------------- 품목 리스트 로드 (useCallback으로 최적화)
    const fetchItems = useCallback(async (keyword = '') => {
        setLoading(true);
        setError(null);
        try {
            // getItemList는 keyword에 따라 필터링된 데이터를 가져온다고 가정
            const data = await getItemList({ keyword }); 
            
            setItems(data); 
            setSearchResult(data); 
            setSelectedProductCodes([]); // 목록 새로고침 시 선택 상태 초기화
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
    
    // ----------------------- 툴바 및 모달 핸들러 
    
    // 품목 등록 모달 열기
    const handleAdd = () => {
        setItemToEdit(null); // 등록 모드
        setIsFormVisible(true); 
    };

    // 테이블 행의 수정 버튼 클릭 시 호출될 함수 (개별 수정 로직)
    const handleRowEdit = (item) => {
        setItemToEdit(item); // 해당 품목 데이터 설정
        setIsFormVisible(true); // ItemForm 모달 표시
    };
    
    // 폼 제출 성공 또는 취소 시 모달 닫기
    const handleFormClose = () => {
        setIsFormVisible(false); 
        setItemToEdit(null);
        // 등록/수정 후 목록 새로고침
        fetchItems(searchKeyword); 
    };

    // 툴바의 수정 버튼 기능: 개별 수정이 테이블에 있으므로 알림으로 대체
    const handleEdit = () => {
        alert("개별 수정은 테이블의 '수정' 버튼을 이용해 주십시오.");
    };

    // 일괄 삭제 로직
    const handleDelete = async () => {
        if (selectedProductCodes.length === 0) {
            alert("삭제할 품목을 목록에서 하나 이상 선택해주세요.");
            return;
        }

        const codesToDelete = selectedProductCodes.join(', ');

        if (window.confirm(`선택된 품목 (${selectedProductCodes.length}개: ${codesToDelete})을 정말로 삭제하시겠습니까?`)) {
            setLoading(true);
            try {
                // 선택된 모든 품목에 대해 삭제 API를 순차적으로 호출
                for (const productCode of selectedProductCodes) {
                    await deleteItem(productCode); 
                }
                
                alert(`선택된 품목 ${selectedProductCodes.length}개가 삭제되었습니다.`);
                setSelectedProductCodes([]); // 삭제 후 선택 초기화
                fetchItems(searchKeyword); // 목록 새로고침
            } catch (err) {
                console.error("일괄 삭제 오류:", err);
                alert(err.message || "삭제에 실패했습니다.");
            } finally {
                setLoading(false);
            }
        }
    };
    
    // ----------------------- 검색 핸들러
    const handleSearch = () => {
        fetchItems(searchKeyword);
    };

    // ----------------------- 렌더링 시작
    if (loading && items.length === 0) return <div className="loading-state">품목 마스터 로딩 중...</div>;
    // if (error && !isFormVisible) return <div className="error-state">{error}</div>; // ItemTable에서 에러 표시

    return (
        <div className="erp-container">
            <h1 className="erp-header">품목 코드 관리</h1>
            
            {/* 툴바 */}
            <ContentToolbar
                onAdd={handleAdd} 
                onEdit={handleEdit} 
                onDelete={handleDelete} 
                showAdd={true}
                showEdit={true}
                showDelete={true}
            />

            {/* 검색 UI */}
            <div className="search-box">
                <span className="search-title">검색</span>
                <input 
                    type="text" 
                    placeholder="품목 코드 또는 품목명 입력 후 조회" 
                    className="fake-input" 
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    onKeyPress={(e) => { if (e.key === 'Enter') handleSearch(); }}
                />
                <button className="search-btn" onClick={handleSearch} disabled={loading}>조회</button>
            </div>

            <hr className="divider" />
            
            {/* 데이터 표시 테이블 컴포넌트 */}
            <ItemTable
                searchResult={searchResult}
                loading={loading}
                error={error}
                selectedProductCodes={selectedProductCodes}
                setSelectedProductCodes={setSelectedProductCodes}
                handleRowEdit={handleRowEdit}
            />

            {/* 모달 렌더링 */}
            {isFormVisible && (
                <ItemForm 
                    itemToEdit={itemToEdit} 
                    onSubmitSuccess={handleFormClose} 
                    onClose={handleFormClose} 
                />
            )}
            
            {loading && searchResult.length > 0 && <div className="loading-overlay">처리 중...</div>}
        </div>
    );
};

export default ItemManagementPage;