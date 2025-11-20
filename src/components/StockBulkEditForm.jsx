// src/components/StockBulkEditForm.jsx (수정본)

import React, { useState } from 'react';
import { updateAllStockInfo } from '../api/stockApi'; 

const StockBulkEditForm = ({ stocks: initialStocks, onClose }) => {
    
    const [editableStocks, setEditableStocks] = useState(initialStocks);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    
    const handleFieldChange = (id, fieldName, value) => {
        setEditableStocks(prevStocks => 
            prevStocks.map(stock => 
                stock.id === id ? { ...stock, [fieldName]: value } : stock
            )
        );
    };

    const handleSaveAll = async () => {
        setError('');
        setSuccessMessage('');
        setIsLoading(true);

        try {
            const updatePromises = editableStocks.map(stock => {
                const quantity = parseInt(stock.quantity) || 0;
                
                if (!stock.productCode || !stock.productName || quantity < 0 || !stock.warehouseLocation) {
                    throw new Error(`[${stock.productName}] 항목의 정보를 올바르게 입력해주세요.`);
                }
                
                return updateAllStockInfo(stock.id, {
                    ...stock,
                    quantity: quantity 
                });
            });
            
            await Promise.all(updatePromises);
            setSuccessMessage("모든 재고 정보가 성공적으로 수정되었습니다.");
            
            setTimeout(onClose, 1500); 

        } catch (err) {
            const msg = err.message || err.response?.data?.message || '일괄 수정 중 오류가 발생했습니다.';
            setError("수정 실패: " + msg);
            setIsLoading(false);
        } finally {
            if (!successMessage) setIsLoading(false);
        }
    };

    return (
        // 인라인 스타일 강제 적용
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1100 }}>
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', maxWidth: '80%', maxHeight: '90%', width: '1000px', boxShadow: '0 5px 15px rgba(0,0,0,0.5)', position: 'relative', display: 'flex', flexDirection: 'column' }}>
                
                <h3 style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px', marginBottom: '20px' }}>재고 전체 항목 일괄 수정</h3>
                
                <button onClick={onClose} style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', color: '#555' }}>X</button>
                
                {error && <p style={{ color: 'red' }}>{error}</p>}
                {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
                
                {/* 테이블 컨테이너 (스크롤 가능) */}
                <div style={{ overflowY: 'auto', marginBottom: '20px' }}>
                    <table className="erp-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ position: 'sticky', top: 0, backgroundColor: '#f4f4f4' }}>
                                <th>ID</th>
                                <th>품목 코드</th>
                                <th>품목명</th>
                                <th>현재 수량</th>
                                <th>창고 위치</th>
                            </tr>
                        </thead>
                        <tbody>
                            {editableStocks.map(stock => (
                                <tr key={stock.id}>
                                    <td>{stock.id}</td>
                                    <td>
                                        {/* 품목 코드 필드 */}
                                        <input 
                                            type="text" 
                                            value={stock.productCode} 
                                            onChange={(e) => handleFieldChange(stock.id, 'productCode', e.target.value)}
                                            style={{ border: '1px solid #ddd', width: '90%', background: 'white' }} 
                                        />
                                    </td>
                                    <td>
                                        {/* 품목명 필드 */}
                                        <input 
                                            type="text" 
                                            value={stock.productName} 
                                            onChange={(e) => handleFieldChange(stock.id, 'productName', e.target.value)}
                                            style={{ border: '1px solid #ddd', width: '90%' }}
                                        />
                                    </td>
                                    <td>
                                        {/* 현재 수량 필드 */}
                                        <input 
                                            type="number" 
                                            value={stock.quantity} 
                                            onChange={(e) => handleFieldChange(stock.id, 'quantity', e.target.value)}
                                            min="0"
                                            style={{ border: '1px solid #ddd', width: '60px' }}
                                        />
                                    </td>
                                    <td>
                                        {/* 🚨🚨🚨 수정됨: 창고 위치 필드 (readOnly + 배경색 추가) */}
                                        <input 
                                            type="text" 
                                            value={stock.warehouseLocation} 
                                            readOnly
                                            // readOnly 상태이므로 onChange는 사실상 무시됩니다.
                                            onChange={(e) => handleFieldChange(stock.id, 'warehouseLocation', e.target.value)} 
                                            // 🚨 배경색을 회색으로 변경하고 커서 스타일 변경
                                            style={{ 
                                                border: '1px solid #ddd', 
                                                width: '90%',
                                                backgroundColor: '#e9ecef', // 연한 회색 배경
                                                cursor: 'default' // 마우스 오버 시 일반 커서 유지
                                            }}
                                        />
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                    <button onClick={handleSaveAll} disabled={isLoading} style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        {isLoading ? '저장 중...' : '일괄 수정 완료'}
                    </button>
                    <button onClick={onClose} disabled={isLoading} style={{ padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        닫기
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StockBulkEditForm;