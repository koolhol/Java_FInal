// src/components/ItemTable.jsx

import React from 'react';

const ItemTable = ({
    searchResult,
    loading,
    error,
}) => {

    return (
        <div className="table-wrapper">
            {error && <div className="error-state">{error}</div>}
            
            <table className="erp-table">
                <thead>
                    <tr>
                        <th style={{ width: '15%' }}>제품 코드</th>
                        <th style={{ width: '25%' }}>제품명</th>
                        <th style={{ width: '20%' }}>브랜드</th>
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
                            <td className="text-left">{item.brand || '-'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ItemTable;