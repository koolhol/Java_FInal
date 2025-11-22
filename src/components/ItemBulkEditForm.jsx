// src/components/ItemBulkEditForm.jsx

import React, { useState } from 'react';
import { updateItem } from '../api/itemApi'; 

const ItemBulkEditForm = ({ items: initialItems, onClose }) => {
    
    const [editableItems, setEditableItems] = useState(initialItems);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    
    const handleFieldChange = (productCode, fieldName, value) => {
        setEditableItems(prevItems => 
            prevItems.map(item => 
                item.productCode === productCode ? { ...item, [fieldName]: value } : item
            )
        );
    };

    const handleSaveAll = async () => {
        setError('');
        setSuccessMessage('');
        setIsLoading(true);

        try {
            const updatePromises = editableItems.map(item => {
                
                if (!item.productCode || !item.productName || !item.unit) {
                    throw new Error(`[${item.productName}] 항목의 필수 정보를 올바르게 입력해주세요.`);
                }
                
                return updateItem(item);
            });
            
            await Promise.all(updatePromises);
            setSuccessMessage("모든 품목 정보가 성공적으로 수정되었습니다.");
            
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
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1100 }}>
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', maxWidth: '80%', maxHeight: '90%', width: '1200px', boxShadow: '0 5px 15px rgba(0,0,0,0.5)', position: 'relative', display: 'flex', flexDirection: 'column' }}>
                
                <h3 style={{ borderBottom: '1px solid #ddd', paddingBottom: '10px', marginBottom: '20px' }}>품목 전체 항목 일괄 수정</h3>
                
                <button onClick={onClose} style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', color: '#555' }}>X</button>
                
                {error && <p style={{ color: 'red' }}>{error}</p>}
                {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
                
                <div style={{ overflowY: 'auto', marginBottom: '20px' }}>
                    <table className="erp-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ position: 'sticky', top: 0, backgroundColor: '#f4f4f4' }}>
                                <th>품목 코드</th>
                                <th>품목명</th>
                                <th>규격/모델</th>
                                <th>단위</th>
                                <th>창고 위치</th>
                            </tr>
                        </thead>
                        <tbody>
                            {editableItems.map(item => (
                                <tr key={item.productCode}>
                                    <td>
                                        <input 
                                            type="text" 
                                            value={item.productCode} 
                                            readOnly
                                            style={{ border: '1px solid #ddd', width: '90%', backgroundColor: '#e9ecef', cursor: 'default' }} 
                                        />
                                    </td>
                                    <td>
                                        <input 
                                            type="text" 
                                            value={item.productName} 
                                            onChange={(e) => handleFieldChange(item.productCode, 'productName', e.target.value)}
                                            style={{ border: '1px solid #ddd', width: '90%' }}
                                        />
                                    </td>
                                    <td>
                                        <input 
                                            type="text" 
                                            value={item.spec || ''} 
                                            onChange={(e) => handleFieldChange(item.productCode, 'spec', e.target.value)}
                                            style={{ border: '1px solid #ddd', width: '90%' }}
                                        />
                                    </td>
                                    <td>
                                        <input 
                                            type="text" 
                                            value={item.unit} 
                                            onChange={(e) => handleFieldChange(item.productCode, 'unit', e.target.value)}
                                            style={{ border: '1px solid #ddd', width: '90%' }}
                                        />
                                    </td>
                                    <td>
                                        <select 
                                            value={item.baseWarehouse} 
                                            onChange={(e) => handleFieldChange(item.productCode, 'baseWarehouse', e.target.value)}
                                            style={{ border: '1px solid #ddd', width: '90%' }}
                                        >
                                            <option value="WH100">메인 창고 (A)</option>
                                            <option value="WH200">서브 창고 (B)</option>
                                        </select>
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

export default ItemBulkEditForm;