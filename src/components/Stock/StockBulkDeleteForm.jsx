// src/components/StockBulkDeleteForm.jsx (새로운 파일 전체 코드)
// 재고 일괄 삭제 폼 컴포넌트
import React, { useState } from 'react';
import { deleteStock } from '../../api/stockApi'; 
import { formatWarehouseName } from '../../utils/warehouseUtils';

const StockBulkDeleteForm = ({ stocks, onClose }) => {
    // 삭제할 ID 목록을 저장하는 상태
    const [selectedIds, setSelectedIds] = useState(new Set());
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    
    // 개별 체크박스 토글
    const handleCheckboxChange = (stockId) => {
        setSelectedIds(prevIds => {
            const newIds = new Set(prevIds);
            if (newIds.has(stockId)) {
                newIds.delete(stockId);
            } else {
                newIds.add(stockId);
            }
            return newIds;
        });
    };

    // 전체 체크박스 토글
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const allIds = new Set(stocks.map(s => s.id));
            setSelectedIds(allIds);
        } else {
            setSelectedIds(new Set());
        }
    };

    // 일괄 삭제 실행
    const handleBulkDelete = async () => {
        if (selectedIds.size === 0) {
            setError('삭제할 품목을 하나 이상 선택해주세요.');
            return;
        }

        if (!window.confirm(`${selectedIds.size}개의 품목을 정말 삭제하시겠습니까?`)) {
            return;
        }

        setError('');
        setSuccessMessage('');
        setIsLoading(true);

        try {
            // 선택된 모든 ID에 대해 삭제 API 호출
            // 서버에서 일괄 삭제 API를 제공하지 않는 경우, deleteStock(id)을 병렬로 호출
            const deletePromises = Array.from(selectedIds).map(id => deleteStock(id));
            
            await Promise.all(deletePromises);
            setSuccessMessage(`${selectedIds.size}개의 품목이 성공적으로 삭제되었습니다.`);
            
            // 삭제 후 목록 갱신을 위해 부모 컴포넌트의 onClose 호출
            setTimeout(onClose, 1500); 

        } catch (err) {
            const msg = err.message || err.response?.data?.message || '일괄 삭제 중 오류가 발생했습니다.';
            setError("삭제 실패: " + msg);
            setIsLoading(false);
        } finally {
            if (!successMessage) setIsLoading(false);
        }
    };
    
    // 모든 항목이 선택되었는지 확인
    const isAllSelected = selectedIds.size === stocks.length && stocks.length > 0;

    return (
        // 인라인 스타일 강제 적용
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1100 }}>
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', maxWidth: '80%', maxHeight: '90%', width: '800px', boxShadow: '0 5px 15px rgba(0,0,0,0.5)', position: 'relative', display: 'flex', flexDirection: 'column' }}>
                
                <h3 style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px', marginBottom: '20px' }}>재고 전체 항목 일괄 소포 (삭제)</h3>
                
                <button onClick={onClose} style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', color: '#555' }}>X</button>
                
                {error && <p style={{ color: 'red' }}>{error}</p>}
                {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
                
                {/* 테이블 컨테이너 (스크롤 가능) */}
                <div style={{ overflowY: 'auto', marginBottom: '20px' }}>
                    <table className="erp-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ position: 'sticky', top: 0, backgroundColor: '#f4f4f4' }}>
                                <th style={{ width: '40px' }}>
                                    <input 
                                        type="checkbox" 
                                        checked={isAllSelected}
                                        onChange={handleSelectAll} 
                                    />
                                </th>
                                <th>제품 코드</th>
                                <th>제품명</th>
                                <th>현재 수량</th>
                                <th>창고 위치</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stocks.map(stock => (
                                <tr key={stock.id}>
                                    <td>
                                        <input 
                                            type="checkbox" 
                                            checked={selectedIds.has(stock.id)}
                                            onChange={() => handleCheckboxChange(stock.id)}
                                        />
                                    </td>
                                    <td>{stock.productCode}</td>
                                    <td>{stock.productName}</td>
                                    <td>{stock.quantity}</td> 
                                    <td>{formatWarehouseName(stock.warehouseLocation)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                    <button onClick={handleBulkDelete} disabled={isLoading || selectedIds.size === 0} style={{ padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        {isLoading ? '삭제 중...' : `일괄 삭제(${selectedIds.size}개)`}
                    </button>
                    <button onClick={onClose} disabled={isLoading} style={{ padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        닫기
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StockBulkDeleteForm;
