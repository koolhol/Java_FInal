// src/pages/ShipmentStatusPage.jsx
// 역할: 판매/출하 현황을 검색어 기반으로 조회하고 취소·삭제 처리

import React, { useState, useEffect } from 'react';
// 기능: 출하(판매) 현황을 검색 키워드로만 조회하고 취소/삭제를 수행
import {
    getShipmentStatusList,
    cancelShipment,
    removeShipmentRecord,
} from '../api/shipmentApi';
import { formatWarehouseName } from '../utils/warehouseUtils';

const ShipmentStatusPage = () => {
    const [shipments, setShipments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchType, setSearchType] = useState('all');
    const [searchKeyword, setSearchKeyword] = useState('');

    const buildSearchParams = () => {
        const params = {};
        const trimmed = searchKeyword.trim();
        // 항상 keyword는 전달해서 서버가 단일 검색 파라미터만 지원해도 동작하도록 함
        if (trimmed) params.keyword = trimmed;
        if (searchType !== 'all' && trimmed) params.searchType = searchType;
        return params;
    };

    const fetchShipments = async () => {
        setError(null);
        setLoading(true);
        try {
            const params = buildSearchParams();
            const data = await getShipmentStatusList(params);
            setShipments(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error('판매 현황 조회 오류:', err);
            setShipments([]);
            setError(err.message || '판매 현황을 불러오는 데 실패했습니다.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchShipments();
    }, []);

    const handleCancel = async (id) => {
        if (!window.confirm(`판매 기록 ID: ${id} 판매를 취소하고 재고를 원복할까요?`)) return;

        setLoading(true);
        setError(null);
        try {
            await cancelShipment(id);
            alert('판매 취소 완료! 재고가 원복되었습니다.');
            await fetchShipments();
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            setLoading(false);
        }
    };

    const handleRemove = async (id) => {
        if (!window.confirm(`경고: 기록 ID ${id}를 삭제할까요? (재고 복구 없음)`)) return;

        setLoading(true);
        setError(null);
        try {
            await removeShipmentRecord(id);
            alert('판매 기록 삭제 완료!');
            await fetchShipments();
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            setLoading(false);
        }
    };

    const formatPrice = (price) => {
        if (price == null || price === '') return '-';
        const num = Number(price);
        if (Number.isFinite(num)) return num.toLocaleString('ko-KR');
        return '-';
    };

    return (
        <div className="erp-container">
            <h1 className="erp-header">판매 현황 목록</h1>

            <div className="search-box">
                <span className="search-title">검색조건</span>
                <select
                    className="fake-select"
                    value={searchType}
                    onChange={(e) => setSearchType(e.target.value)}
                >
                    <option value="all">전체</option>
                    <option value="productCode">제품코드</option>
                    <option value="productName">제품명</option>
                    <option value="customerName">고객명</option>
                    <option value="brand">브랜드</option>
                </select>
                <input
                    type="text"
                    placeholder="검색어 or 제품코드"
                    className="fake-input"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    onKeyPress={(e) => {
                        if (e.key === 'Enter') fetchShipments();
                    }}
                />
                <button className="search-btn" onClick={fetchShipments}>
                    조회
                </button>
            </div>

            <hr className="divider" />

            {loading && <div className="loading-state">로딩 중...</div>}

            {error && (
                <div className="error-state">
                    오류: {error}
                    <button
                        onClick={fetchShipments}
                        className="retry-button"
                        style={{ marginLeft: '10px', padding: '5px 10px' }}
                    >
                        다시 시도
                    </button>
                </div>
            )}

            {!loading && shipments.length === 0 && !error && (
                <p className="no-data-message">검색어를 입력하여 판매 내역을 조회하세요.</p>
            )}

            {shipments.length > 0 && (
                <div className="table-wrapper">
                    <table className="erp-table">
                        <thead>
                            <tr>
                                <th>제품 코드</th>
                                <th>브랜드</th>
                                <th>제품명</th>
                                <th>수량</th>
                                <th>고객명</th>
                                <th>판매 매장</th>
                                <th>정가</th>
                                <th>판매가</th>
                                <th>판매일시</th>
                                <th>기능</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shipments.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.productCode}</td>
                                    <td>{item.brand || '-'}</td>
                                    <td>{item.productName}</td>
                                    <td>{item.shippedQuantity}</td>
                                    <td>{item.customerName}</td>
                                    <td>{formatWarehouseName(item.warehouseLocation)}</td>
                                    <td>{formatPrice(item.listPrice)}</td>
                                    <td style={{ fontWeight: 'bold' }}>
                                        {formatPrice(item.sellingPrice)}
                                    </td>
                                    <td>{new Date(item.shipmentDate).toLocaleString()}</td>
                                    <td>
                                        <button
                                            className="cancel-button"
                                            onClick={() => handleCancel(item.id)}
                                            style={{ marginRight: '8px' }}
                                        >
                                            취소
                                        </button>
                                        <button
                                            className="delete-button"
                                            onClick={() => handleRemove(item.id)}
                                        >
                                            삭제
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ShipmentStatusPage;
