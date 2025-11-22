// src/components/ItemTable.jsx

import React from 'react';

const ItemTable = ({
    searchResult,
    loading,
    error,
    onEditClick // 개별 수정 핸들러 추가
}) => {

    return (
        <div className="table-wrapper">
            {error && <div className="error-state">{error}</div>}
            
            <table className="erp-table">
                <thead>
                    <tr>
                        <th style={{ width: '15%' }}>품목 코드</th>
                        <th style={{ width: '25%' }}>품목명</th>
                        <th style={{ width: '20%' }}>규격/모델</th>
                        <th style={{ width: '10%' }}>단위</th>
                        <th style={{ width: '15%' }}>기본 출고 창고</th>
                        <th style={{ width: '10%' }}>수정</th>
                    </tr>
                </thead>
                <tbody>
                    {loading && searchResult.length === 0 && (
                        <tr><td colSpan="7">데이터 로딩 중...</td></tr>
                    )}
                    {!loading && searchResult.length === 0 && (
                        <tr><td colSpan="7">검색 결과가 없습니다.</td></tr>
                    )}
                    {searchResult.map((item) => (
                        <tr key={item.productCode}>
                            <td>{item.productCode}</td> 
                            <td className="text-left">{item.productName}</td>
                            <td className="text-left">{item.spec || '-'}</td>
                            <td>{item.unit}</td>
                            <td>{item.baseWarehouse}</td>
                            <td>
                                <button 
                                    className="edit-row-btn" 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onEditClick(item);
                                    }}
                                >
                                    수정
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ItemTable;