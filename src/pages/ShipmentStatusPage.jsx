// src/pages/ShipmentStatusPage.jsx

import React, { useState, useEffect } from 'react';
// cancelShipment (재고 복구)와 removeShipmentRecord (단순 삭제) API를 모두 임포트
import { getShipmentStatusList, cancelShipment, removeShipmentRecord } from '../api/shipmentApi'; 

const ShipmentStatusPage = () => {
    const [shipments, setShipments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // ----------------------------------------------------
    // 🚚 데이터 조회 및 새로고침
    // ----------------------------------------------------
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
    
    // ----------------------------------------------------
    // ↩️ [기능 1] 판매 내역 취소 핸들러 (재고 복구 O)
    // ----------------------------------------------------
    const handleCancel = async (id) => {
        if (!window.confirm(`판매 기록 ID: ${id}에 대한 출하를 취소하고 재고를 원복시키겠습니까?`)) {
            return;
        }

        setLoading(true);
        setError(null);

        try {
            await cancelShipment(id); 
            alert("출하 취소가 성공적으로 처리되었습니다. 재고가 원복되었습니다.");
            
            await fetchShipments(); 

        } catch (err) {
            console.error("출하 취소 오류:", err);
            setError(err.response?.data?.message || "출하 취소에 실패했습니다.");
            setLoading(false);
        }
    };

    // ----------------------------------------------------
    // 🗑️ [기능 2] 판매 내역 기록 삭제 핸들러 (재고 복구 X)
    // ----------------------------------------------------
    const handleRemove = async (id) => {
        if (!window.confirm(`경고: 기록 ID: ${id}를 영구히 삭제합니다. (재고는 복구되지 않습니다.) 계속하시겠습니까?`)) {
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // 재고 복구 없이 단순 삭제 API 호출
            await removeShipmentRecord(id); 
            alert("출하 기록이 성공적으로 삭제되었습니다. (재고는 변동 없음)");
            
            await fetchShipments(); 

        } catch (err) {
            console.error("출하 기록 삭제 오류:", err);
            setError(err.response?.data?.message || "출하 기록 삭제에 실패했습니다.");
            setLoading(false);
        }
    };

    // ----------------------------------------------------
    // 뷰 렌더링
    // ----------------------------------------------------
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

    return (
        <div className="erp-container">
            <h1 className="erp-header">
                <span className="icon">📄</span>
                판매 현황 목록
            </h1>

            {shipments.length === 0 ? (
                <p className="no-data-message">현재 기록된 판매 내역이 없습니다.</p>
            ) : (
                <table className="erp-table">
                    {/* ✅ [수정] thead 태그 내부 공백 및 줄 바꿈 제거 */}
                    <thead><tr>
                            <th>ID</th>
                            <th>품목 코드</th>
                            <th>품목명</th>
                            <th>수량</th>
                            <th>판매 고객사</th>
                            <th>판매일시</th>
                            <th>기능</th>
                        </tr></thead>
                    
                    {/* ✅ [수정] tbody 태그 내부 공백 및 줄 바꿈 제거 */}
                    <tbody>{shipments.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.productCode}</td>
                                <td>{item.productName}</td>
                                <td>{item.shippedQuantity}</td>
                                <td>**{item.customerName}**</td>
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
                        ))}</tbody>
                </table>
            )}
        </div>
    );
};

export default ShipmentStatusPage;