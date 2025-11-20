// src/pages/ShipmentStatusPage.jsx (새로 생성)

import React, { useState, useEffect } from 'react';
import { getShipmentStatusList } from '../api/shipmentApi'; // 새로 만든 API 함수 임포트

const ShipmentStatusPage = () => {
    const [shipments, setShipments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchShipments = async () => {
            setError(null);
            setLoading(true);
            try {
                const data = await getShipmentStatusList();
                setShipments(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchShipments();
    }, []);

    if (loading) return <div className="loading-state">출하 현황 로딩 중...</div>;
    if (error) return <div className="error-state">출하 현황 오류: {error}</div>;

    return (
        <div className="erp-container">
            <h1 className="erp-header">
                <span className="icon">📄</span>
                출하 현황 목록
            </h1>

            {shipments.length === 0 ? (
                <p className="no-data-message">현재 기록된 출하 내역이 없습니다.</p>
            ) : (
                <table className="erp-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>품목 코드</th>
                            <th>품목명</th>
                            <th>수량</th>
                            <th>출하 고객사</th>
                            <th>출하일시</th>
                        </tr>
                    </thead>
                    <tbody>
                        {shipments.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.productCode}</td>
                                <td>{item.productName}</td>
                                <td>{item.shippedQuantity}</td>
                                <td>**{item.customerName}**</td>
                                <td>{new Date(item.shipmentDate).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ShipmentStatusPage;