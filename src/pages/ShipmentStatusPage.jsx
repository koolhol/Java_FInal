// src/pages/ShipmentStatusPage.jsx

import React, { useState, useEffect } from 'react';
import { getShipmentStatusList, cancelShipment, removeShipmentRecord } from '../api/shipmentApi'; 

const ShipmentStatusPage = () => {
    const [shipments, setShipments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 데이터 조회 및 새로고침
    const fetchShipments = async () => {
        setError(null);
        setLoading(true);
        try {
            const data = await getShipmentStatusList();
            setShipments(data);
        } catch (err) {
            console.error("판매 현황 조회 오류:", err);
            setError(err.message || "판매 현황을 불러오는 데 실패했습니다.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchShipments();
    }, []);
    
    // ↩️ [기능 1] 판매 내역 취소 핸들러 (재고 복구 O)
    const handleCancel = async (id) => {
        if (!window.confirm(`판매 기록 ID: ${id}에 대한 판매를 취소하고 재고를 원복시키겠습니까?`)) {
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // 🚨 수정: POST /api/shipments/{id}/cancel 호출
            await cancelShipment(id); 
            alert("판매 취소가 성공적으로 처리되었습니다. 재고가 원복되었습니다.");
            
            await fetchShipments(); 

        } catch (err) {
            console.error("판매 취소 오류:", err);
            setError(err.response?.data?.message || err.message || "판매 취소에 실패했습니다.");
            setLoading(false);
        }
    };

    // 🗑️ [기능 2] 판매 내역 기록 삭제 핸들러 (재고 복구 X)
    const handleRemove = async (id) => {
        if (!window.confirm(`경고: 기록 ID: ${id}를 영구히 삭제합니다. (재고는 복구되지 않습니다.) 계속하시겠습니까?`)) {
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // 🚨 수정: DELETE /api/shipments/{id} 호출
            await removeShipmentRecord(id); 
            alert("판매 기록이 성공적으로 삭제되었습니다. (재고는 변동 없음)");
            
            await fetchShipments(); 

        } catch (err) {
            console.error("판매 기록 삭제 오류:", err);
            setError(err.response?.data?.message || err.message || "판매 기록 삭제에 실패했습니다.");
            setLoading(false);
        }
    };

    // 뷰 렌더링
    if (loading) return <div className="loading-state">판매 현황 로딩 중...</div>;
    
    if (error) return (
        <div className="error-state">
            판매 현황 오류: {error}
            <button 
                onClick={fetchShipments} 
                className="retry-button"
                style={{ marginLeft: '10px', padding: '5px 10px' }}
            >
                재시도
            </button>
        </div>
    );

    // 가격 포맷팅 헬퍼 함수
    const formatPrice = (price) => {
        return price != null ? Number(price).toLocaleString() : '-';
    };

    return (
        <div className="erp-container">
            <h1 className="erp-header">
                판매 현황 목록
            </h1>

            {shipments.length === 0 ? (
                <p className="no-data-message">현재 기록된 판매 내역이 없습니다.</p>
            ) : (
                <div className="table-wrapper">
                    <table className="erp-table">
                        <thead>
                            <tr>
                                <th>제품 코드</th>
                                {/* 🚨 추가: 브랜드 */}
                                <th>브랜드</th>
                                <th>제품명</th>
                                <th>수량</th>
                                <th>고객명</th>
                                {/* 🚨 추가: 정가 */}
                                <th>정가</th> 
                                {/* 🚨 추가: 판매가 */}
                                <th>판매가</th> 
                                <th>판매일시</th>
                                <th>기능</th>
                            </tr>
                        </thead>
                        
                        <tbody>
                            {shipments.map((item) => (
                                <tr key={item.id}>
                                    <td>{item.productCode}</td>
                                    {/* 🚨 데이터 표시: 브랜드 */}
                                    <td>{item.brand || '-'}</td>
                                    <td>{item.productName}</td>
                                    <td className="text-right">{item.shippedQuantity}</td>
                                    <td>{item.customerName}</td>
                                    {/* 🚨 데이터 표시: 정가 */}
                                    <td className="text-right">{formatPrice(item.listPrice)}</td>
                                    {/* 🚨 데이터 표시: 판매가 */}
                                    <td className="text-right" style={{ fontWeight: 'bold' }}>{formatPrice(item.sellingPrice)}</td>
                                    <td>{new Date(item.shipmentDate).toLocaleString()}</td>
                                    <td>
                                        <button
                                            className="cancel-button"
                                            onClick={() => handleCancel(item.id)} 
                                            style={{ 
                                                backgroundColor: '#ffc107', 
                                                color: 'black', 
                                                border: 'none', 
                                                padding: '5px 10px', 
                                                borderRadius: '4px', 
                                                cursor: 'pointer',
                                                marginRight: '8px'
                                            }}
                                        >
                                            취소
                                        </button>
                                        <button
                                            className="delete-button"
                                            onClick={() => handleRemove(item.id)} 
                                            style={{ 
                                                backgroundColor: '#dc3545', 
                                                color: 'white', 
                                                border: 'none', 
                                                padding: '5px 10px', 
                                                borderRadius: '4px', 
                                                cursor: 'pointer'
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
            )}
        </div>
    );
};

export default ShipmentStatusPage;