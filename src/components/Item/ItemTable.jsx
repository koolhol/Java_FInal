// src/components/ItemTable.jsx

import React from 'react';


// 숫자에 천 단위 구분 기호를 포맷팅하는 함수를 정의합니다.
const formatPrice = (price) => {
    // price가 숫자이거나 숫자로 변환 가능할 때만 포맷팅을 시도합니다.
    const numericPrice = Number(price);
    if (isNaN(numericPrice)) {
        return '-';
    }
    // toLocaleString()을 사용하여 천 단위 콤마 추가 (한국 기준)
    return numericPrice.toLocaleString('ko-KR'); 
};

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
                        <th style={{ width: '15%' }}>브랜드</th>
                        <th style={{ width: '30%' }}>제품명</th>
                        <th style={{ width: '20%' }}>원가</th>
                        <th style={{ width: '20%' }}>정가</th>
                    </tr>
                </thead>
                <tbody>
                    {/* 데이터 로딩 및 결과 없음 메시지의 colSpan을 5로 수정 */}
                    {loading && searchResult.length === 0 && (
                        <tr><td colSpan="5">데이터 로딩 중...</td></tr>
                    )}
                    {!loading && searchResult.length === 0 && (
                        <tr><td colSpan="5">검색 결과가 없습니다.</td></tr>
                    )}
                    {searchResult.map((item) => (
                        <tr key={item.productCode}>
                            <td>{item.productCode}</td> 
                            <td className="text-left">{item.brand || '-'}</td>
                            <td className="text-left">{item.productName}</td>
                            {/* 🚨 원가 추가 및 콤마 포맷팅 */}
                            <td className="text-right">
                                {formatPrice(item.costPrice)}
                            </td>
                            {/* 🚨 정가 추가 및 콤마 포맷팅 */}
                            <td className="text-right">
                                {formatPrice(item.salePrice)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ItemTable;