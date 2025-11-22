// src/components/ItemForm.jsx

import React, { useState, useEffect } from 'react';
// itemApi의 등록/수정 함수만 임포트
import { 
    addItem, 
    updateItem, 
} from '../api/itemApi'; 

// ----------------------------------------------------
// 재사용 가능한 품목 등록/수정 폼 컴포넌트 (ItemForm)
// ----------------------------------------------------

const ItemForm = ({ itemToEdit, onSubmitSuccess, onClose }) => {
    // 수정할 품목이 있으면 해당 값으로 초기화, 아니면 빈 값으로 초기화
    const initialItem = itemToEdit || { 
        id: itemToEdit ? itemToEdit.id : null, 
        productCode: '', 
        productName: '', 
        spec: '', 
        unit: '', 
        baseWarehouse: 'WH100', // 기본 창고 초기값 설정
    };

    const [item, setItem] = useState(initialItem);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const isEditMode = !!itemToEdit;

    // 폼 입력값 변경 핸들러
    const handleChange = (e) => {
        const { name, value } = e.target;
        setItem(prev => ({ ...prev, [name]: value }));
    };

    // 폼 제출 핸들러 (등록/수정)
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        // 유효성 검사
        if (!item.productCode || !item.productName || !item.unit) {
            setError("품목 코드, 품목명, 단위는 필수 입력 항목입니다.");
            setLoading(false);
            return;
        }

        try {
            if (isEditMode) {
                // 수정 모드: updateItem 호출
                await updateItem(item); 
                alert(`품목 코드 ${item.productCode}가 성공적으로 수정되었습니다.`);
            } else {
                // 등록 모드: addItem 호출
                await addItem(item);
                alert(`새 품목 ${item.productCode}가 성공적으로 등록되었습니다.`);
            }
            
            onSubmitSuccess(); // 성공 시 목록 새로고침 및 모달 닫기
        } catch (err) {
            console.error("폼 제출 오류:", err);
            setError(err.message || `품목 ${isEditMode ? '수정' : '등록'}에 실패했습니다.`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="erp-modal-backdrop">
            <div className="erp-modal-content" style={{ width: '400px' }}>
                <h2 className="modal-header">
                    {isEditMode ? '품목 수정' : '신규 품목 등록'}
                </h2>
                
                {error && <p style={{ color: 'red', margin: '10px 0' }}>{error}</p>}
                
                <form className="erp-form" onSubmit={handleSubmit}>
                    
                    <div className="form-group">
                        <label htmlFor="productCode">품목 코드*</label>
                        <input
                            id="productCode"
                            name="productCode"
                            type="text"
                            value={item.productCode}
                            onChange={handleChange}
                            readOnly={isEditMode || loading} // 수정 모드에서는 코드 변경 불가
                            placeholder="Product Code"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="productName">품목명*</label>
                        <input
                            id="productName"
                            name="productName"
                            type="text"
                            value={item.productName}
                            onChange={handleChange}
                            placeholder="Product Name"
                            disabled={loading}
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="spec">규격/모델</label>
                        <input
                            id="spec"
                            name="spec"
                            type="text"
                            value={item.spec}
                            onChange={handleChange}
                            placeholder="Size/model"
                            disabled={loading}
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="unit">단위*</label>
                        <input
                            id="unit"
                            name="unit"
                            type="text"
                            value={item.unit}
                            onChange={handleChange}
                            placeholder="EA, BOX, SET"
                            disabled={loading}
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="baseWarehouse">기본 출고 창고</label>
                        <select
                            id="baseWarehouse"
                            name="baseWarehouse"
                            value={item.baseWarehouse}
                            onChange={handleChange}
                            className="fake-select"
                            disabled={loading}
                        >
                            <option value="WH100">메인 창고 (A)</option>
                            <option value="WH200">서브 창고 (B)</option>
                        </select>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="form-submit-button" disabled={loading}>
                            {loading ? '처리 중...' : (isEditMode ? '수정 완료' : '등록')}
                        </button>
                        <button type="button" className="form-cancel-button" onClick={onClose} disabled={loading}>
                            취소
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ItemForm;