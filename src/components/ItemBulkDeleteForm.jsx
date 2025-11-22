// src/components/ItemBulkDeleteForm.jsx

import React, { useState } from 'react';
import { deleteItem } from '../api/itemApi'; 

const ItemBulkDeleteForm = ({ items, onClose }) => {
    const [selectedCodes, setSelectedCodes] = useState(new Set());
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    
    // 개별 체크박스 토글
    const handleCheckboxChange = (productCode) => {
        setSelectedCodes(prevCodes => {
            const newCodes = new Set(prevCodes);
            if (newCodes.has(productCode)) {
                newCodes.delete(productCode);
            } else {
                newCodes.add(productCode);
            }
            return newCodes;
        });
    };

    // 전체 체크박스 토글
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const allCodes = new Set(items.map(item => item.productCode));
            setSelectedCodes(allCodes);
        } else {
            setSelectedCodes(new Set());
        }
    };

    // 일괄 삭제 실행
    const handleBulkDelete = async () => {
        if (selectedCodes.size === 0) {
            setError('삭제할 품목을 하나 이상 선택해주세요.');
            return;
        }

        if (!window.confirm(`${selectedCodes.size}개의 품목을 정말 삭제하시겠습니까?`)) {
            return;
        }

        setError('');
        setSuccessMessage('');
        setIsLoading(true);

        try {
            const deletePromises = Array.from(selectedCodes).map(productCode => deleteItem(productCode));
            
            await Promise.all(deletePromises);
            setSuccessMessage(`${selectedCodes.size}개의 품목이 성공적으로 삭제되었습니다.`);
            
            setTimeout(onClose, 1500); 

        } catch (err) {
            const msg = err.message || err.response?.data?.message || '일괄 삭제 중 오류가 발생했습니다.';
            setError("삭제 실패: " + msg);
            setIsLoading(false);
        } finally {
            if (!successMessage) setIsLoading(false);
        }
    };
    
    const isAllSelected = selectedCodes.size === items.length && items.length > 0;

    return (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1100 }}>
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', maxWidth: '80%', maxHeight: '90%', width: '1000px', boxShadow: '0 5px 15px rgba(0,0,0,0.5)', position: 'relative', display: 'flex', flexDirection: 'column' }}>
                
                <h3 style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px', marginBottom: '20px' }}>품목 전체 항목 일괄 삭제</h3>
                
                <button onClick={onClose} style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', color: '#555' }}>X</button>
                
                {error && <p style={{ color: 'red' }}>{error}</p>}
                {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
                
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
                                <th>품목 코드</th>
                                <th>품목명</th>
                                <th>규격/모델</th>
                                <th>단위</th>
                                <th>창고 위치</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map(item => (
                                <tr key={item.productCode}>
                                    <td>
                                        <input 
                                            type="checkbox" 
                                            checked={selectedCodes.has(item.productCode)}
                                            onChange={() => handleCheckboxChange(item.productCode)}
                                        />
                                    </td>
                                    <td>{item.productCode}</td>
                                    <td>{item.productName}</td>
                                    <td>{item.spec || '-'}</td>
                                    <td>{item.unit}</td>
                                    <td>{item.baseWarehouse}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                    <button onClick={handleBulkDelete} disabled={isLoading || selectedCodes.size === 0} style={{ padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        {isLoading ? '삭제 중...' : `일괄 삭제(${selectedCodes.size}개)`}
                    </button>
                    <button onClick={onClose} disabled={isLoading} style={{ padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        닫기
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ItemBulkDeleteForm;