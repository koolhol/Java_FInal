// src/components/ItemTable.jsx

import React from 'react';

// ----------------------------------------------------
// 품목 리스트 테이블 컴포넌트 (ItemTable)
// ----------------------------------------------------

const ItemTable = ({
    searchResult,
    loading,
    error,
    selectedProductCodes,
    setSelectedProductCodes,
    handleRowEdit
}) => {
    
    // ----------------------- 다중 선택 핸들러 (체크박스)
    const handleCheckboxChange = (productCode) => {
        setSelectedProductCodes(prev => {
            if (prev.includes(productCode)) {
                // 이미 선택된 경우 제거
                return prev.filter(code => code !== productCode);
            } else {
                // 선택되지 않은 경우 추가
                return [...prev, productCode];
            }
        });
    };
    
    // 전체 선택/해제 핸들러
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            // 현재 검색 결과의 모든 품목 코드를 선택
            const allCodes = searchResult.map(item => item.productCode);
            setSelectedProductCodes(allCodes);
        } else {
            // 모두 해제
            setSelectedProductCodes([]);
        }
    };
    
    // 현재 검색된 모든 항목이 선택되었는지 확인
    const isAllSelected = searchResult.length > 0 && selectedProductCodes.length === searchResult.length;

    return (
        <div className="table-wrapper">
            {error && <div className="error-state">{error}</div>}
            
            <table className="erp-table">
                <thead>
                    <tr>
                        <th style={{ width: '5%' }}>
                            <input 
                                type="checkbox" 
                                checked={isAllSelected}
                                onChange={handleSelectAll}
                                disabled={searchResult.length === 0}
                            />
                        </th>
                        <th style={{ width: '15%' }}>품목 코드</th>
                        <th style={{ width: '5%' }}>ID</th>
                        <th style={{ width: '25%' }}>품목명</th>
                        <th style={{ width: '20%' }}>규격/모델</th>
                        <th style={{ width: '10%' }}>단위</th>
                        <th style={{ width: '15%' }}>기본 출고 창고</th>
                        <th style={{ width: '5%' }}>수정</th>
                    </tr>
                </thead>
                <tbody>
                    {loading && searchResult.length === 0 && (
                        <tr><td colSpan="8">데이터 로딩 중...</td></tr>
                    )}
                    {!loading && searchResult.length === 0 && (
                        <tr><td colSpan="8">검색 결과가 없습니다.</td></tr>
                    )}
                    {searchResult.map((item) => {
                        const isSelected = selectedProductCodes.includes(item.productCode);
                        return (
                            <tr key={item.productCode} className={isSelected ? 'selected' : ''}>
                                <td>
                                    <input 
                                        type="checkbox" 
                                        checked={isSelected} 
                                        onChange={() => handleCheckboxChange(item.productCode)}
                                        onClick={(e) => e.stopPropagation()} // 행 클릭 이벤트 방지
                                    />
                                </td>
                                <td>{item.productCode}</td> 
                                <td>{item.id}</td> 
                                <td className="text-left">{item.productName}</td>
                                <td className="text-left">{item.spec || '-'}</td>
                                <td>{item.unit}</td>
                                <td>{item.baseWarehouse}</td>
                                {/* 개별 수정 버튼 */}
                                <td>
                                    <button 
                                        className="edit-row-btn" 
                                        onClick={(e) => {
                                            e.stopPropagation(); // 다른 이벤트 방지
                                            handleRowEdit(item); // ItemManagementPage에서 전달받은 수정 함수 호출
                                        }}
                                        style={{ padding: '4px 8px', fontSize: '12px', cursor: 'pointer' }}
                                    >
                                        수정
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default ItemTable;