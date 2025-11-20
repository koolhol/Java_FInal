// src/components/StockForm.jsx

import React, { useState, useEffect } from 'react';
import { addStock, updateAllStockInfo } from '../api/stockApi'; 

// ✅ 인라인 스타일 객체 정의
const modalOverlayStyle = {
    position: 'fixed', 
    top: 0, 
    left: 0, 
    width: '100%', 
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.7)', // 반투명 배경
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    zIndex: 1000 // 최상단에 표시
};
const modalContentStyle = {
    backgroundColor: 'white', 
    padding: '30px', 
    borderRadius: '8px',
    maxWidth: '450px', 
    width: '90%', 
    boxShadow: '0 5px 15px rgba(0,0,0,0.5)', 
    position: 'relative'
};
const closeButtonStyle = {
    position: 'absolute', 
    top: '15px', 
    right: '15px', 
    background: 'none', 
    border: 'none', 
    cursor: 'pointer', 
    fontSize: '20px',
    color: '#555'
};


const StockForm = ({ stockToEdit, onSubmitSuccess, onClose }) => {
    const isEditMode = !!stockToEdit; 
    
    const [form, setForm] = useState({
        productCode: '',
        productName: '',
        quantity: 0,
        warehouseLocation: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEditMode) {
            setForm({
                productCode: stockToEdit.productCode || '',
                productName: stockToEdit.productName || '',
                quantity: stockToEdit.quantity || 0,
                warehouseLocation: stockToEdit.warehouseLocation || ''
            });
        } else {
             setForm({ productCode: '', productName: '', quantity: 0, warehouseLocation: '' });
        }
    }, [isEditMode, stockToEdit]);

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === 'quantity' ? parseInt(value) || 0 : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        // ... (유효성 검사 로직 유지) ...
        if (!form.productCode || !form.productName || form.quantity < 0 || !form.warehouseLocation) {
            setError('모든 필수 정보를 올바르게 입력해주세요.');
            return;
        }

        setIsLoading(true);
        try {
            if (isEditMode) {
                await updateAllStockInfo(stockToEdit.id, form); 
                alert('재고 정보가 성공적으로 수정되었습니다.');
            } else {
                await addStock(form);
                alert('새 재고가 성공적으로 등록되었습니다.');
            }
            onSubmitSuccess();
        } catch (err) {
            const msg = err.response?.data?.message || err.message || '서버 오류가 발생했습니다.';
            setError(`${isEditMode ? '수정' : '등록'} 실패: ${msg}`);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        // ✅ 인라인 스타일 적용
        <div style={modalOverlayStyle}> 
            <div style={modalContentStyle}>
                <h3 className="modal-header">{isEditMode ? '재고 정보 수정' : '새 재고 등록'}</h3>
                
                <button onClick={onClose} style={closeButtonStyle}>X</button>
                
                {error && <p className="error-message">{error}</p>}

                <form onSubmit={handleSubmit} className="form-layout">
                    
                    <div className="form-group">
                        <label>상품 코드:</label>
                        <input type="text" name="productCode" value={form.productCode} onChange={handleFormChange} readOnly={isEditMode} required className="fake-input" />
                    </div>
                    
                    <div className="form-group">
                        <label>품목명:</label>
                        <input type="text" name="productName" value={form.productName} onChange={handleFormChange} required className="fake-input" />
                    </div>
                    
                    <div className="form-group">
                        <label>수량:</label>
                        <input type="number" name="quantity" value={form.quantity} onChange={handleFormChange} min="0" required className="fake-input" />
                    </div>
                    
                    <div className="form-group">
                        <label>창고 위치:</label>
                        <input type="text" name="warehouseLocation" value={form.warehouseLocation} onChange={handleFormChange} required className="fake-input" />
                    </div>
                    
                    <button type="submit" disabled={isLoading} className="submit-btn">
                        {isLoading ? '처리 중...' : (isEditMode ? '수정 완료' : '재고 등록')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default StockForm;